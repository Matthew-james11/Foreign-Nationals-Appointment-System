package com.ohmeal.reservation.service;

import com.ohmeal.reservation.config.OhmealProperties;
import com.ohmeal.reservation.model.vo.DepositQuoteVO;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Map;
import org.springframework.stereotype.Service;

@Service
public class CurrencyService {
  private static final String VERIFIED_ON = "2026-05-07";
  private static final Map<String, String> CURRENCIES = Map.of(
      "ko", "KRW",
      "en", "USD",
      "ja", "JPY",
      "zh-cn", "CNY",
      "zh-tw", "HKD"
  );

  private static final Map<String, BigDecimal> USD_RATES = Map.of(
      "ko", BigDecimal.valueOf(1449.98),
      "en", BigDecimal.ONE,
      "ja", BigDecimal.valueOf(156.35),
      "zh-cn", BigDecimal.valueOf(6.8057),
      "zh-tw", BigDecimal.valueOf(7.8342)
  );

  private final OhmealProperties properties;

  public CurrencyService(OhmealProperties properties) {
    this.properties = properties;
  }

  public String currencyForLocale(String locale) {
    return CURRENCIES.getOrDefault(locale, "USD");
  }

  public BigDecimal depositForLocale(String locale) {
    BigDecimal amount = properties.getReservation().getDepositUsd()
        .multiply(USD_RATES.getOrDefault(locale, BigDecimal.ONE));
    if ("KRW".equals(currencyForLocale(locale)) || "JPY".equals(currencyForLocale(locale))) {
      return amount.setScale(0, RoundingMode.HALF_UP);
    }
    return amount.setScale(2, RoundingMode.HALF_UP);
  }

  public DepositQuoteVO depositQuoteForLocale(String locale) {
    String currency = currencyForLocale(locale);
    return new DepositQuoteVO(
        depositForLocale(locale),
        currency,
        "%s prices use exchange rates verified on %s.".formatted(currency, VERIFIED_ON)
    );
  }

  public long toSmallestCurrencyUnit(String locale, BigDecimal amount) {
    String currency = currencyForLocale(locale);
    if ("KRW".equals(currency) || "JPY".equals(currency)) {
      return amount.setScale(0, RoundingMode.HALF_UP).longValueExact();
    }
    return amount.multiply(BigDecimal.valueOf(100)).setScale(0, RoundingMode.HALF_UP).longValueExact();
  }
}
