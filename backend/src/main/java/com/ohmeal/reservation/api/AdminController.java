package com.ohmeal.reservation.api;

import com.ohmeal.reservation.common.page.PageResult;
import com.ohmeal.reservation.common.result.Result;
import com.ohmeal.reservation.dto.AdminLoginDTO;
import com.ohmeal.reservation.dto.AdminOrderStatusUpdateDTO;
import com.ohmeal.reservation.service.AdminService;
import com.ohmeal.reservation.service.ReservationService;
import com.ohmeal.reservation.model.vo.LoginVO;
import com.ohmeal.reservation.model.vo.ReservationOrderOverviewVO;
import com.ohmeal.reservation.model.vo.ReservationVO;
import jakarta.validation.Valid;
import java.time.LocalDate;
import java.util.List;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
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

  @GetMapping("/orders")
  public Result<PageResult<ReservationVO>> orders(
      @RequestParam(required = false) String reservationStatus,
      @RequestParam(required = false) String depositStatus,
      @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dateFrom,
      @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dateTo,
      @RequestParam(required = false) String keyword,
      @RequestParam(defaultValue = "1") int page,
      @RequestParam(defaultValue = "20") int pageSize
  ) {
    return Result.success(reservationService.pageOrders(
        reservationStatus, depositStatus, dateFrom, dateTo, keyword, page, pageSize));
  }

  @GetMapping("/orders/overview")
  public Result<ReservationOrderOverviewVO> orderOverview() {
    return Result.success(reservationService.orderOverview());
  }

  @GetMapping("/orders/{reservationId}")
  public Result<ReservationVO> orderDetail(@PathVariable String reservationId) {
    return Result.success(reservationService.getOrder(reservationId));
  }

  @PatchMapping("/orders/{reservationId}/status")
  public Result<ReservationVO> updateOrderStatus(
      @PathVariable String reservationId,
      @Valid @RequestBody AdminOrderStatusUpdateDTO dto
  ) {
    return Result.success(reservationService.updateOrderStatus(reservationId, dto.status()));
  }
}
