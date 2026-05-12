package com.ohmeal.reservation.controller;

import com.ohmeal.reservation.common.Result;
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
            "GET /api/admin/reservations"
        )
    ));
  }
}
