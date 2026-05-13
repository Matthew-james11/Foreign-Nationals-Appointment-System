package com.ohmeal.reservation.model.entity;

public class SlotUsage {
  private String timeSlot;
  private int reservedSeats;

  public String getTimeSlot() {
    return timeSlot;
  }

  public void setTimeSlot(String timeSlot) {
    this.timeSlot = timeSlot;
  }

  public int getReservedSeats() {
    return reservedSeats;
  }

  public void setReservedSeats(int reservedSeats) {
    this.reservedSeats = reservedSeats;
  }
}
