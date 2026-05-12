package com.ohmeal.reservation.controller;

import com.ohmeal.reservation.common.Result;
import com.ohmeal.reservation.dto.AdminLoginDTO;
import com.ohmeal.reservation.service.AdminService;
import com.ohmeal.reservation.service.ReservationService;
import com.ohmeal.reservation.vo.LoginVO;
import com.ohmeal.reservation.vo.ReservationVO;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin")
public class AdminController {
  private final AdminService adminService;
  private final ReservationService reservationService;

  public AdminController(AdminService adminService, ReservationService reservationService) {
    this.adminService = adminService;
    this.reservationService = reservationService;
  }

  @PostMapping("/login")
  public Result<LoginVO> login(@Valid @RequestBody AdminLoginDTO dto) {
    return Result.success(adminService.login(dto));
  }

  @GetMapping("/reservations")
  public Result<List<ReservationVO>> reservations() {
    return Result.success(reservationService.listReservations());
  }
}
