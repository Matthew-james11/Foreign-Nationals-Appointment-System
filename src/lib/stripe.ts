import Stripe from "stripe";

import { toSmallestCurrencyUnit } from "@/lib/currency";
import { siteUrl } from "@/lib/constants";
import { serverEnv } from "@/lib/server-env";
import type { ReservationRecord } from "@/lib/types";

export function getStripeClient() {
  if (!serverEnv.STRIPE_SECRET_KEY) {
    return null;
  }

  return new Stripe(serverEnv.STRIPE_SECRET_KEY, {
    apiVersion: "2025-02-24.acacia",
  });
}

export async function createDepositCheckoutSession(
  reservation: ReservationRecord
): Promise<{ checkoutUrl: string; sessionId?: string }> {
  const stripe = getStripeClient();
  if (!stripe) {
    return {
      checkoutUrl: `${siteUrl}/${reservation.locale}/reservation/success?reservationId=${reservation.reservationId}&demo=1`,
    };
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    success_url: `${siteUrl}/${reservation.locale}/reservation/success?reservationId=${reservation.reservationId}`,
    cancel_url: `${siteUrl}/${reservation.locale}/reservation?cancelled=1`,
    customer_email: reservation.email,
    metadata: {
      reservationId: reservation.reservationId,
      locale: reservation.locale,
      date: reservation.date,
      timeSlot: reservation.timeSlot,
    },
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: reservation.depositCurrency.toLowerCase(),
          unit_amount: toSmallestCurrencyUnit(reservation.locale, reservation.depositAmount),
          product_data: {
            name: "Oh!MeaL Hongdae reservation deposit",
            description: `${reservation.date} ${reservation.timeSlot} / ${reservation.partySize} guests / ${reservation.depositCurrency}`,
          },
        },
      },
    ],
  });

  return {
    checkoutUrl: session.url ?? `${siteUrl}/${reservation.locale}/reservation`,
    sessionId: session.id,
  };
}
