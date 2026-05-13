package com.ohmeal.reservation.service;

import static org.assertj.core.api.Assertions.assertThat;

import com.ohmeal.reservation.config.OhmealProperties;
import com.ohmeal.reservation.model.vo.DepositQuoteVO;
import java.math.BigDecimal;
import org.junit.jupiter.api.Test;

class CurrencyServiceTest {
  @Test
  void returnsDepositQuoteUsingPublishedExchangeRate() {
    CurrencyService service = new CurrencyService(new OhmealProperties());

    DepositQuoteVO quote = service.depositQuoteForLocale("zh-cn");

    assertThat(quote.amount()).isEqualByComparingTo(BigDecimal.valueOf(102.09));
    assertThat(quote.currency()).isEqualTo("CNY");
    assertThat(quote.exchangeRateNote()).contains("2026-05-07");
  }
}
