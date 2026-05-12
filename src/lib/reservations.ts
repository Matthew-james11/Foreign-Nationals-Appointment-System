import { randomUUID } from "node:crypto";

import { z } from "zod";

import { getAvailability } from "@/lib/availability";
import { depositAmount } from "@/lib/constants";
import { convertUsdToLocaleAmount, getCurrencyConfig } from "@/lib/currency";
import { getSupabaseAdminClient } from "@/lib/supabase";
import type { ReservationPayload, ReservationRecord } from "@/lib/types";

export const reservationSchema = z.object({
  locale: z.enum(["ko", "en", "ja", "zh-cn", "zh-tw"]),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  timeSlot: z.string().regex(/^\d{2}:\d{2}$/),
  partySize: z.number().min(1).max(12),
  name: z.string().min(2),
  email: z.string().email(),
  countryCode: z.string().regex(/^\+[1-9]\d{0,3}$/),
  phone: z.string().regex(/^[0-9\-\s()]{6,40}$/),
  occasionType: z.string().min(2),
  notes: z.string().max(500).optional(),
});

export async function createReservation(payload: ReservationPayload): Promise<ReservationRecord> {
  const data = reservationSchema.parse(payload);
  const availability = await getAvailability(data.date, data.partySize, data.locale);
  const selectedSlot = availability.slots.find((slot) => slot.time === data.timeSlot);

  if (!selectedSlot || selectedSlot.remainingCapacity < data.partySize) {
    throw new Error("Selected time slot is no longer available.");
  }

  const reservation: ReservationRecord = {
    ...data,
    reservationId: randomUUID(),
    depositAmount: convertUsdToLocaleAmount(data.locale, depositAmount),
    depositCurrency: getCurrencyConfig(data.locale).currency,
    depositStatus: "pending",
    reservationStatus: "pending",
    paymentIntentId: null,
    createdAt: new Date().toISOString(),
  };

  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    throw new Error("Supabase is not configured for legacy reservation writes.");
  }

  const { error } = await supabase.from("reservations").insert({
    reservation_id: reservation.reservationId,
    locale: reservation.locale,
    date: reservation.date,
    time_slot: reservation.timeSlot,
    party_size: reservation.partySize,
    name: reservation.name,
    email: reservation.email,
    country_code: reservation.countryCode,
    phone: reservation.phone,
    occasion_type: reservation.occasionType,
    notes: reservation.notes ?? null,
    deposit_amount: reservation.depositAmount,
    deposit_currency: reservation.depositCurrency,
    deposit_status: reservation.depositStatus,
    reservation_status: reservation.reservationStatus,
    payment_intent_id: reservation.paymentIntentId,
    created_at: reservation.createdAt,
  });

  if (error) {
    console.error("Unable to create reservation", error);
    throw new Error("Unable to create reservation.");
  }

  return reservation;
}

export async function markReservationPaid(
  reservationId: string,
  paymentIntentId: string | null
) {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return;
  }

  const { error } = await supabase
    .from("reservations")
    .update({
      deposit_status: "paid",
      reservation_status: "confirmed",
      payment_intent_id: paymentIntentId,
    })
    .eq("reservation_id", reservationId)
    .eq("deposit_status", "pending")
    .eq("reservation_status", "pending");

  if (error) {
    console.error("Unable to mark reservation as paid", error);
    throw new Error("Unable to update reservation payment status.");
  }
}

export async function markReservationFailed(reservationId: string) {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return;
  }

  const { error } = await supabase
    .from("reservations")
    .update({
      deposit_status: "failed",
      reservation_status: "draft",
    })
    .eq("reservation_id", reservationId)
    .eq("deposit_status", "pending")
    .eq("reservation_status", "pending");

  if (error) {
    console.error("Unable to mark reservation as failed", error);
    throw new Error("Unable to update reservation payment status.");
  }
}

export async function getReservations(): Promise<ReservationRecord[]> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return [];
  }

  const { data, error } = await supabase
    .from("reservations")
    .select("*")
    .order("date", { ascending: true })
    .order("time_slot", { ascending: true });

  if (error) {
    console.error("Unable to load reservations", error);
    throw new Error("Unable to load reservations.");
  }

  return (data ?? []).map((row) => ({
    reservationId: row.reservation_id,
    locale: row.locale,
    date: row.date,
    timeSlot: row.time_slot,
    partySize: row.party_size,
    name: row.name,
    email: row.email,
    countryCode: row.country_code,
    phone: row.phone,
    occasionType: row.occasion_type,
    notes: row.notes ?? undefined,
    depositAmount: row.deposit_amount,
    depositCurrency: row.deposit_currency ?? "USD",
    depositStatus: row.deposit_status,
    reservationStatus: row.reservation_status,
    paymentIntentId: row.payment_intent_id,
    createdAt: row.created_at,
  }));
}

export async function getReservationById(reservationId: string): Promise<ReservationRecord | null> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return null;
  }

  const { data, error } = await supabase
    .from("reservations")
    .select("*")
    .eq("reservation_id", reservationId)
    .maybeSingle();

  if (error) {
    console.error("Unable to load reservation", error);
    throw new Error("Unable to load reservation.");
  }

  if (!data) {
    return null;
  }

  return {
    reservationId: data.reservation_id,
    locale: data.locale,
    date: data.date,
    timeSlot: data.time_slot,
    partySize: data.party_size,
    name: data.name,
    email: data.email,
    countryCode: data.country_code,
    phone: data.phone,
    occasionType: data.occasion_type,
    notes: data.notes ?? undefined,
    depositAmount: data.deposit_amount,
    depositCurrency: data.deposit_currency ?? "USD",
    depositStatus: data.deposit_status,
    reservationStatus: data.reservation_status,
    paymentIntentId: data.payment_intent_id,
    createdAt: data.created_at,
  };
}
