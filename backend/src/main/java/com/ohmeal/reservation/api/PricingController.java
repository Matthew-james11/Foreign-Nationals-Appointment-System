package com.ohmeal.reservation.api;

import com.ohmeal.reservation.common.result.Result;
import com.ohmeal.reservation.service.CurrencyService;
import com.ohmeal.reservation.model.vo.DepositQuoteVO;
import jakarta.validation.constraints.Pattern;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@Validated
@RestController
@RequestMapping("/api/pricing")
public class PricingController {
  private final CurrencyService currencyService;

  public PricingController(CurrencyService currencyService) {
    this.currencyService = currencyService;
  }

  @GetMapping("/deposit")
  public Result<DepositQuoteVO> depositQuote(
      @RequestParam(defaultValue = "en") @Pattern(regexp = "^(en|zh-cn|zh-tw|ko|ja)$") String locale
  ) {
    return Result.success(currencyService.depositQuoteForLocale(locale));
  }
}
