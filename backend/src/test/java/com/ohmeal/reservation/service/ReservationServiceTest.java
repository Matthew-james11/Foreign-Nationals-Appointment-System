package com.ohmeal.reservation.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.ohmeal.reservation.common.exception.BusinessException;
import com.ohmeal.reservation.dto.ReservationCreateDTO;
import com.ohmeal.reservation.model.entity.Reservation;
import com.ohmeal.reservation.repository.ReservationMapper;
import com.ohmeal.reservation.model.vo.AvailabilitySlotVO;
import com.ohmeal.reservation.model.vo.AvailabilityVO;
import com.ohmeal.reservation.model.vo.ReservationCreateVO;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class ReservationServiceTest {
  @Mock
  private AvailabilityService availabilityService;
  @Mock
  private CurrencyService currencyService;
  @Mock
  private PaymentService paymentService;
  @Mock
  private ReservationMapper reservationMapper;
  @Mock
  private StringRedisTemplate redisTemplate;
  @Mock
  private ObjectMapper objectMapper;

  @Test
  void createsReservationWhenSlotHasCapacity() {
    ReservationCreateDTO dto = validDto();
    when(availabilityService.getAvailability(dto.date(), dto.partySize(), dto.locale()))
        .thenReturn(new AvailabilityVO(dto.date(), dto.locale(), dto.partySize(), null,
            List.of(new AvailabilitySlotVO("18:00", 8, null))));
    when(currencyService.depositForLocale("zh-cn")).thenReturn(BigDecimal.valueOf(108.60));
    when(currencyService.currencyForLocale("zh-cn")).thenReturn("CNY");
    when(paymentService.createCheckout(any())).thenReturn(new PaymentService.Checkout("http://checkout", "cs_test"));

    ReservationService service = service();
    ReservationCreateVO created = service.createReservation(dto);

    assertThat(created.checkoutUrl()).isEqualTo("http://checkout");
    assertThat(created.reservationId()).isNotBlank();
    verify(reservationMapper).insert(any());
    verify(reservationMapper).updateStripeSession(created.reservationId(), "cs_test");
  }

  @Test
  void rejectsReservationWhenSlotIsUnavailable() {
    ReservationCreateDTO dto = validDto();
    when(availabilityService.getAvailability(dto.date(), dto.partySize(), dto.locale()))
        .thenReturn(new AvailabilityVO(dto.date(), dto.locale(), dto.partySize(), null, List.of()));

    assertThatThrownBy(() -> service().createReservation(dto))
        .isInstanceOf(BusinessException.class)
        .hasMessageContaining("Selected time slot");
  }

  @Test
  void confirmsPendingOrder() {
    Reservation pending = reservation("pending");
    Reservation confirmed = reservation("confirmed");
    when(reservationMapper.findByReservationId("res-1")).thenReturn(pending, confirmed);
    when(reservationMapper.updateReservationStatus(
        eq("res-1"), eq(List.of("pending", "draft")), eq("confirmed"))).thenReturn(1);

    assertThat(service().updateOrderStatus("res-1", "confirmed").reservationStatus())
        .isEqualTo("confirmed");
  }

  @Test
  void rejectsCancellingCompletedOrder() {
    when(reservationMapper.findByReservationId("res-1")).thenReturn(reservation("completed"));

    assertThatThrownBy(() -> service().updateOrderStatus("res-1", "cancelled"))
        .isInstanceOf(BusinessException.class)
        .hasMessageContaining("cannot be cancelled");
  }

  private ReservationService service() {
    return new ReservationService(
        availabilityService, currencyService, paymentService, reservationMapper, redisTemplate, objectMapper);
  }

  private Reservation reservation(String status) {
    Reservation reservation = new Reservation();
    reservation.setReservationId("res-1");
    reservation.setLocale("zh-cn");
    reservation.setDate(LocalDate.parse("2026-05-14"));
    reservation.setTimeSlot("18:00");
    reservation.setPartySize(2);
    reservation.setName("Guest Name");
    reservation.setEmail("guest@example.com");
    reservation.setCountryCode("+86");
    reservation.setPhone("13800138000");
    reservation.setOccasionType("hosted-dinner");
    reservation.setDepositAmount(BigDecimal.valueOf(102.09));
    reservation.setDepositCurrency("CNY");
    reservation.setDepositStatus("paid");
    reservation.setReservationStatus(status);
    reservation.setCreatedAt(LocalDateTime.parse("2026-05-13T10:00:00"));
    return reservation;
  }

  private ReservationCreateDTO validDto() {
    return new ReservationCreateDTO(
        "zh-cn",
        LocalDate.parse("2026-05-14"),
        "18:00",
        2,
        "Guest Name",
        "guest@example.com",
        "+86",
        "13800138000",
        "hosted-dinner",
        "window seat"
    );
  }
}
