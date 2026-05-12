import { z } from "zod";

function optionalEnv(value: string | undefined) {
  return value && value.length > 0 ? value : undefined;
}

const serverEnvSchema = z.object({
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1).optional(),
  STRIPE_SECRET_KEY: z.string().min(1).optional(),
  STRIPE_WEBHOOK_SECRET: z.string().min(1).optional(),
  RESEND_API_KEY: z.string().min(1).optional(),
  RESEND_FROM_EMAIL: z.string().email().optional(),
  ADMIN_DASHBOARD_PASSWORD: z.string().min(8),
  ADMIN_SESSION_SECRET: z.string().min(32),
});

export const serverEnv = serverEnvSchema.parse({
  SUPABASE_SERVICE_ROLE_KEY: optionalEnv(process.env.SUPABASE_SERVICE_ROLE_KEY),
  STRIPE_SECRET_KEY: optionalEnv(process.env.STRIPE_SECRET_KEY),
  STRIPE_WEBHOOK_SECRET: optionalEnv(process.env.STRIPE_WEBHOOK_SECRET),
  RESEND_API_KEY: optionalEnv(process.env.RESEND_API_KEY),
  RESEND_FROM_EMAIL: optionalEnv(process.env.RESEND_FROM_EMAIL),
  ADMIN_DASHBOARD_PASSWORD: process.env.ADMIN_DASHBOARD_PASSWORD ?? "ohmeal-admin",
  ADMIN_SESSION_SECRET:
    process.env.ADMIN_SESSION_SECRET ?? "ohmeal-admin-development-secret-32",
});
