import { ReservationsTable } from "@/components/admin/reservations-table";
import { requireAdminSession } from "@/lib/auth";
import { getReservations } from "@/lib/reservations";

export default async function AdminReservationsPage() {
  await requireAdminSession();
  const reservations = await getReservations();

  return (
    <section className="page-shell">
      <div className="shell">
        <div className="section-heading">
          <p className="eyebrow">Reservations dashboard</p>
          <h1>Upcoming tables and deposit status</h1>
          <p>Connect Supabase to store live reservations. This page remains protected by a cookie-based admin session.</p>
        </div>
        <ReservationsTable reservations={reservations} />
      </div>
    </section>
  );
}
