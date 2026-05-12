package com.ohmeal.reservation.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.ohmeal.reservation.config.OhmealProperties;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Base64;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.UUID;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;
import java.util.concurrent.TimeUnit;

@Service
public class JwtService {
  private static final long EXPIRES_IN_SECONDS = 60L * 60L * 8L;
  private static final Base64.Encoder BASE64_URL_ENCODER = Base64.getUrlEncoder().withoutPadding();
  private static final Base64.Decoder BASE64_URL_DECODER = Base64.getUrlDecoder();

  private final OhmealProperties properties;
  private final ObjectMapper objectMapper;
  private final StringRedisTemplate redisTemplate;

  public JwtService(OhmealProperties properties, ObjectMapper objectMapper, StringRedisTemplate redisTemplate) {
    this.properties = properties;
    this.objectMapper = objectMapper;
    this.redisTemplate = redisTemplate;
  }

  public String createAdminToken(String username) {
    long expiresAt = Instant.now().getEpochSecond() + EXPIRES_IN_SECONDS;
    Map<String, Object> header = new LinkedHashMap<>();
    header.put("alg", "HS256");
    header.put("typ", "JWT");

    String jwtId = UUID.randomUUID().toString();
    Map<String, Object> payload = new LinkedHashMap<>();
    payload.put("sub", username);
    payload.put("role", "admin");
    payload.put("jti", jwtId);
    payload.put("exp", expiresAt);

    String unsignedToken = encode(header) + "." + encode(payload);
    String token = unsignedToken + "." + sign(unsignedToken);
    rememberToken(jwtId);
    return token;
  }

  public String verify(String token) {
    try {
      String[] parts = token.split("\\.");
      if (parts.length != 3) {
        throw new SecurityException("Invalid admin token");
      }
      String unsignedToken = parts[0] + "." + parts[1];
      if (!constantTimeEquals(sign(unsignedToken), parts[2])) {
        throw new SecurityException("Invalid admin token");
      }
      Map<String, Object> payload = objectMapper.readValue(
          BASE64_URL_DECODER.decode(parts[1]), new TypeReference<>() {});
      long expiresAt = ((Number) payload.get("exp")).longValue();
      if (Instant.now().getEpochSecond() > expiresAt) {
        throw new SecurityException("Admin token expired");
      }
      Object jwtId = payload.get("jti");
      if (jwtId != null && !isRemembered(String.valueOf(jwtId))) {
        throw new SecurityException("Admin token expired");
      }
      return String.valueOf(payload.get("sub"));
    } catch (SecurityException exception) {
      throw exception;
    } catch (Exception exception) {
      throw new SecurityException("Invalid admin token");
    }
  }

  public long expiresInSeconds() {
    return EXPIRES_IN_SECONDS;
  }

  private String encode(Map<String, Object> data) {
    try {
      return BASE64_URL_ENCODER.encodeToString(objectMapper.writeValueAsBytes(data));
    } catch (Exception exception) {
      throw new IllegalStateException("Unable to encode token", exception);
    }
  }

  private String sign(String value) {
    try {
      Mac mac = Mac.getInstance("HmacSHA256");
      mac.init(new SecretKeySpec(properties.getJwtSecret().getBytes(StandardCharsets.UTF_8), "HmacSHA256"));
      return BASE64_URL_ENCODER.encodeToString(mac.doFinal(value.getBytes(StandardCharsets.UTF_8)));
    } catch (Exception exception) {
      throw new IllegalStateException("Unable to sign token", exception);
    }
  }

  private boolean constantTimeEquals(String left, String right) {
    byte[] leftBytes = left.getBytes(StandardCharsets.UTF_8);
    byte[] rightBytes = right.getBytes(StandardCharsets.UTF_8);
    if (leftBytes.length != rightBytes.length) {
      return false;
    }
    int result = 0;
    for (int i = 0; i < leftBytes.length; i++) {
      result |= leftBytes[i] ^ rightBytes[i];
    }
    return result == 0;
  }

  private void rememberToken(String jwtId) {
    try {
      redisTemplate.opsForValue().set("admin:session:" + jwtId, "1", EXPIRES_IN_SECONDS, TimeUnit.SECONDS);
    } catch (Exception ignored) {
      // Redis is optional for local development; token signature and expiry still protect the API.
    }
  }

  private boolean isRemembered(String jwtId) {
    try {
      Boolean exists = redisTemplate.hasKey("admin:session:" + jwtId);
      return Boolean.TRUE.equals(exists);
    } catch (Exception ignored) {
      return true;
    }
  }
}
