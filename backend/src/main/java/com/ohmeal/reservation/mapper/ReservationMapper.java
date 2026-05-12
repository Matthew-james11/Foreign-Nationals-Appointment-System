package com.ohmeal.reservation.mapper;

import com.ohmeal.reservation.entity.Reservation;
import com.ohmeal.reservation.entity.SlotUsage;
import java.time.LocalDate;
import java.util.List;
import org.apache.ibatis.annotations.Param;

public interface ReservationMapper {
  int ensureSlotLock(@Param("date") LocalDate date, @Param("timeSlot") String timeSlot);

  Long lockSlot(@Param("date") LocalDate date, @Param("timeSlot") String timeSlot);

  int insert(Reservation reservation);

  List<SlotUsage> findReservedSeatsByDate(@Param("date") LocalDate date);

  Reservation findByReservationId(@Param("reservationId") String reservationId);

  List<Reservation> findAll();

  int markPaidIfPending(
      @Param("reservationId") String reservationId,
      @Param("paymentIntentId") String paymentIntentId
  );

  int markFailedIfPending(@Param("reservationId") String reservationId);

  int updateStripeSession(
      @Param("reservationId") String reservationId,
      @Param("stripeSessionId") String stripeSessionId
  );
}
