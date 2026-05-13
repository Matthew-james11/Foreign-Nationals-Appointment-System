package com.ohmeal.reservation.model.entity;

public class ReservationOrderStats {
  private long totalOrders;
  private long pendingOrders;
  private long confirmedOrders;
  private long cancelledOrders;
  private long completedOrders;
  private long paidDeposits;
  private long pendingDeposits;
  private long todayOrders;
  private long upcomingOrders;

  public long getTotalOrders() {
    return totalOrders;
  }

  public void setTotalOrders(long totalOrders) {
    this.totalOrders = totalOrders;
  }

  public long getPendingOrders() {
    return pendingOrders;
  }

  public void setPendingOrders(long pendingOrders) {
    this.pendingOrders = pendingOrders;
  }

  public long getConfirmedOrders() {
    return confirmedOrders;
  }

  public void setConfirmedOrders(long confirmedOrders) {
    this.confirmedOrders = confirmedOrders;
  }

  public long getCancelledOrders() {
    return cancelledOrders;
  }

  public void setCancelledOrders(long cancelledOrders) {
    this.cancelledOrders = cancelledOrders;
  }

  public long getCompletedOrders() {
    return completedOrders;
  }

  public void setCompletedOrders(long completedOrders) {
    this.completedOrders = completedOrders;
  }

  public long getPaidDeposits() {
    return paidDeposits;
  }

  public void setPaidDeposits(long paidDeposits) {
    this.paidDeposits = paidDeposits;
  }

  public long getPendingDeposits() {
    return pendingDeposits;
  }

  public void setPendingDeposits(long pendingDeposits) {
    this.pendingDeposits = pendingDeposits;
  }

  public long getTodayOrders() {
    return todayOrders;
  }

  public void setTodayOrders(long todayOrders) {
    this.todayOrders = todayOrders;
  }

  public long getUpcomingOrders() {
    return upcomingOrders;
  }

  public void setUpcomingOrders(long upcomingOrders) {
    this.upcomingOrders = upcomingOrders;
  }
}
