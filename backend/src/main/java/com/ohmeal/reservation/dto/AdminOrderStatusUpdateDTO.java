package com.ohmeal.reservation.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record AdminOrderStatusUpdateDTO(
    @NotBlank @Pattern(regexp = "^(confirmed|cancelled|completed)$") String status
) {
}
