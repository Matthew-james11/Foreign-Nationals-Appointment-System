package com.ohmeal.reservation.common.page;

import java.util.List;

public record PageResult<T>(
    List<T> records,
    long total,
    int page,
    int pageSize
) {
}
