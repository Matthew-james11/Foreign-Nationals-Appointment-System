package com.ohmeal.reservation.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.ohmeal.reservation.common.BusinessException;
import com.ohmeal.reservation.dto.ReservationCreateDTO;
import com.ohmeal.reservation.mapper.ReservationMapper;
import com.ohmeal.reservation.vo.AvailabilitySlotVO;
import com.ohmeal.reservation.vo.AvailabilityVO;
import com.ohmeal.reservation.vo.ReservationCreateVO;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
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

  @Test
  void createsReservationWhenSlotHasCapacity() {
    ReservationCreateDTO dto = validDto();
    when(availabilityService.getAvailability(dto.date(), dto.partySize(), dto.locale()))
        .thenReturn(new AvailabilityVO(dto.date(), dto.locale(), dto.partySize(), null,
            List.of(new AvailabilitySlotVO("18:00", 8, null))));
    when(currencyService.depositForLocale("zh-cn")).thenReturn(BigDecimal.valueOf(108.60));
    when(currencyService.currencyForLocale("zh-cn")).thenReturn("CNY");
    when(paymentService.createCheckout(any())).thenReturn(new PaymentService.Checkout("http://checkout", "cs_test"));

    ReservationService service = new ReservationService(
        availabilityService, currencyService, paymentService, reservationMapper);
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

    ReservationService service = new ReservationService(
        availabilityService, currencyService, paymentService, reservationMapper);

    assertThatThrownBy(() -> service.createReservation(dto))
        .isInstanceOf(BusinessException.class)
        .hasMessageContaining("Selected time slot");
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
