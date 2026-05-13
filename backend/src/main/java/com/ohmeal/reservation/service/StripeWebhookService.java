package com.ohmeal.reservation.service;

import com.ohmeal.reservation.model.entity.Reservation;
import com.stripe.model.Event;
import com.stripe.model.StripeObject;
import com.stripe.model.checkout.Session;
import org.springframework.stereotype.Service;

@Service
public class StripeWebhookService {
  private final PaymentService paymentService;
  private final ReservationService reservationService;
  private final EmailService emailService;

  public StripeWebhookService(
      PaymentService paymentService,
      ReservationService reservationService,
      EmailService emailService
  ) {
    this.paymentService = paymentService;
    this.reservationService = reservationService;
    this.emailService = emailService;
  }

  public void handle(String payload, String signature) {
    Event event = paymentService.parseWebhookEvent(payload, signature);
    StripeObject stripeObject = event.getDataObjectDeserializer().getObject().orElse(null);
    if (!(stripeObject instanceof Session session)) {
      return;
    }

    String reservationId = session.getMetadata() != null ? session.getMetadata().get("reservationId") : null;
    if (reservationId == null) {
      return;
    }

    if ("checkout.session.completed".equals(event.getType())) {
      String paymentIntentId = session.getPaymentIntent();
      boolean changed = reservationService.markPaidIfPending(reservationId, paymentIntentId);
      Reservation reservation = changed ? reservationService.findByReservationId(reservationId) : null;
      if (reservation != null) {
        emailService.sendReservationConfirmation(reservation);
      }
    }

    if ("checkout.session.expired".equals(event.getType())
        || "checkout.session.async_payment_failed".equals(event.getType())) {
      reservationService.markFailedIfPending(reservationId);
    }
  }
}
