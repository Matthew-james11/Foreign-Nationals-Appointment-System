import { getTranslations } from "next-intl/server";

import { ReservationForm } from "@/components/reservation-form";
import { SectionHeading } from "@/components/section-heading";
import { getSiteContent } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { type Locale } from "@/lib/constants";
import { getUiCopy } from "@/lib/ui-copy";

type ReservationPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: ReservationPageProps) {
  const { locale } = await params;
  const content = await getSiteContent(locale as Locale);
  return buildMetadata(locale as Locale, content, "reservation", "/reservation");
}

export default async function ReservationPage({ params }: ReservationPageProps) {
  const { locale } = await params;
  const content = await getSiteContent(locale as Locale);
  const t = await getTranslations();
  const copy = getUiCopy(locale as Locale);

  return (
    <section className="page-shell">
      <div className="shell">
        <SectionHeading
          eyebrow={copy.reservationEyebrow}
          title={t("booking.title")}
          description={content.settings.reservationPolicy}
        />
        <ReservationForm policy={content.settings.reservationPolicy} />
      </div>
    </section>
  );
}
