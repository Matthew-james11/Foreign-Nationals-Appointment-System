package com.ohmeal.reservation.common;

public class BusinessException extends RuntimeException {
  public BusinessException(String message) {
    super(message);
  }
}
