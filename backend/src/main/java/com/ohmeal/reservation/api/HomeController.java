package com.ohmeal.reservation.api;

import com.ohmeal.reservation.common.result.Result;
import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HomeController {

  @GetMapping("/")
  public Result<Map<String, Object>> index() {
    return Result.success(Map.of(
        "service", "Oh!MeaL Reservation Backend",
        "status", "running",
        "frontend", "http://localhost:3000/zh-cn",
        "endpoints", List.of(
            "GET /api/availability?date=2026-05-14&partySize=2&locale=zh-cn",
            "POST /api/reservations",
            "POST /api/admin/login",
            "GET /api/admin/reservations",
            "GET /api/admin/orders",
            "GET /api/admin/orders/overview",
            "GET /api/admin/orders/{reservationId}",
            "PATCH /api/admin/orders/{reservationId}/status",
            "GET /api/pricing/deposit",
            "POST /api/payments/stripe/webhook"
        )
    ));
  }
}
