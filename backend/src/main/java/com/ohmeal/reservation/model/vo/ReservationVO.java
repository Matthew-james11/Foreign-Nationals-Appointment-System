package com.ohmeal.reservation.model.vo;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record ReservationVO(
    String reservationId,
    String locale,
    LocalDate date,
    String timeSlot,
    int partySize,
    String name,
    String email,
    String countryCode,
    String phone,
    String occasionType,
    String notes,
    BigDecimal depositAmount,
    String depositCurrency,
    String depositStatus,
    String reservationStatus,
    String paymentIntentId,
    LocalDateTime createdAt
) {
}
