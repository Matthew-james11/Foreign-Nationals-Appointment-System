package com.ohmeal.reservation.service;

import com.ohmeal.reservation.config.OhmealProperties;
import com.ohmeal.reservation.model.entity.SlotUsage;
import com.ohmeal.reservation.repository.ReservationMapper;
import com.ohmeal.reservation.model.vo.AvailabilitySlotVO;
import com.ohmeal.reservation.model.vo.AvailabilityVO;
import java.time.DayOfWeek;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;

@Service
public class AvailabilityService {
  public static final List<String> BASE_SLOTS = List.of(
      "11:30", "12:30", "13:30", "15:00", "17:00", "18:00", "19:00", "20:00"
  );

  private final ReservationMapper reservationMapper;
  private final OhmealProperties properties;

  public AvailabilityService(ReservationMapper reservationMapper, OhmealProperties properties) {
    this.reservationMapper = reservationMapper;
    this.properties = properties;
  }

  public AvailabilityVO getAvailability(LocalDate date, int partySize, String locale) {
    Map<String, Integer> reservedSeats = reservationMapper.findReservedSeatsByDate(date).stream()
        .collect(Collectors.toMap(SlotUsage::getTimeSlot, SlotUsage::getReservedSeats));
    int slotCapacity = properties.getReservation().getSlotCapacity();

    List<AvailabilitySlotVO> slots = BASE_SLOTS.stream()
        .map(time -> {
          int remainingCapacity = Math.max(0, slotCapacity - reservedSeats.getOrDefault(time, 0));
          String note = "19:00".equals(time) && partySize >= 6 ? "Best for group dinner pacing." : null;
          return new AvailabilitySlotVO(time, remainingCapacity, note);
        })
        .filter(slot -> slot.remainingCapacity() >= partySize)
        .toList();

    DayOfWeek dayOfWeek = date.getDayOfWeek();
    String specialNote = dayOfWeek == DayOfWeek.FRIDAY || dayOfWeek == DayOfWeek.SATURDAY
        ? "Popular evening slots may sell out early on weekends."
        : null;

    return new AvailabilityVO(date, locale, partySize, specialNote, slots);
  }
}
