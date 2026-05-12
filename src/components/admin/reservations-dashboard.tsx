"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import type { ApiResult } from "@/lib/backend-api";
import type { ReservationRecord } from "@/lib/types";
import { ReservationsTable } from "@/components/admin/reservations-table";

export function ReservationsDashboard() {
  const router = useRouter();
  const [reservations, setReservations] = useState<ReservationRecord[]>([]);
  const [status, setStatus] = useState("Loading reservations...");

  useEffect(() => {
    fetch("/api/admin/reservations")
      .then(async (response) => {
        const result = (await response.json()) as ApiResult<ReservationRecord[]>;
        if (response.status === 401) {
          router.replace("/admin");
          return;
        }
        if (!response.ok || result.code !== 1) {
          throw new Error(result.msg || "Unable to load reservations.");
        }
        setReservations(result.data ?? []);
        setStatus("");
      })
      .catch((error: Error) => {
        setStatus(error.message);
      });
  }, [router]);

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin");
  }

  return (
    <>
      {status ? <p className="status-text">{status}</p> : null}
      <ReservationsTable reservations={reservations} onLogout={handleLogout} />
    </>
  );
}
