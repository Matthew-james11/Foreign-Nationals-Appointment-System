package com.ohmeal.reservation.dto;

import jakarta.validation.constraints.NotBlank;

public record AdminLoginDTO(
    String username,
    @NotBlank String password
) {
}
