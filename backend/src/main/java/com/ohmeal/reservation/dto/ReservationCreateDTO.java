package com.ohmeal.reservation.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

public record ReservationCreateDTO(
    @NotBlank @Pattern(regexp = "^(en|zh-cn|zh-tw|ko|ja)$") String locale,
    @NotNull LocalDate date,
    @NotBlank @Pattern(regexp = "^\\d{2}:\\d{2}$") String timeSlot,
    @NotNull @Min(1) @Max(12) Integer partySize,
    @NotBlank @Size(min = 2, max = 120) String name,
    @NotBlank @Email String email,
    @NotBlank @Pattern(regexp = "^\\+[1-9]\\d{0,3}$") String countryCode,
    @NotBlank @Pattern(regexp = "^[0-9\\-\\s()]{6,40}$") String phone,
    @NotBlank String occasionType,
    @Size(max = 500) String notes
) {
}
