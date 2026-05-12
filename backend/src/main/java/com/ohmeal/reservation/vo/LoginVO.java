package com.ohmeal.reservation.vo;

public record LoginVO(
    String token,
    long expiresInSeconds
) {
}
