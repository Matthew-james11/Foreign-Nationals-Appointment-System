package com.ohmeal.reservation.service;

import com.ohmeal.reservation.common.BusinessException;
import com.ohmeal.reservation.dto.ReservationCreateDTO;
import com.ohmeal.reservation.entity.Reservation;
import com.ohmeal.reservation.mapper.ReservationMapper;
import com.ohmeal.reservation.vo.AvailabilityVO;
import com.ohmeal.reservation.vo.ReservationCreateVO;
import com.ohmeal.reservation.vo.ReservationVO;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ReservationService {
  private final AvailabilityService availabilityService;
  private final CurrencyService currencyService;
  private final PaymentService paymentService;
  private final ReservationMapper reservationMapper;

  public ReservationService(
      AvailabilityService availabilityService,
      CurrencyService currencyService,
      PaymentService paymentService,
      ReservationMapper reservationMapper
  ) {
    this.availabilityService = availabilityService;
    this.currencyService = currencyService;
    this.paymentService = paymentService;
    this.reservationMapper = reservationMapper;
  }

  @Transactional
  public ReservationCreateVO createReservation(ReservationCreateDTO dto) {
    reservationMapper.ensureSlotLock(dto.date(), dto.timeSlot());
    reservationMapper.lockSlot(dto.date(), dto.timeSlot());

    AvailabilityVO availability = availabilityService.getAvailability(dto.date(), dto.partySize(), dto.locale());
    boolean slotAvailable = availability.slots().stream()
        .anyMatch(slot -> slot.time().equals(dto.timeSlot()) && slot.remainingCapacity() >= dto.partySize());
    if (!slotAvailable) {
      throw new BusinessException("Selected time slot is no longer available.");
    }

    Reservation reservation = new Reservation();
    reservation.setReservationId(UUID.randomUUID().toString());
    reservation.setLocale(dto.locale());
    reservation.setDate(dto.date());
    reservation.setTimeSlot(dto.timeSlot());
    reservation.setPartySize(dto.partySize());
    reservation.setName(dto.name());
    reservation.setEmail(dto.email());
    reservation.setCountryCode(dto.countryCode());
    reservation.setPhone(dto.phone());
    reservation.setOccasionType(dto.occasionType());
    reservation.setNotes(dto.notes());
    reservation.setDepositAmount(currencyService.depositForLocale(dto.locale()));
    reservation.setDepositCurrency(currencyService.currencyForLocale(dto.locale()));
    reservation.setDepositStatus("pending");
    reservation.setReservationStatus("pending");
    reservation.setCreatedAt(LocalDateTime.now());

    reservationMapper.insert(reservation);
    PaymentService.Checkout checkout = paymentService.createCheckout(reservation);
    if (checkout.sessionId() != null) {
      reservationMapper.updateStripeSession(reservation.getReservationId(), checkout.sessionId());
    }

    return new ReservationCreateVO(reservation.getReservationId(), checkout.checkoutUrl());
  }

  public List<ReservationVO> listReservations() {
    return reservationMapper.findAll().stream().map(this::toVO).toList();
  }

  public Reservation findByReservationId(String reservationId) {
    return reservationMapper.findByReservationId(reservationId);
  }

  public boolean markPaidIfPending(String reservationId, String paymentIntentId) {
    return reservationMapper.markPaidIfPending(reservationId, paymentIntentId) > 0;
  }

  public boolean markFailedIfPending(String reservationId) {
    return reservationMapper.markFailedIfPending(reservationId) > 0;
  }

  public ReservationVO toVO(Reservation reservation) {
    return new ReservationVO(
        reservation.getReservationId(),
        reservation.getLocale(),
        reservation.getDate(),
        reservation.getTimeSlot(),
        reservation.getPartySize(),
        reservation.getName(),
        reservation.getEmail(),
        reservation.getCountryCode(),
        reservation.getPhone(),
        reservation.getOccasionType(),
        reservation.getNotes(),
        reservation.getDepositAmount(),
        reservation.getDepositCurrency(),
        reservation.getDepositStatus(),
        reservation.getReservationStatus(),
        reservation.getPaymentIntentId(),
        reservation.getCreatedAt()
    );
  }
}
