package com.ohmeal.reservation.service;

import com.ohmeal.reservation.config.OhmealProperties;
import com.ohmeal.reservation.model.entity.Reservation;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

@Service
public class EmailService {
  private final JavaMailSender mailSender;
  private final OhmealProperties properties;

  public EmailService(JavaMailSender mailSender, OhmealProperties properties) {
    this.mailSender = mailSender;
    this.properties = properties;
  }

  public boolean sendReservationConfirmation(Reservation reservation) {
    if (!StringUtils.hasText(properties.getEmail().getFrom())) {
      return false;
    }

    SimpleMailMessage message = new SimpleMailMessage();
    message.setFrom(properties.getEmail().getFrom());
    message.setTo(reservation.getEmail());
    message.setSubject("Oh!MeaL Hongdae reservation confirmed - " + reservation.getDate());
    message.setText("""
        Oh!MeaL Hongdae

        Your reservation is confirmed.

        Reservation ID: %s
        Date: %s
        Time: %s
        Guests: %d

        Please reply to this email for cancellation or change requests.
        """.formatted(
        reservation.getReservationId(),
        reservation.getDate(),
        reservation.getTimeSlot(),
        reservation.getPartySize()
    ));
    mailSender.send(message);
    return true;
  }
}
