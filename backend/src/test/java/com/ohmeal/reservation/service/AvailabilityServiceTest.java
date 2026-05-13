package com.ohmeal.reservation.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.when;

import com.ohmeal.reservation.config.OhmealProperties;
import com.ohmeal.reservation.model.entity.SlotUsage;
import com.ohmeal.reservation.repository.ReservationMapper;
import com.ohmeal.reservation.model.vo.AvailabilityVO;
import java.time.LocalDate;
import java.util.List;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class AvailabilityServiceTest {
  @Mock
  private ReservationMapper reservationMapper;

  @Test
  void returnsOnlySlotsWithEnoughCapacity() {
    OhmealProperties properties = new OhmealProperties();
    SlotUsage usage = new SlotUsage();
    usage.setTimeSlot("18:00");
    usage.setReservedSeats(22);
    when(reservationMapper.findReservedSeatsByDate(LocalDate.parse("2026-05-15")))
        .thenReturn(List.of(usage));

    AvailabilityService service = new AvailabilityService(reservationMapper, properties);
    AvailabilityVO availability = service.getAvailability(LocalDate.parse("2026-05-15"), 4, "zh-cn");

    assertThat(availability.slots()).extracting("time").doesNotContain("18:00");
    assertThat(availability.specialNote()).contains("weekends");
  }

  @Test
  void addsGroupDinnerNoteForLargePartyAtSevenPm() {
    when(reservationMapper.findReservedSeatsByDate(LocalDate.parse("2026-05-14")))
        .thenReturn(List.of());

    AvailabilityService service = new AvailabilityService(reservationMapper, new OhmealProperties());
    AvailabilityVO availability = service.getAvailability(LocalDate.parse("2026-05-14"), 6, "en");

    assertThat(availability.slots())
        .filteredOn(slot -> slot.time().equals("19:00"))
        .singleElement()
        .extracting("note")
        .isEqualTo("Best for group dinner pacing.");
  }
}
