package com.ohmeal.reservation.middleware;

import com.ohmeal.reservation.common.exception.BusinessException;
import com.ohmeal.reservation.config.OhmealProperties;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.time.Duration;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Component;

@Component
public class ReservationRateLimitInterceptor implements org.springframework.web.servlet.HandlerInterceptor {
  private static final Logger log = LoggerFactory.getLogger(ReservationRateLimitInterceptor.class);

  private final OhmealProperties properties;
  private final StringRedisTemplate redisTemplate;
  private final ConcurrentHashMap<String, LocalCounter> fallbackCounters = new ConcurrentHashMap<>();

  public ReservationRateLimitInterceptor(OhmealProperties properties, StringRedisTemplate redisTemplate) {
    this.properties = properties;
    this.redisTemplate = redisTemplate;
  }

  @Override
  public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
    if (!"POST".equalsIgnoreCase(request.getMethod())) {
      return true;
    }

    String key = "reservation:create:" + clientIp(request);
    int limit = properties.getReservation().getCreateLimitPerMinute();
    Boolean redisAllowed = allowWithRedis(key, limit);
    if (Boolean.TRUE.equals(redisAllowed) || (redisAllowed == null && allowWithLocalFallback(key, limit))) {
      return true;
    }
    throw new BusinessException("Too many reservation attempts. Please try again later.");
  }

  private Boolean allowWithRedis(String key, int limit) {
    try {
      Long count = redisTemplate.opsForValue().increment(key);
      if (count != null && count == 1) {
        redisTemplate.expire(key, Duration.ofMinutes(1));
      }
      return count == null || count <= limit;
    } catch (Exception exception) {
      log.warn("Redis rate limiting unavailable; using in-memory fallback: {}", exception.getMessage());
      return null;
    }
  }

  private boolean allowWithLocalFallback(String key, int limit) {
    long now = System.currentTimeMillis();
    LocalCounter counter = fallbackCounters.compute(key, (ignored, existing) -> {
      if (existing == null || now - existing.windowStartedAt > Duration.ofMinutes(1).toMillis()) {
        return new LocalCounter(now);
      }
      existing.count.incrementAndGet();
      return existing;
    });
    return counter.count.get() <= limit;
  }

  private String clientIp(HttpServletRequest request) {
    String forwardedFor = request.getHeader("X-Forwarded-For");
    if (forwardedFor != null && !forwardedFor.isBlank()) {
      return forwardedFor.split(",")[0].trim();
    }
    return request.getRemoteAddr();
  }

  private static class LocalCounter {
    private final long windowStartedAt;
    private final AtomicInteger count = new AtomicInteger(1);

    private LocalCounter(long windowStartedAt) {
      this.windowStartedAt = windowStartedAt;
    }
  }
}
