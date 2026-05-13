# Backend API

All responses use:

```json
{
  "code": 1,
  "msg": "success",
  "data": {}
}
```

Errors use `code: 0` and a message.

## Public

### Health

`GET /`

Returns service status and example endpoints.

### Availability

`GET /api/availability?date=2026-05-14&partySize=2&locale=zh-cn`

Returns available reservation slots.

### Pricing

`GET /api/pricing/deposit?locale=zh-cn`

Returns deposit amount, currency, and exchange-rate note.

### Create Reservation

`POST /api/reservations`

Creates a reservation and returns a checkout URL.

### Stripe Webhook

`POST /api/payments/stripe/webhook`

Requires `Stripe-Signature`. Marks reservations paid or failed based on Stripe checkout events.

## Admin

Admin routes require `Authorization: Bearer <token>` except login.

### Login

`POST /api/admin/login`

```json
{
  "username": "admin",
  "password": "ohmeal-admin"
}
```

Returns an admin token and expiry.

### Legacy Reservations List

`GET /api/admin/reservations`

Returns all reservations. Kept for frontend compatibility.

### Orders Page

`GET /api/admin/orders?page=1&pageSize=20`

Optional filters:

- `reservationStatus`
- `depositStatus`
- `dateFrom`
- `dateTo`
- `keyword`

Returns `PageResult<ReservationVO>`.

### Orders Overview

`GET /api/admin/orders/overview`

Returns merchant dashboard counters. Cached in Redis for 60 seconds.

### Order Detail

`GET /api/admin/orders/{reservationId}`

Returns one reservation order.

### Update Order Status

`PATCH /api/admin/orders/{reservationId}/status`

```json
{
  "status": "confirmed"
}
```

Allowed target statuses:

- `confirmed`
- `cancelled`
- `completed`

