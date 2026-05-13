package com.ohmeal.reservation.model.vo;

public record AvailabilitySlotVO(
    String time,
    int remainingCapacity,
    String note
) {
}
