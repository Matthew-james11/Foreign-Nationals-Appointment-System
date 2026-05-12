import { Resend } from "resend";

import { restaurantAddress } from "@/lib/constants";
import { serverEnv } from "@/lib/server-env";
import { formatReservationDate, formatTimeRange } from "@/lib/utils";
import type { ReservationRecord } from "@/lib/types";

function getEmailClient() {
  if (!serverEnv.RESEND_API_KEY) {
    return null;
  }
  return new Resend(serverEnv.RESEND_API_KEY);
}

export async function sendReservationConfirmationEmail(reservation: ReservationRecord) {
  const resend = getEmailClient();
  if (!resend || !serverEnv.RESEND_FROM_EMAIL) {
    console.warn("Reservation confirmation email skipped: Resend is not configured.");
    return false;
  }

  const dateText = formatReservationDate(reservation.date, reservation.locale);
  const timeText = formatTimeRange(reservation.timeSlot);

  try {
    const result = await resend.emails.send({
      from: serverEnv.RESEND_FROM_EMAIL,
      to: reservation.email,
      subject: `Oh!MeaL Hongdae reservation confirmed - ${dateText}`,
      html: `
        <div style="font-family: Georgia, serif; color: #2d241c; line-height: 1.6;">
          <h1 style="margin-bottom: 8px;">Oh!MeaL Hongdae</h1>
          <p>Your reservation is confirmed.</p>
          <p><strong>Reservation ID:</strong> ${reservation.reservationId}</p>
          <p><strong>Date:</strong> ${dateText}</p>
          <p><strong>Time:</strong> ${timeText}</p>
          <p><strong>Guests:</strong> ${reservation.partySize}</p>
          <p><strong>Address:</strong> ${restaurantAddress}</p>
          <p>Please reply to this email for cancellation or change requests.</p>
          <p>Your deposit will be applied according to house policy.</p>
        </div>
      `,
    });

    if (result.error) {
      console.error("Reservation confirmation email failed", result.error);
      return false;
    }

    return true;
  } catch (error) {
    console.error("Reservation confirmation email failed", error);
    return false;
  }
}
