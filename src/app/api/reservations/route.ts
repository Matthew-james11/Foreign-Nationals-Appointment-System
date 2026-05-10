import { NextResponse } from "next/server";

import { createReservation, reservationSchema } from "@/lib/reservations";
import { createDepositCheckoutSession } from "@/lib/stripe";

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const parsed = reservationSchema.parse({
      ...payload,
      partySize: Number(payload.partySize),
    });

    const reservation = await createReservation(parsed);
    const checkout = await createDepositCheckoutSession(reservation);

    return NextResponse.json({
      reservationId: reservation.reservationId,
      checkoutUrl: checkout.checkoutUrl,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Unable to create reservation",
      },
      { status: 400 }
    );
  }
}
