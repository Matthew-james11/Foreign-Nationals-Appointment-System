package com.ohmeal.reservation.model.vo;

public record ReservationOrderOverviewVO(
    long totalOrders,
    long pendingOrders,
    long confirmedOrders,
    long cancelledOrders,
    long completedOrders,
    long paidDeposits,
    long pendingDeposits,
    long todayOrders,
    long upcomingOrders
) {
}
