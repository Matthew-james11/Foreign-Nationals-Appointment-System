package com.ohmeal.reservation.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.ohmeal.reservation.common.constant.ReservationConstants;
import com.ohmeal.reservation.common.exception.BusinessException;
import com.ohmeal.reservation.common.page.PageResult;
import com.ohmeal.reservation.dto.ReservationCreateDTO;
import com.ohmeal.reservation.model.entity.Reservation;
import com.ohmeal.reservation.model.entity.ReservationOrderStats;
import com.ohmeal.reservation.repository.ReservationMapper;
import com.ohmeal.reservation.model.vo.AvailabilityVO;
import com.ohmeal.reservation.model.vo.ReservationCreateVO;
import com.ohmeal.reservation.model.vo.ReservationOrderOverviewVO;
import com.ohmeal.reservation.model.vo.ReservationVO;
import com.ohmeal.reservation.utils.RedisKeyUtils;
import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ReservationService {
  private final AvailabilityService availabilityService;
  private final CurrencyService currencyService;
  private final PaymentService paymentService;
  private final ReservationMapper reservationMapper;
  private final StringRedisTemplate redisTemplate;
  private final ObjectMapper objectMapper;

  public ReservationService(
      AvailabilityService availabilityService,
      CurrencyService currencyService,
      PaymentService paymentService,
      ReservationMapper reservationMapper,
      StringRedisTemplate redisTemplate,
      ObjectMapper objectMapper
  ) {
    this.availabilityService = availabilityService;
    this.currencyService = currencyService;
    this.paymentService = paymentService;
    this.reservationMapper = reservationMapper;
    this.redisTemplate = redisTemplate;
    this.objectMapper = objectMapper;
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
    evictOrderOverview();

    return new ReservationCreateVO(reservation.getReservationId(), checkout.checkoutUrl());
  }

  public List<ReservationVO> listReservations() {
    return reservationMapper.findAll().stream().map(this::toVO).toList();
  }

  public PageResult<ReservationVO> pageOrders(
      String reservationStatus,
      String depositStatus,
      LocalDate dateFrom,
      LocalDate dateTo,
      String keyword,
      int page,
      int pageSize
  ) {
    String normalizedReservationStatus = normalizeOptional(reservationStatus);
    String normalizedDepositStatus = normalizeOptional(depositStatus);
    validateStatus("reservationStatus", normalizedReservationStatus, ReservationConstants.RESERVATION_STATUSES);
    validateStatus("depositStatus", normalizedDepositStatus, ReservationConstants.DEPOSIT_STATUSES);
    if (dateFrom != null && dateTo != null && dateFrom.isAfter(dateTo)) {
      throw new BusinessException("dateFrom must not be after dateTo");
    }

    int safePage = Math.max(1, page);
    int safePageSize = pageSize <= 0
        ? ReservationConstants.DEFAULT_ORDER_PAGE_SIZE
        : Math.min(pageSize, ReservationConstants.MAX_ORDER_PAGE_SIZE);
    int offset = (safePage - 1) * safePageSize;
    String normalizedKeyword = normalizeOptional(keyword);

    long total = reservationMapper.countOrders(
        normalizedReservationStatus, normalizedDepositStatus, dateFrom, dateTo, normalizedKeyword);
    List<ReservationVO> records = reservationMapper.findOrders(
            normalizedReservationStatus, normalizedDepositStatus, dateFrom, dateTo,
            normalizedKeyword, safePageSize, offset)
        .stream()
        .map(this::toVO)
        .toList();
    return new PageResult<>(records, total, safePage, safePageSize);
  }

  public ReservationVO getOrder(String reservationId) {
    Reservation reservation = reservationMapper.findByReservationId(reservationId);
    if (reservation == null) {
      throw new BusinessException("Reservation order not found.");
    }
    return toVO(reservation);
  }

  public ReservationOrderOverviewVO orderOverview() {
    String cacheKey = orderOverviewCacheKey();
    try {
      String cached = redisTemplate.opsForValue().get(cacheKey);
      if (cached != null && !cached.isBlank()) {
        return objectMapper.readValue(cached, ReservationOrderOverviewVO.class);
      }
    } catch (Exception ignored) {
      // Cache failures must not block the operator dashboard.
    }

    ReservationOrderOverviewVO overview = toOverviewVO(reservationMapper.getOrderStats(LocalDate.now()));
    try {
      redisTemplate.opsForValue().set(cacheKey, objectMapper.writeValueAsString(overview), Duration.ofSeconds(60));
    } catch (Exception ignored) {
      // Cache failures must not block the operator dashboard.
    }
    return overview;
  }

  @Transactional
  public ReservationVO updateOrderStatus(String reservationId, String requestedStatus) {
    String toStatus = requestedStatus.toLowerCase(Locale.ROOT);
    Reservation current = reservationMapper.findByReservationId(reservationId);
    if (current == null) {
      throw new BusinessException("Reservation order not found.");
    }

    String currentStatus = current.getReservationStatus();
    if (toStatus.equals(currentStatus)) {
      return toVO(current);
    }

    List<String> allowedFromStatuses = allowedFromStatuses(toStatus, currentStatus);
    int updated = reservationMapper.updateReservationStatus(reservationId, allowedFromStatuses, toStatus);
    if (updated == 0) {
      throw new BusinessException("Reservation order status changed. Please reload and try again.");
    }
    evictOrderOverview();
    return getOrder(reservationId);
  }

  public Reservation findByReservationId(String reservationId) {
    return reservationMapper.findByReservationId(reservationId);
  }

  public boolean markPaidIfPending(String reservationId, String paymentIntentId) {
    boolean changed = reservationMapper.markPaidIfPending(reservationId, paymentIntentId) > 0;
    if (changed) {
      evictOrderOverview();
    }
    return changed;
  }

  public boolean markFailedIfPending(String reservationId) {
    boolean changed = reservationMapper.markFailedIfPending(reservationId) > 0;
    if (changed) {
      evictOrderOverview();
    }
    return changed;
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

  private String normalizeOptional(String value) {
    if (value == null || value.isBlank()) {
      return null;
    }
    return value.trim().toLowerCase(Locale.ROOT);
  }

  private void validateStatus(String field, String status, Set<String> allowedStatuses) {
    if (status != null && !allowedStatuses.contains(status)) {
      throw new BusinessException(field + " is invalid.");
    }
  }

  private List<String> allowedFromStatuses(String toStatus, String currentStatus) {
    return switch (toStatus) {
      case ReservationConstants.STATUS_CONFIRMED -> List.of(
          ReservationConstants.STATUS_PENDING, ReservationConstants.STATUS_DRAFT);
      case ReservationConstants.STATUS_CANCELLED -> {
        if (ReservationConstants.STATUS_COMPLETED.equals(currentStatus)) {
          throw new BusinessException("Completed reservation orders cannot be cancelled.");
        }
        yield List.of(
            ReservationConstants.STATUS_PENDING,
            ReservationConstants.STATUS_DRAFT,
            ReservationConstants.STATUS_CONFIRMED);
      }
      case ReservationConstants.STATUS_COMPLETED -> List.of(ReservationConstants.STATUS_CONFIRMED);
      default -> throw new BusinessException("reservationStatus is invalid.");
    };
  }

  private ReservationOrderOverviewVO toOverviewVO(ReservationOrderStats stats) {
    return new ReservationOrderOverviewVO(
        stats.getTotalOrders(),
        stats.getPendingOrders(),
        stats.getConfirmedOrders(),
        stats.getCancelledOrders(),
        stats.getCompletedOrders(),
        stats.getPaidDeposits(),
        stats.getPendingDeposits(),
        stats.getTodayOrders(),
        stats.getUpcomingOrders()
    );
  }

  private String orderOverviewCacheKey() {
    return RedisKeyUtils.adminOrderOverview(LocalDate.now());
  }

  private void evictOrderOverview() {
    try {
      redisTemplate.delete(orderOverviewCacheKey());
    } catch (Exception ignored) {
      // Cache failures must not block writes.
    }
  }
}
