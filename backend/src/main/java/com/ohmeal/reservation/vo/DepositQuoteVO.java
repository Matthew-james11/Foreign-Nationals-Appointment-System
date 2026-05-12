package com.ohmeal.reservation.vo;

import java.math.BigDecimal;

public record DepositQuoteVO(
    BigDecimal amount,
    String currency,
    String exchangeRateNote
) {
}
