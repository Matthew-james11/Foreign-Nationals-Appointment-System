package com.ohmeal.reservation.vo;

public record AvailabilitySlotVO(
    String time,
    int remainingCapacity,
    String note
) {
}
