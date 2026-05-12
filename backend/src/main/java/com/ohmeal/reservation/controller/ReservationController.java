package com.ohmeal.reservation.controller;

import com.ohmeal.reservation.common.Result;
import com.ohmeal.reservation.dto.ReservationCreateDTO;
import com.ohmeal.reservation.service.ReservationService;
import com.ohmeal.reservation.vo.ReservationCreateVO;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/reservations")
public class ReservationController {
  private final ReservationService reservationService;

  public ReservationController(ReservationService reservationService) {
    this.reservationService = reservationService;
  }

  @PostMapping
  public Result<ReservationCreateVO> createReservation(@Valid @RequestBody ReservationCreateDTO dto) {
    return Result.success(reservationService.createReservation(dto));
  }
}
