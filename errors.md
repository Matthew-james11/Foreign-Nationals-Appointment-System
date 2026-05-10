# 外国人预约系统 - 错误审查报告

审查日期：2026-05-08
审查范围：完整代码库

---

## 🔴 严重错误 (Critical)

### 1. Sanity Schema 严重不完整
**文件**: `src/lib/sanity/schemas/site-settings.ts`**

`siteSettingsSchema` 定义严重缺失关键字段，与 `content.ts` 中的 GROQ 查询和 `types.ts` 中的类型定义不匹配：

- ❌ 缺少 `hero.primaryCta` 字段 (对象，含 href 和 label)
- ❌ 缺少 `hero.secondaryCta` 字段 (对象，含 href 和 label)
- ❌ 缺少 `hero.ambientLabel` 字段
- ❌ 缺少 `menuIntro` 字段 (对象，含 title 和 description)
- ❌ 缺少 `occasionIntro` 字段
- ❌ 缺少 `nearbyIntro` 字段
- ❌ 缺少 `directionsIntro` 字段
- ❌ 缺少 `reviews` 字段 (数组引用)
- ❌ 缺少 `menuCategories` 字段 (数组引用)
- ❌ 缺少 `occasions` 字段 (数组引用)
- ❌ 缺少 `nearbySpots` 字段 (数组引用)
- ❌ 缺少 `routeGuides` 字段 (数组引用)
- ❌ 缺少 `story` 字段 (对象，含 intro, sections, faqs)
- ❌ 缺少 `seo` 字段 (对象，含各页面的SEO)

**影响**: Sanity CMS 无法正确存储和管理这些内容，从 CMS 获取数据时会返回 `null`，导致网站回退到本地静态数据。

---

### 2. Menu Item Schema 缺少价格字段
**文件**: `src/lib/sanity/schemas/menu-category.ts`**

`menuItemSchema` 中缺少 `basePriceUsd` 字段，但 `types.ts` 中 `MenuItem` 类型定义了该字段。

**影响**: 菜品价格无法通过 CMS 管理。

---

### 3. Stripe API Version 未设置
**文件**: `src/lib/stripe.ts`**

```typescript
return new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: undefined,  // ❌ 不应为 undefined
});
```

**影响**: 可能导致 Stripe API 调用失败或使用过期的 API 版本。

**建议**: 设置为明确的版本号如 `"2024-06-20"`。

---

## 🟠 高优先级错误 (High)

### 4. Admin 密码明文存储在 Cookie 中
**文件**: `src/app/api/admin/login/route.ts`**

```typescript
response.cookies.set("ohmeal-admin", password, {  // ❌ 明文存储密码
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: 60 * 60 * 8,
});
```

**安全风险**: 
- 密码以明文形式存储在用户浏览器的 Cookie 中
- 虽然设置了 `httpOnly`，但如果数据库或环境变量泄露仍有风险

**建议**: 
1. 使用加密的 session token 替代明文密码
2. 增加登录失败次数限制
3. 考虑使用 CSRF token

---

### 5. 业务需求未实现
**参考文件**: `新建 文本文档.txt`

根据需求文档，以下功能未实现：

- ❌ **10% 服务费计算逻辑**："每个菜单的价格都是一样的，然后国外人多收10%的服务费"
- ❌ **服务费作为利润的计算逻辑**："这个10%作为我们提供的利润"
- ❌ **菜单价格显示逻辑**：没有实现根据不同国家货币显示对应价格的逻辑

**影响**: 核心业务逻辑缺失，无法完成价格差异化计费。

---

### 6. Reservation Schema 默认值不匹配
**文件**: `supabase/schema.sql` vs `src/lib/reservations.ts`

数据库 schema 中 `deposit_amount` 默认值硬编码为 `15`（美元），但实际系统支持多货币：

```sql
deposit_amount numeric(10,2) not null default 15,  -- ❌ 硬编码 USD
deposit_currency text not null default 'USD',
```

**问题**: 
- 非 USD 货币的预订会显示错误的默认金额
- 15 USD ≠ 15 CNY ≠ 15 JPY ≠ 15000 KRW

---

## 🟡 中等优先级错误 (Medium)

### 7. Middleware 路由匹配规则冲突
**文件**: `middleware.ts`**

```typescript
matcher: [
  "/", 
  "/(ko|en|ja|zh-cn|zh-tw)/:path*", 
  "/((?!api|_next|.*\\..*).*)"  // ❌ 与上一条规则冲突
],
```

**问题**: 
- 第三条正则会匹配所有非 API/\_next/带扩展名的路径，包括本地化路径
- 规则重叠可能导致意外的中间件执行

---

### 8. Availability 仅使用 Mock 数据
**文件**: `src/lib/availability.ts`

当前可用性检查完全是模拟数据，没有连接到实际的预订数据库：

```typescript
function mockSlotCapacity(date: string, time: string, partySize: number) {
  const dateValue = Number(date.replaceAll("-", ""));
  const timeValue = Number(time.replace(":", ""));
  const seed = (dateValue + timeValue + partySize * 13) % 9;
  return Math.max(0, 10 - seed);  // ❌ 伪随机数模拟
}
```

**影响**: 
- 不检查实际已预订数量
- 可能出现超售情况
- 模拟的可用座位数与实际数据库中的预订无关

---

### 9. Email 发送无错误处理
**文件**: `src/lib/email.ts`

```typescript
export async function sendReservationConfirmationEmail(reservation: ReservationRecord) {
  const resend = getEmailClient();
  if (!resend || !process.env.RESEND_FROM_EMAIL) {
    return;  // ❌ 静默失败，无日志
  }
  // ... 发送邮件
}
```

**问题**: 
- 邮件发送失败时没有错误日志
- 用户可能收不到确认邮件但系统认为发送成功

---

## 🟢 低优先级问题 (Low)

### 10. 代码风格不一致
- `src/i18n/routing.ts`: 缺少空格
- `src/i18n/request.ts`: 缺少空格
- `src/i18n/navigation.ts`: 缺少空格

---

### 11. Sanity Schema 缺少验证规则
多数 schema 缺少必要的 validation 规则：
- `locale` 字段应限制为支持的语言列表
- 必填字段缺少 `required()` 验证
- 数字字段缺少范围验证

---

### 12. 类型安全问题
**文件**: `src/components/reservation-form.tsx`

```typescript
const initialValues = {
  occasionType: "Hosted dinner",  // ❌ 硬编码英文，与多语言不匹配
};
```

**问题**: 默认值为英文，但用户选择其他语言时可能不匹配翻译。

---

## 📋 建议修复优先级

1. **立即修复**: 1, 2, 3, 5 (Sanity schema完整性, Stripe配置, 核心业务逻辑)
2. **本周修复**: 4, 6, 8 (安全问题, 数据库一致性, 可用性检查)
3. **计划修复**: 7, 9, 10, 11, 12

---

## 📊 错误统计

| 严重级别 | 数量 |
|---------|------|
| 🔴 严重 | 3 |
| 🟠 高 | 3 |
| 🟡 中 | 3 |
| 🟢 低 | 3 |
| **总计** | **12** |

---

*审查完成时间：2026-05-08*
