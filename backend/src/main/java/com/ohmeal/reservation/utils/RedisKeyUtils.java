package com.ohmeal.reservation.utils;

import java.time.LocalDate;

public final class RedisKeyUtils {
  private RedisKeyUtils() {
  }

  public static String adminOrderOverview(LocalDate date) {
    return "admin:orders:overview:" + date;
  }
}
