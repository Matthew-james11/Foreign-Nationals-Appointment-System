import { AdminLoginForm } from "@/components/admin/login-form";

export default function AdminLoginPage() {
  return (
    <section className="page-shell">
      <div className="shell">
        <div className="story-panel" style={{ maxWidth: 520 }}>
          <p className="eyebrow">Protected dashboard</p>
          <h1>Operator access</h1>
          <p>Use an environment-backed password to view reservation records.</p>
          <AdminLoginForm />
        </div>
      </div>
    </section>
  );
}
