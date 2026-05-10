export function AdminLoginForm() {
  return (
    <form className="admin-login" action="/api/admin/login" method="post">
      <label>
        <span>Dashboard password</span>
        <input type="password" name="password" required />
      </label>
      <button type="submit" className="button-primary">
        Open dashboard
      </button>
    </form>
  );
}
