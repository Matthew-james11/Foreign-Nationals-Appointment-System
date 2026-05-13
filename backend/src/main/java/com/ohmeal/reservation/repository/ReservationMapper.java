package com.ohmeal.reservation.repository;

import com.ohmeal.reservation.model.entity.Reservation;
import com.ohmeal.reservation.model.entity.ReservationOrderStats;
import com.ohmeal.reservation.model.entity.SlotUsage;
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

  List<Reservation> findOrders(
      @Param("reservationStatus") String reservationStatus,
      @Param("depositStatus") String depositStatus,
      @Param("dateFrom") LocalDate dateFrom,
      @Param("dateTo") LocalDate dateTo,
      @Param("keyword") String keyword,
      @Param("limit") int limit,
      @Param("offset") int offset
  );

  long countOrders(
      @Param("reservationStatus") String reservationStatus,
      @Param("depositStatus") String depositStatus,
      @Param("dateFrom") LocalDate dateFrom,
      @Param("dateTo") LocalDate dateTo,
      @Param("keyword") String keyword
  );

  ReservationOrderStats getOrderStats(@Param("today") LocalDate today);

  int markPaidIfPending(
      @Param("reservationId") String reservationId,
      @Param("paymentIntentId") String paymentIntentId
  );

  int markFailedIfPending(@Param("reservationId") String reservationId);

  int updateReservationStatus(
      @Param("reservationId") String reservationId,
      @Param("fromStatuses") List<String> fromStatuses,
      @Param("toStatus") String toStatus
  );

  int updateStripeSession(
      @Param("reservationId") String reservationId,
      @Param("stripeSessionId") String stripeSessionId
  );
}
