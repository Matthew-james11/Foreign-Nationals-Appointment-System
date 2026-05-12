# 代码审查报告 - Oh!MeaL Hongdae 预订系统

**审查日期:** 2026-05-11  
**审查范围:** 完整代码库 (src/, supabase/, package.json, next.config.ts)

---

## 📊 整体评分

| 维度 | 评分 | 说明 |
|-----|------|------|
| **代码质量** | ⭐⭐⭐⭐ | 结构清晰，分层合理，TypeScript 使用规范 |
| **类型安全** | ⭐⭐⭐⭐ | Zod 验证完善，类型定义清晰 |
| **错误处理** | ⭐⭐⭐ | 部分地方静默失败，缺少日志记录 |
| **安全性** | ⭐⭐⭐⭐ | 认证逻辑完善，密码明文存储问题已修复 |
| **性能** | ⭐⭐⭐⭐ | 整体良好，部分数据处理可优化 |
| **可维护性** | ⭐⭐⭐⭐ | 代码组织良好，多语言架构清晰 |

**总体评分: 7.8/10**

---

## 🔴 关键问题 (Critical)

### 1. 预订超售风险 - 竞态条件

**文件:** `src/lib/availability.ts`, `src/lib/reservations.ts`

**问题描述:**
当前可用性检查和预订创建是两个独立操作，存在时间差：

```typescript
// 步骤 1: 检查可用性 (在 availability.ts)
const { data, error } = await supabase
  .from("reservations")
  .select("time_slot, party_size")
  .eq("date", date);

// 步骤 2: 创建预订 (在 reservations.ts - 可能是几秒后)
await supabase.from("reservations").insert({...});
```

**风险:** 多个用户同时预订同一时段可能导致超售。

**修复建议:**
```sql
-- 创建 PostgreSQL 函数进行原子检查和预订
CREATE OR REPLACE FUNCTION create_reservation_with_capacity_check(
  p_reservation_id UUID,
  p_locale TEXT,
  p_date DATE,
  p_time_slot TEXT,
  p_party_size INTEGER,
  p_name TEXT,
  p_email TEXT,
  p_country_code TEXT,
  p_phone TEXT,
  p_occasion_type TEXT,
  p_notes TEXT,
  p_deposit_amount NUMERIC,
  p_deposit_currency TEXT,
  p_max_capacity INTEGER DEFAULT 24
) RETURNS BOOLEAN AS $$
DECLARE
  v_total_booked INTEGER;
BEGIN
  -- 计算已预订人数
  SELECT COALESCE(SUM(party_size), 0) INTO v_total_booked
  FROM reservations
  WHERE date = p_date
    AND time_slot = p_time_slot
    AND deposit_status IN ('pending', 'paid')
    AND reservation_status IN ('pending', 'confirmed');

  -- 检查容量
  IF v_total_booked + p_party_size > p_max_capacity THEN
    RETURN FALSE;
  END IF;

  -- 创建预订
  INSERT INTO reservations (
    reservation_id, locale, date, time_slot, party_size, name, email,
    country_code, phone, occasion_type, notes, deposit_amount, deposit_currency,
    deposit_status, reservation_status, created_at
  ) VALUES (
    p_reservation_id, p_locale, p_date, p_time_slot, p_party_size, p_name, p_email,
    p_country_code, p_phone, p_occasion_type, p_notes, p_deposit_amount, p_deposit_currency,
    'pending', 'pending', NOW()
  );

  RETURN TRUE;
END;
$$ LANGUAGE plpgsql;
```

---

## 🟠 高优先级问题 (High)

### 2. 缺少环境变量验证

**文件:** 所有使用 `process.env` 的地方

**问题描述:** 项目直接使用 `process.env`，没有验证必要的环境变量是否存在。

**修复建议:**
```typescript
// src/lib/env.ts
import { z } from 'zod';

const envSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),
  NEXT_PUBLIC_SANITY_PROJECT_ID: z.string().min(1),
  NEXT_PUBLIC_SANITY_DATASET: z.string().min(1),
  STRIPE_SECRET_KEY: z.string().min(1),
  STRIPE_WEBHOOK_SECRET: z.string().min(1),
  RESEND_API_KEY: z.string().optional(),
  RESEND_FROM_EMAIL: z.string().email().optional(),
  ADMIN_DASHBOARD_PASSWORD: z.string().min(8),
  ADMIN_SESSION_SECRET: z.string().min(32),
});

export const env = envSchema.parse(process.env);
```

### 3. Sanity 查询失败时静默回退

**文件:** `src/lib/sanity/client.ts`, `src/lib/content.ts`

**问题描述:**
```typescript
export async function sanityFetch<T>({ query, params }: SanityFetchOptions): Promise<T | null> {
  if (!sanityClient) {
    return null;  // 静默失败，没有错误日志
  }
  return sanityClient.fetch<T>(query, params ?? {});
}
```

**修复建议:**
```typescript
export async function sanityFetch<T>({ query, params }: SanityFetchOptions): Promise<T | null> {
  if (!sanityClient) {
    console.warn('[Sanity] Client not initialized, falling back to static content');
    return null;
  }
  try {
    return await sanityClient.fetch<T>(query, params ?? {});
  } catch (error) {
    console.error('[Sanity] Query failed:', error);
    return null;
  }
}
```

### 4. 数据库操作缺少错误处理

**文件:** `src/lib/reservations.ts`

**问题描述:**
```typescript
if (supabase) {
  await supabase.from("reservations").insert({...});
  // ❌ 没有检查错误！
}
```

**修复建议:**
```typescript
if (supabase) {
  const { error } = await supabase.from("reservations").insert({...});
  if (error) {
    console.error('[Database] Failed to create reservation:', error);
    throw new Error('Failed to create reservation');
  }
}
```

---

## 🟡 中等优先级问题 (Medium)

### 5. site-content.ts 数据处理效率

**文件:** `src/data/site-content.ts`

**问题描述:** `inheritLocale` 函数多次使用 `.find()` 和 `.flatMap()`，效率较低。

**当前代码:**
```typescript
function inheritLocale(locale: Exclude<Locale, "en">): LocaleSiteContent {
  const base = siteContent.en;
  const current = siteContent[locale];
  return {
    ...current,
    menuCategories: base.menuCategories.map((category) => ({
      ...category,
      title: current.menuCategories.find((item) => item.slug === category.slug)?.title ?? category.title,
      // ... 更多 find 操作
      items: category.items.map((item) => {
        const localizedItem = current.menuCategories
          .flatMap((menuCategory) => menuCategory.items)  // 每次都 flatMap
          .find((candidate) => candidate.slug === item.slug);
        return localizedItem ? { ...item, ...localizedItem } : item;
      }),
    })),
    // ...
  };
}
```

**优化建议:**
```typescript
function inheritLocale(locale: Exclude<Locale, "en">): LocaleSiteContent {
  const base = siteContent.en;
  const current = siteContent[locale];

  // 预先构建查找映射
  const categoryMap = new Map(
    current.menuCategories.map((c) => [c.slug, c])
  );
  const itemMap = new Map(
    current.menuCategories
      .flatMap((c) => c.items)
      .map((item) => [item.slug, item])
  );

  return {
    ...current,
    menuCategories: base.menuCategories.map((category) => {
      const localized = categoryMap.get(category.slug);
      return {
        ...category,
        title: localized?.title ?? category.title,
        description: localized?.description ?? category.description,
        items: category.items.map((item) => ({
          ...item,
          ...itemMap.get(item.slug),
        })),
      };
    }),
    // ...
  };
}
```

### 6. 重复的本地化代码

**文件:** `src/data/site-content.ts`

**问题描述:** ko、ja、zh-cn、zh-tw 的本地化代码结构非常相似，存在大量重复。

**建议:** 提取通用的翻译应用函数。

### 7. 缺少预订取消/退款逻辑

**文件:** 整个系统

**问题描述:** 系统支持创建预订和支付，但缺少完整的取消和退款流程。

**建议:**
- 添加取消预订的 API 端点
- 集成 Stripe 退款
- 添加管理员取消界面

---

## 🟢 低优先级问题 (Low)

### 8. TypeScript 严格模式

**文件:** `tsconfig.json`

**建议:** 启用更严格的 TypeScript 选项：
```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitReturns": true
  }
}
```

### 9. 魔法数字

**文件:** `src/lib/availability.ts`

```typescript
const slotSeatCapacity = 24;  // 应该移到 constants.ts 并添加注释
```

### 10. 缺少单元测试

**建议:** 为核心业务逻辑添加单元测试：
- 价格计算 (currency.ts)
- 可用性检查 (availability.ts)
- 预订创建 (reservations.ts)
- 认证逻辑 (auth.ts)

---

## 💡 架构改进建议

### 11. 考虑使用 React Server Components

当前项目使用 Next.js 15，可以充分利用 RSC 减少客户端 JavaScript。

### 12. 添加缓存层

对于不常变化的数据（如菜单内容），可以添加适当的缓存：
```typescript
// src/lib/content.ts
import { cache } from 'react';
import { unstable_cache } from 'next/cache';

const getCachedSiteContent = unstable_cache(
  async (locale: Locale) => {
    const sanityData = await sanityFetch<LocaleSiteContent>({
      query: siteQuery,
      params: { locale },
    });
    return sanityData ?? siteContent[locale] ?? siteContent.en;
  },
  ['site-content'],
  { revalidate: 3600 }  // 1小时缓存
);
```

### 13. 添加速率限制

**文件:** API 端点

**建议:** 为预订创建和可用性检查添加速率限制，防止滥用。

### 14. 添加请求 ID 和结构化日志

**建议:** 使用 Pino 或 Winston 进行结构化日志记录，便于调试。

---

## ✅ 做得好的地方

### 1. 类型安全
- 全面使用 TypeScript
- Zod schema 验证完善
- 清晰的类型定义

### 2. 认证安全
- 使用 HMAC-SHA256 签名的 session token
- timing-safe 比较防止时序攻击
- 密码不再明文存储在 cookie 中

### 3. 多语言架构
- next-intl 集成良好
- 5 种语言完整支持
- 内容回退机制完善

### 4. 支付集成
- Stripe checkout 流程清晰
- Webhook 验证正确
- 多货币支持完善

### 5. 代码组织
- 清晰的分层 (lib/, components/, app/)
- 关注点分离良好
- 命名规范一致

---

## 📋 修复优先级清单

**立即修复 (本周内):**
1. 🔴 预订竞态条件 - 添加数据库级别的原子操作
2. 🟠 环境变量验证
3. 🟠 数据库操作错误处理

**近期修复 (2周内):**
4. 🟡 site-content 数据处理优化
5. 🟡 添加预订取消/退款逻辑
6. 🟢 TypeScript 严格模式

**计划中 (下个月):**
7. 🟢 单元测试覆盖
8. 💡 缓存层实现
9. 💡 速率限制

---

## 🎯 总结

这是一个架构良好、代码质量较高的项目。核心业务逻辑清晰，多语言和支付集成做得很完善。主要需要关注的是并发控制、错误处理和操作原子性方面的问题。

**建议优先处理:**
1. 预订超售风险 - 这是业务核心问题
2. 环境变量验证 - 提升部署可靠性
3. 错误处理完善 - 便于问题排查

整体来看，这是一个很有潜力的项目，代码基础扎实，只需要在边缘情况和运维方面做一些加强即可投入生产使用。
