package com.ohmeal.reservation.model.vo;

public record LoginVO(
    String token,
    long expiresInSeconds
) {
}
