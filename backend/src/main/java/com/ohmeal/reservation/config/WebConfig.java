package com.ohmeal.reservation.config;

import com.ohmeal.reservation.middleware.AdminAuthInterceptor;
import com.ohmeal.reservation.middleware.ReservationRateLimitInterceptor;
import java.util.List;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
@EnableConfigurationProperties(OhmealProperties.class)
public class WebConfig implements WebMvcConfigurer {
  private final OhmealProperties properties;
  private final AdminAuthInterceptor adminAuthInterceptor;
  private final ReservationRateLimitInterceptor reservationRateLimitInterceptor;

  public WebConfig(
      OhmealProperties properties,
      AdminAuthInterceptor adminAuthInterceptor,
      ReservationRateLimitInterceptor reservationRateLimitInterceptor
  ) {
    this.properties = properties;
    this.adminAuthInterceptor = adminAuthInterceptor;
    this.reservationRateLimitInterceptor = reservationRateLimitInterceptor;
  }

  @Override
  public void addCorsMappings(CorsRegistry registry) {
    List<String> origins = properties.getCorsAllowedOrigins();
    registry.addMapping("/api/**")
        .allowedOrigins(origins.toArray(String[]::new))
        .allowedMethods("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS")
        .allowedHeaders("*")
        .allowCredentials(false)
        .maxAge(3600);
  }

  @Override
  public void addInterceptors(org.springframework.web.servlet.config.annotation.InterceptorRegistry registry) {
    registry.addInterceptor(adminAuthInterceptor)
        .addPathPatterns("/api/admin/**")
        .excludePathPatterns("/api/admin/login");
    registry.addInterceptor(reservationRateLimitInterceptor)
        .addPathPatterns("/api/reservations");
  }
}
