package com.ohmeal.reservation.api;

import com.ohmeal.reservation.common.result.Result;
import com.ohmeal.reservation.service.AvailabilityService;
import com.ohmeal.reservation.model.vo.AvailabilityVO;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@Validated
@RestController
@RequestMapping("/api/availability")
public class AvailabilityController {
  private final AvailabilityService availabilityService;

  public AvailabilityController(AvailabilityService availabilityService) {
    this.availabilityService = availabilityService;
  }

  @GetMapping
  public Result<AvailabilityVO> getAvailability(
      @RequestParam @NotNull LocalDate date,
      @RequestParam(defaultValue = "2") @Min(1) @Max(12) int partySize,
      @RequestParam(defaultValue = "en") String locale
  ) {
    return Result.success(availabilityService.getAvailability(date, partySize, locale));
  }
}
