import type { ReservationRecord } from "@/lib/types";

type ReservationsTableProps = {
  reservations: ReservationRecord[];
};

export function ReservationsTable({ reservations }: ReservationsTableProps) {
  return (
    <div className="admin-panel">
      <form action="/api/admin/logout" method="post">
        <button type="submit" className="button-secondary">
          Log out
        </button>
      </form>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Date</th>
              <th>Time</th>
              <th>Guests</th>
              <th>Name</th>
              <th>Occasion</th>
              <th>Deposit</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {reservations.length ? (
              reservations.map((reservation) => (
                <tr key={reservation.reservationId}>
                  <td>{reservation.reservationId.slice(0, 8)}</td>
                  <td>{reservation.date}</td>
                  <td>{reservation.timeSlot}</td>
                  <td>{reservation.partySize}</td>
                  <td>
                    {reservation.name}
                    <div className="muted">{reservation.email}</div>
                  </td>
                  <td>{reservation.occasionType}</td>
                  <td>
                    {reservation.depositStatus}
                    <div className="muted">
                      {reservation.depositAmount} {reservation.depositCurrency}
                    </div>
                  </td>
                  <td>{reservation.reservationStatus}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8}>No reservations yet. Connect Supabase and Stripe to populate this dashboard.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
