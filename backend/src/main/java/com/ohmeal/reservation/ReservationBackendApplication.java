package com.ohmeal.reservation;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@MapperScan("com.ohmeal.reservation.repository")
@SpringBootApplication
public class ReservationBackendApplication {

  public static void main(String[] args) {
    SpringApplication.run(ReservationBackendApplication.class, args);
  }
}
