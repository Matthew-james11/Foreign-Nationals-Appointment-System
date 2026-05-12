# Oh!MeaL Reservation Backend

独立 Spring Boot 预约后端，按 sky-take-out 常见分层方式组织：

- `controller`: REST API
- `service`: 预约、容量、支付、邮件、管理员登录业务
- `mapper`: MyBatis 数据访问
- `entity`: 数据库实体
- `dto`: 请求参数
- `vo`: 响应数据
- `config` / `common`: 配置、鉴权、统一响应和异常处理

## 技术栈

- Spring Boot 3.5.14
- Java 21 target
- Maven
- MyBatis
- MySQL
- Redis
- Stripe Checkout + Webhook
- Spring Mail
- 手写 HS256 JWT 管理员令牌

## 本地启动

1. 启动 MySQL 和 Redis：

```bash
cd backend
docker compose up -d
```

2. 设置环境变量。可参考 `.env.example`，如果使用上面的 Docker Compose，关键值是：

```bash
export MYSQL_URL='jdbc:mysql://localhost:13306/ohmeal_reservation?useUnicode=true&characterEncoding=utf8&serverTimezone=Asia/Shanghai'
export MYSQL_PASSWORD=ohmeal
export FRONTEND_URL=http://localhost:3000
export CORS_ALLOWED_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
export JWT_SECRET=replace-with-a-long-random-secret
export ADMIN_USERNAME=admin
export ADMIN_PASSWORD=ohmeal-admin
```

3. 启动后端：

```bash
mvn spring-boot:run
```

后端默认运行在 `http://localhost:8080`。

4. 前端 `.env.local` 需要包含：

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
```

然后在项目根目录继续运行：

```bash
npm run dev
```

## API

统一响应格式：

```json
{
  "code": 1,
  "msg": "success",
  "data": {}
}
```

### 查询可用时段

`GET /api/availability?date=2026-05-14&partySize=2&locale=zh-cn`

返回当前前端需要的 `date`、`locale`、`partySize`、`specialNote` 和 `slots`。

容量规则：

- 基础时段：`11:30`、`12:30`、`13:30`、`15:00`、`17:00`、`18:00`、`19:00`、`20:00`
- 每时段默认容量 24
- 只统计 `reservation_status in ('pending', 'confirmed')` 且 `deposit_status in ('pending', 'paid')` 的预约

### 创建预约

`POST /api/reservations`

请求体：

```json
{
  "locale": "zh-cn",
  "date": "2026-05-14",
  "timeSlot": "18:00",
  "partySize": 2,
  "name": "Guest Name",
  "email": "guest@example.com",
  "countryCode": "+86",
  "phone": "13800138000",
  "occasionType": "hosted-dinner",
  "notes": "window seat"
}
```

返回：

```json
{
  "reservationId": "uuid",
  "checkoutUrl": "https://checkout.stripe.com/..."
}
```

没有配置 `STRIPE_SECRET_KEY` 时，会返回 demo 成功页地址，方便本地跑通流程。

### Stripe Webhook

`POST /api/payments/stripe/webhook`

需要 `Stripe-Signature` 请求头。处理：

- `checkout.session.completed`: 预约变为 `paid` / `confirmed`，并尝试发送确认邮件
- `checkout.session.expired` 或 `checkout.session.async_payment_failed`: 预约变为 `failed` / `draft`

### 管理员登录

`POST /api/admin/login`

请求体：

```json
{
  "username": "admin",
  "password": "ohmeal-admin"
}
```

返回 JWT：

```json
{
  "token": "jwt",
  "expiresInSeconds": 28800
}
```

### 预约列表

`GET /api/admin/reservations`

需要请求头：

```http
Authorization: Bearer <token>
```

返回预约列表，字段对齐前端 `ReservationRecord`。

## 前端接入总结

当前前端已经改为直连 Spring Boot 后端：

- 预约表单从 `NEXT_PUBLIC_API_BASE_URL/api/availability` 读取时段
- 预约提交到 `NEXT_PUBLIC_API_BASE_URL/api/reservations`
- 管理员登录调用 `NEXT_PUBLIC_API_BASE_URL/api/admin/login`
- 管理后台使用 JWT 调用 `NEXT_PUBLIC_API_BASE_URL/api/admin/reservations`

旧的 Next API Routes 仍保留为过渡兼容入口，但现在只代理到 Spring Boot API，不再执行旧 Supabase 写入、mock availability 或旧 Stripe webhook 逻辑。

## Backend Review 修正记录

针对 `backend-review-2026-05-10.md` 中的建议，当前处理如下：

- 并发容量竞争：Spring Boot 创建预约时使用 `reservation_slot_lock` 行锁，并在事务内重新查询容量后写入。
- Availability mock fallback：旧 Next availability helper 已移除 mock fallback；公开 Next route 已代理到 Spring Boot。
- Stripe webhook 幂等：支付成功/失败更新只作用于 `pending` 状态，确认邮件只在首次成功更新后发送。
- 数据库错误处理：旧 helper 不再吞掉 Supabase 错误；Spring Boot 使用统一异常处理并记录数据访问异常。
- 创建预约事务：Spring Boot `ReservationService.createReservation` 使用事务保护容量检查、写入和 checkout session 绑定。
- 预约创建限流：`ReservationRateLimitInterceptor` 按客户端 IP 做每分钟限流，Redis 可用时使用 Redis，开发环境 Redis 不可用时使用内存 fallback。
- 电话校验：前端 legacy schema 和 Spring DTO 都限制电话区号与号码格式。
- 环境变量类型安全：Spring Boot `OhmealProperties` 使用 `@ConfigurationProperties` + Bean Validation 校验关键配置。
- 容量常量：后端通过 `ohmeal.reservation.slot-capacity` 配置；旧前端 helper 也抽出 `reservationSlotCapacity` 常量。
- 管理端 CSRF：管理登录改为 Bearer JWT，前端直连 Spring Boot；旧 Next 表单 cookie 登录入口已禁用。
- 数据库索引：新增 `reservation_capacity_lookup_idx(date, reservation_status, deposit_status, time_slot)` 用于容量查询。

## 验证

```bash
cd backend
mvn test
```

前端：

```bash
npm run typecheck
```

本次实现已覆盖的测试：

- 可用时段容量过滤
- 大桌 19:00 提示
- 成功创建预约并生成 checkout 地址
- 容量不足时拒绝创建预约
