package com.ohmeal.reservation.common.constant;

import java.util.Set;

public final class ReservationConstants {
  public static final int DEFAULT_ORDER_PAGE_SIZE = 20;
  public static final int MAX_ORDER_PAGE_SIZE = 100;

  public static final String STATUS_DRAFT = "draft";
  public static final String STATUS_PENDING = "pending";
  public static final String STATUS_CONFIRMED = "confirmed";
  public static final String STATUS_CANCELLED = "cancelled";
  public static final String STATUS_COMPLETED = "completed";

  public static final String DEPOSIT_PENDING = "pending";
  public static final String DEPOSIT_PAID = "paid";
  public static final String DEPOSIT_FAILED = "failed";
  public static final String DEPOSIT_REFUNDED = "refunded";

  public static final Set<String> RESERVATION_STATUSES = Set.of(
      STATUS_DRAFT, STATUS_PENDING, STATUS_CONFIRMED, STATUS_CANCELLED, STATUS_COMPLETED);
  public static final Set<String> DEPOSIT_STATUSES = Set.of(
      DEPOSIT_PENDING, DEPOSIT_PAID, DEPOSIT_FAILED, DEPOSIT_REFUNDED);

  private ReservationConstants() {
  }
}
