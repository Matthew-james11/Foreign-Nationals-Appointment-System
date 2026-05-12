package com.ohmeal.reservation.config;

import jakarta.annotation.PostConstruct;
import org.springframework.core.env.Environment;
import org.springframework.core.env.Profiles;
import org.springframework.stereotype.Component;

@Component
public class ProductionSecurityPropertiesValidator {
  private static final String DEFAULT_ADMIN_PASSWORD = "ohmeal-admin";
  private static final String DEFAULT_JWT_SECRET = "please-change-this-development-secret-32";

  private final Environment environment;
  private final OhmealProperties properties;

  public ProductionSecurityPropertiesValidator(Environment environment, OhmealProperties properties) {
    this.environment = environment;
    this.properties = properties;
  }

  @PostConstruct
  public void validate() {
    if (!environment.acceptsProfiles(Profiles.of("prod", "production"))) {
      return;
    }

    if (DEFAULT_ADMIN_PASSWORD.equals(properties.getAdmin().getPassword())) {
      throw new IllegalStateException("ADMIN_PASSWORD must be configured for production.");
    }

    if (DEFAULT_JWT_SECRET.equals(properties.getJwtSecret()) || properties.getJwtSecret().length() < 32) {
      throw new IllegalStateException("JWT_SECRET must be configured for production.");
    }
  }
}
