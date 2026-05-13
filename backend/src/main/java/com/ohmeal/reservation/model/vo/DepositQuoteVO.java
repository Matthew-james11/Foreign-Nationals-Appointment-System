package com.ohmeal.reservation.model.vo;

import java.math.BigDecimal;

public record DepositQuoteVO(
    BigDecimal amount,
    String currency,
    String exchangeRateNote
) {
}
