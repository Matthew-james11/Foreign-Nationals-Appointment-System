import type { Locale } from "@/lib/constants";
import { getSupabaseAdminClient } from "@/lib/supabase";
import type { AvailabilityResponse, AvailabilitySlot } from "@/lib/types";

const baseSlots = [
  "11:30",
  "12:30",
  "13:30",
  "15:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
];

const slotSeatCapacity = 24;

function mockSlotCapacity(date: string, time: string, partySize: number) {
  const dateValue = Number(date.replaceAll("-", ""));
  const timeValue = Number(time.replace(":", ""));
  const seed = (dateValue + timeValue + partySize * 13) % 9;
  return Math.max(0, 10 - seed);
}

async function getReservedSeatsBySlot(date: string) {
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return null;
  }

  const { data, error } = await supabase
    .from("reservations")
    .select("time_slot, party_size")
    .eq("date", date)
    .in("reservation_status", ["pending", "confirmed"])
    .in("deposit_status", ["pending", "paid"]);

  if (error) {
    console.error("Unable to load reservation capacity", error);
    return null;
  }

  return (data ?? []).reduce<Map<string, number>>((reservedSeats, row) => {
    const current = reservedSeats.get(row.time_slot) ?? 0;
    reservedSeats.set(row.time_slot, current + Number(row.party_size ?? 0));
    return reservedSeats;
  }, new Map());
}

export async function getAvailability(
  date: string,
  partySize: number,
  locale: Locale
): Promise<AvailabilityResponse> {
  const reservedSeatsBySlot = await getReservedSeatsBySlot(date);
  const slots: AvailabilitySlot[] = baseSlots
    .map((time) => {
      const remainingCapacity = reservedSeatsBySlot
        ? Math.max(0, slotSeatCapacity - (reservedSeatsBySlot.get(time) ?? 0))
        : mockSlotCapacity(date, time, partySize);

      return {
        time,
        remainingCapacity,
        note: time === "19:00" && partySize >= 6 ? "Best for group dinner pacing." : undefined,
      };
    })
    .filter((slot) => slot.remainingCapacity >= partySize);

  const weekday = new Date(date).getDay();

  return {
    date,
    locale,
    partySize,
    specialNote:
      weekday === 5 || weekday === 6
        ? "Popular evening slots may sell out early on weekends."
        : undefined,
    slots,
  };
}
