import { headers } from "next/headers";
import { NextResponse } from "next/server";

import { sendReservationConfirmationEmail } from "@/lib/email";
import { getReservationById, markReservationFailed, markReservationPaid } from "@/lib/reservations";
import { getStripeClient } from "@/lib/stripe";

export async function POST(request: Request) {
  const stripe = getStripeClient();
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!stripe || !webhookSecret) {
    return NextResponse.json({ received: true, skipped: true });
  }

  const body = await request.text();
  const headersList = await headers();
  const signature = headersList.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  try {
    const event = stripe.webhooks.constructEvent(body, signature, webhookSecret);

    if (event.type === "checkout.session.completed") {
      const session = event.data.object;
      const reservationId = session.metadata?.reservationId;
      if (reservationId) {
        await markReservationPaid(reservationId, session.payment_intent?.toString() ?? null);
        const reservation = await getReservationById(reservationId);
        if (reservation) {
          await sendReservationConfirmationEmail({
            ...reservation,
            depositStatus: "paid",
            reservationStatus: "confirmed",
            paymentIntentId: session.payment_intent?.toString() ?? null,
          });
        }
      }
    }

    if (event.type === "checkout.session.expired") {
      const session = event.data.object;
      const reservationId = session.metadata?.reservationId;
      if (reservationId) {
        await markReservationFailed(reservationId);
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Webhook processing failed" },
      { status: 400 }
    );
  }
}
