"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

import type { ApiResult } from "@/lib/backend-api";

export function AdminLoginForm() {
  const router = useRouter();
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setStatus("");

    const formData = new FormData(event.currentTarget);
    const password = String(formData.get("password") ?? "");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const result = (await response.json()) as ApiResult<{ token: string }>;
      if (!response.ok || result.code !== 1) {
        setStatus(result.msg || "Unable to log in.");
        return;
      }
      router.push("/admin/reservations");
    } catch {
      setStatus("Unable to reach the backend.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="admin-login" onSubmit={handleSubmit}>
      <label>
        <span>Dashboard password</span>
        <input type="password" name="password" required />
      </label>
      {status ? <p className="status-text">{status}</p> : null}
      <button type="submit" className="button-primary" disabled={loading}>
        Open dashboard
      </button>
    </form>
  );
}
