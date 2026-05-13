package com.ohmeal.reservation.service;

import com.ohmeal.reservation.config.OhmealProperties;
import com.ohmeal.reservation.model.entity.Reservation;
import com.stripe.Stripe;
import com.stripe.exception.SignatureVerificationException;
import com.stripe.exception.StripeException;
import com.stripe.model.Event;
import com.stripe.model.checkout.Session;
import com.stripe.net.Webhook;
import com.stripe.param.checkout.SessionCreateParams;
import java.util.Map;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

@Service
public class PaymentService {
  private final OhmealProperties properties;
  private final CurrencyService currencyService;

  public PaymentService(OhmealProperties properties, CurrencyService currencyService) {
    this.properties = properties;
    this.currencyService = currencyService;
  }

  public Checkout createCheckout(Reservation reservation) {
    if (!StringUtils.hasText(properties.getStripe().getSecretKey())) {
      String url = "%s/%s/reservation/success?reservationId=%s&demo=1".formatted(
          properties.getFrontendUrl(),
          reservation.getLocale(),
          reservation.getReservationId()
      );
      return new Checkout(url, null);
    }

    Stripe.apiKey = properties.getStripe().getSecretKey();
    SessionCreateParams params = SessionCreateParams.builder()
        .setMode(SessionCreateParams.Mode.PAYMENT)
        .setSuccessUrl("%s/%s/reservation/success?reservationId=%s".formatted(
            properties.getFrontendUrl(), reservation.getLocale(), reservation.getReservationId()))
        .setCancelUrl("%s/%s/reservation?cancelled=1".formatted(properties.getFrontendUrl(), reservation.getLocale()))
        .setCustomerEmail(reservation.getEmail())
        .putAllMetadata(Map.of(
            "reservationId", reservation.getReservationId(),
            "locale", reservation.getLocale(),
            "date", reservation.getDate().toString(),
            "timeSlot", reservation.getTimeSlot()
        ))
        .addLineItem(
            SessionCreateParams.LineItem.builder()
                .setQuantity(1L)
                .setPriceData(
                    SessionCreateParams.LineItem.PriceData.builder()
                        .setCurrency(reservation.getDepositCurrency().toLowerCase())
                        .setUnitAmount(currencyService.toSmallestCurrencyUnit(
                            reservation.getLocale(), reservation.getDepositAmount()))
                        .setProductData(
                            SessionCreateParams.LineItem.PriceData.ProductData.builder()
                                .setName("Oh!MeaL Hongdae reservation deposit")
                                .setDescription("%s %s / %d guests / %s".formatted(
                                    reservation.getDate(),
                                    reservation.getTimeSlot(),
                                    reservation.getPartySize(),
                                    reservation.getDepositCurrency()))
                                .build()
                        )
                        .build()
                )
                .build()
        )
        .build();

    try {
      Session session = Session.create(params);
      return new Checkout(session.getUrl(), session.getId());
    } catch (StripeException exception) {
      throw new IllegalStateException("Unable to create Stripe checkout session", exception);
    }
  }

  public Event parseWebhookEvent(String payload, String signature) {
    if (!StringUtils.hasText(properties.getStripe().getWebhookSecret())) {
      throw new SecurityException("Stripe webhook secret is not configured");
    }
    try {
      return Webhook.constructEvent(payload, signature, properties.getStripe().getWebhookSecret());
    } catch (SignatureVerificationException exception) {
      throw new SecurityException("Invalid Stripe webhook signature");
    }
  }

  public record Checkout(String checkoutUrl, String sessionId) {
  }
}
