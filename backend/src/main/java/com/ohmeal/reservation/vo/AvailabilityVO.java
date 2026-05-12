package com.ohmeal.reservation.vo;

import java.time.LocalDate;
import java.util.List;

public record AvailabilityVO(
    LocalDate date,
    String locale,
    int partySize,
    String specialNote,
    List<AvailabilitySlotVO> slots
) {
}
