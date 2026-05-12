package com.ohmeal.reservation.config;

import java.math.BigDecimal;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import java.util.List;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.validation.annotation.Validated;

@Validated
@ConfigurationProperties(prefix = "ohmeal")
public class OhmealProperties {
  @NotBlank
  private String frontendUrl = "http://localhost:3000";
  @NotEmpty
  private List<String> corsAllowedOrigins = List.of("http://localhost:3000");
  @NotBlank
  private String jwtSecret = "please-change-this-development-secret-32";
  @Valid
  private Admin admin = new Admin();
  @Valid
  private Reservation reservation = new Reservation();
  private Stripe stripe = new Stripe();
  private Email email = new Email();

  public String getFrontendUrl() {
    return frontendUrl;
  }

  public void setFrontendUrl(String frontendUrl) {
    this.frontendUrl = frontendUrl;
  }

  public List<String> getCorsAllowedOrigins() {
    return corsAllowedOrigins;
  }

  public void setCorsAllowedOrigins(List<String> corsAllowedOrigins) {
    this.corsAllowedOrigins = corsAllowedOrigins;
  }

  public String getJwtSecret() {
    return jwtSecret;
  }

  public void setJwtSecret(String jwtSecret) {
    this.jwtSecret = jwtSecret;
  }

  public Admin getAdmin() {
    return admin;
  }

  public void setAdmin(Admin admin) {
    this.admin = admin;
  }

  public Reservation getReservation() {
    return reservation;
  }

  public void setReservation(Reservation reservation) {
    this.reservation = reservation;
  }

  public Stripe getStripe() {
    return stripe;
  }

  public void setStripe(Stripe stripe) {
    this.stripe = stripe;
  }

  public Email getEmail() {
    return email;
  }

  public void setEmail(Email email) {
    this.email = email;
  }

  public static class Admin {
    @NotBlank
    private String username = "admin";
    @NotBlank
    private String password = "ohmeal-admin";

    public String getUsername() {
      return username;
    }

    public void setUsername(String username) {
      this.username = username;
    }

    public String getPassword() {
      return password;
    }

    public void setPassword(String password) {
      this.password = password;
    }
  }

  public static class Reservation {
    @Min(1)
    private int slotCapacity = 24;
    @Min(1)
    private BigDecimal depositUsd = BigDecimal.valueOf(15);
    @Min(1)
    private int createLimitPerMinute = 8;

    public int getSlotCapacity() {
      return slotCapacity;
    }

    public void setSlotCapacity(int slotCapacity) {
      this.slotCapacity = slotCapacity;
    }

    public BigDecimal getDepositUsd() {
      return depositUsd;
    }

    public void setDepositUsd(BigDecimal depositUsd) {
      this.depositUsd = depositUsd;
    }

    public int getCreateLimitPerMinute() {
      return createLimitPerMinute;
    }

    public void setCreateLimitPerMinute(int createLimitPerMinute) {
      this.createLimitPerMinute = createLimitPerMinute;
    }
  }

  public static class Stripe {
    private String secretKey = "";
    private String webhookSecret = "";

    public String getSecretKey() {
      return secretKey;
    }

    public void setSecretKey(String secretKey) {
      this.secretKey = secretKey;
    }

    public String getWebhookSecret() {
      return webhookSecret;
    }

    public void setWebhookSecret(String webhookSecret) {
      this.webhookSecret = webhookSecret;
    }
  }

  public static class Email {
    private String from = "";

    public String getFrom() {
      return from;
    }

    public void setFrom(String from) {
      this.from = from;
    }
  }
}
