import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { type Locale } from "@/lib/constants";
import { getUiCopy } from "@/lib/ui-copy";

type SuccessPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ reservationId?: string }>;
};

export default async function ReservationSuccessPage({ params, searchParams }: SuccessPageProps) {
  const { locale } = await params;
  const { reservationId } = await searchParams;
  const t = await getTranslations();
  const copy = getUiCopy(locale as Locale);

  return (
    <section className="page-shell">
      <div className="shell">
        <div className="story-panel">
          <p className="eyebrow">{t("booking.success")}</p>
          <h1>{t("booking.success")}</h1>
          <p>
            {copy.reservationId}: <strong>{reservationId ?? copy.reservationPending}</strong>
          </p>
          <p>{copy.successInbox}</p>
          <Link href="/reservation" className="button-primary">
            {t("booking.back")}
          </Link>
        </div>
      </div>
    </section>
  );
}
