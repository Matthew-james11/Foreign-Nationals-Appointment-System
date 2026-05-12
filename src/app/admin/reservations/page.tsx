import { ReservationsDashboard } from "@/components/admin/reservations-dashboard";

export default async function AdminReservationsPage() {
  return (
    <section className="page-shell">
      <div className="shell">
        <div className="section-heading">
          <p className="eyebrow">Reservations dashboard</p>
          <h1>Upcoming tables and deposit status</h1>
          <p>Use the Spring Boot backend to review live reservations and deposit status.</p>
        </div>
        <ReservationsDashboard />
      </div>
    </section>
  );
}
