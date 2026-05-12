# 外国人预约系统 - 后端逻辑审查报告

审查日期：2026-05-10
审查范围：完整后端代码库

---

## 📊 审查概述

相比 2026-05-08 的审查，已有 **7 个问题得到修复**，目前仍有 **10 个问题**需要关注。

**修复统计：**
| 严重级别 | 已修复 | 仍存在 |
|---------|-------|-------|
| 🔴 严重 | 2 | 1 |
| 🟠 高 | 2 | 3 |
| 🟡 中 | 2 | 3 |
| 🟢 低 | 1 | 3 |
| **总计** | **7** | **10** |

---

## ✅ 已修复的问题

### 1. ✅ Stripe API Version 已设置
**状态**: 已修复

**修复前**: `apiVersion: undefined`
**修复后**: `apiVersion: "2025-02-24.acacia"`

---

### 2. ✅ Admin Cookie 安全改进
**状态**: 已修复

**修复前**: 明文密码存储在 Cookie 中
**修复后**: 使用 HMAC-SHA256 签名的 Session Token
- 包含时间戳和随机数 (nonce)
- 使用 `timingSafeEqual` 防止时序攻击
- Token 8 小时后过期

---

### 3. ✅ Middleware 路由规则简化
**状态**: 已修复

**修复前**: 多条重叠规则
**修复后**: 单一规则 `["/", "/((?!api|_next|studio|.*\\..*).*)"]`

---

### 4. ✅ Sanity Schema 完整性
**状态**: 已修复

**修复前**: 缺少多个关键字段
**修复后**: `siteSettingsSchema` 包含所有必要字段：
- hero: primaryCta, secondaryCta, ambientLabel
- menuIntro, occasionIntro, nearbyIntro, directionsIntro
- reviews, menuCategories, occasions, nearbySpots, routeGuides
- story, seo (各页面 SEO)

**验证规则**: 所有必填字段都有 `required()` 验证

---

### 5. ✅ 菜单价格字段已添加
**状态**: 已修复

**修复后**: `menuItemSchema` 包含 `basePriceUsd` 字段
- 标题: "Base price in USD before service fee"
- 验证: `required().positive().precision(2)`

---

### 6. ✅ 10% 服务费计算逻辑已实现
**状态**: 已修复

**文件**: `src/lib/currency.ts`

```typescript
export function getMenuPriceWithServiceFee(basePriceUsd: number) {
  return Number((basePriceUsd * (1 + foreignGuestServiceFeeRate)).toFixed(2));
}

export function formatMenuPriceForLocale(locale: Locale, basePriceUsd: number) {
  return formatCurrencyForLocale(locale, getMenuPriceWithServiceFee(basePriceUsd));
}
```

- 服务费常量: `foreignGuestServiceFeeRate = 0.1` (10%)
- 包含价格格式化和服务费用说明函数

---

### 7. ✅ Email 错误处理已改进
**状态**: 已修复

**修复后**:
- 添加了 `console.warn` 和 `console.error` 日志
- 返回 `boolean` 表示发送成功/失败
- try-catch 包裹完整发送逻辑

---

## 🔴 严重错误 (Critical)

### 8. ❌ 预订竞态条件 (Race Condition)
**文件**: `src/lib/reservations.ts`

**问题**: 可用性检查和创建预订之间存在时间差

```typescript
// T1: 检查可用性
const availability = await getAvailability(data.date, data.partySize, data.locale);
const selectedSlot = availability.slots.find((slot) => slot.time === data.timeSlot);

// T2: 创建预订（时间差内可能有其他预订）
if (supabase) {
  await supabase.from("reservations").insert({...});
}
```

**风险**:
- 多个用户同时预订同一时段可能导致超售
- 可用性检查和插入不是原子操作

**建议**:
```typescript
// 使用数据库事务 + 行级锁
await supabase.rpc('create_reservation_with_availability_check', {
  p_date: data.date,
  p_time_slot: data.timeSlot,
  p_party_size: data.partySize,
  p_capacity: 24,
  // ... 其他字段
});
```

---

## 🟠 高优先级错误 (High)

### 9. ❌ Availability 回退到 Mock 数据无警告
**文件**: `src/lib/availability.ts`

**问题**: 当 Supabase 连接失败时，静默回退到模拟数据

```typescript
const remainingCapacity = reservedSeatsBySlot
  ? Math.max(0, slotSeatCapacity - (reservedSeatsBySlot.get(time) ?? 0))
  : mockSlotCapacity(date, time, partySize);  // ❌ 无日志警告
```

**风险**:
- 管理员可能不知道数据库已断开
- 用户看到的可用性是伪随机数，与实际无关

**建议**:
- 添加严重错误日志
- 考虑在数据库不可用时返回错误而非模拟数据

---

### 10. ❌ Stripe Webhook 缺少幂等性处理
**文件**: `src/app/api/payments/stripe/webhook/route.ts`

**问题**:
1. Stripe 可能多次发送相同事件
2. 没有检查预订是否已被处理
3. 邮件可能重复发送

```typescript
if (event.type === "checkout.session.completed") {
  // ❌ 没有检查是否已经处理过这个 reservationId
  await markReservationPaid(reservationId, ...);
  await sendReservationConfirmationEmail(...);  // ❌ 可能重复发送
}
```

**建议**:
- 在 `markReservationPaid` 中添加状态检查
- 仅在状态发生变化时发送邮件

---

### 11. ❌ 数据库操作缺少错误处理
**文件**: `src/lib/reservations.ts`

**问题**: 多数数据库操作不检查错误

```typescript
if (supabase) {
  await supabase.from("reservations").insert({...});  // ❌ 忽略错误
}
```

```typescript
await supabase
  .from("reservations")
  .update({...})
  .eq("reservation_id", reservationId);  // ❌ 忽略错误
```

**风险**:
- 数据库失败时用户可能收到成功响应
- 无法追踪数据不一致问题

---

## 🟡 中等优先级错误 (Medium)

### 12. ❌ 预订创建缺少事务
**文件**: `src/lib/reservations.ts`

**问题**: Stripe Checkout Session 创建和数据库插入不是原子操作

```typescript
// T1: 创建数据库记录
const reservation = await createReservation(parsed);

// T2: 创建 Stripe Session（可能失败）
const checkout = await createDepositCheckoutSession(reservation);
```

**风险**:
- Stripe API 调用失败时数据库中留下孤儿记录
- 状态不一致

---

### 13. ❌ Reservations API 缺少速率限制
**文件**: `src/app/api/reservations/route.ts`

**问题**: 没有防止恶意用户大量创建预订的保护

**风险**:
- 资源耗尽攻击
- 垃圾预订数据
- 恶意超售测试

---

### 14. ❌ 电话号码验证过于宽松
**文件**: `src/lib/reservations.ts`

```typescript
phone: z.string().min(6),  // ❌ 仅检查最小长度
```

**问题**:
- 不验证格式
- 不检查与 countryCode 的匹配
- 可能收集无效的联系电话

---

## 🟢 低优先级问题 (Low)

### 15. ❌ 环境变量缺少类型安全
**问题**: 多处直接使用 `process.env` 没有类型检查

```typescript
return process.env.ADMIN_DASHBOARD_PASSWORD ?? "ohmeal-admin";  // ❌ 硬编码默认值
```

**建议**: 使用 Zod 验证所有环境变量

---

### 16. ❌ 魔法数字 (Magic Numbers)
**文件**: `src/lib/availability.ts`

```typescript
const slotSeatCapacity = 24;  // ❌ 未解释来源
```

**建议**: 移至 constants.ts 并添加注释

---

### 17. ❌ 管理后台缺少 CSRF 保护
**文件**: `src/app/api/admin/login/route.ts`

**问题**: 表单提交没有 CSRF token 验证

---

## 💡 代码优化建议

### 18. 数据库查询优化
**当前**:
```typescript
const { data, error } = await supabase
  .from("reservations")
  .select("time_slot, party_size")
  .eq("date", date)
  .in("reservation_status", ["pending", "confirmed"])
  .in("deposit_status", ["pending", "paid"]);
```

**建议**: 考虑添加复合索引

---

## 📋 修复优先级建议

### 立即修复 (本周内)
1. 🔴 #8 - 预订竞态条件
2. 🟠 #9 - Availability 回退日志
3. 🟠 #11 - 数据库错误处理

### 近期修复 (2周内)
4. 🟠 #10 - Webhook 幂等性
5. 🟡 #12 - 事务处理
6. 🟡 #13 - 速率限制

### 计划修复
7. 🟡 #14 - 电话验证
8. 🟢 #15-17 - 代码质量改进

---

## 🏗️ 架构优势

**已做得很好的方面**:

1. ✅ **认证安全**: 使用 timing-safe 比较 + HMAC 签名
2. ✅ **类型安全**: 全面使用 Zod 验证和 TypeScript
3. ✅ **Stripe Webhook 验证**: 正确实现签名验证
4. ✅ **货币处理**: 正确处理零小数货币 (JPY, KRW)
5. ✅ **多货币支持**: 5 种语言/货币完整支持
6. ✅ **错误边界**: API 路由有 try-catch

---

## 📊 总体评分

| 维度 | 评分 | 说明 |
|-----|------|------|
| 安全性 | ⭐⭐⭐⭐ | 主要认证流程安全，缺少 CSRF |
| 数据一致性 | ⭐⭐⭐ | 有竞态条件风险 |
| 错误处理 | ⭐⭐⭐ | 部分改进，仍有静默失败 |
| 类型安全 | ⭐⭐⭐⭐⭐ | 优秀的 Zod + TypeScript 覆盖 |
| 代码质量 | ⭐⭐⭐⭐ | 结构清晰，逻辑分层合理 |

**总体评分: 7.5/10**

系统整体架构良好，核心业务逻辑已完整实现。主要关注点是并发控制和错误处理的完整性。

---

*审查完成时间：2026-05-10*
