import { RouteTimeline } from "@/components/route-timeline";
import { SectionHeading } from "@/components/section-heading";
import { getSiteContent } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { type Locale } from "@/lib/constants";
import { getUiCopy } from "@/lib/ui-copy";

type DirectionsPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: DirectionsPageProps) {
  const { locale } = await params;
  const content = await getSiteContent(locale as Locale);
  return buildMetadata(locale as Locale, content, "directions", "/directions");
}

export default async function DirectionsPage({ params }: DirectionsPageProps) {
  const { locale } = await params;
  const content = await getSiteContent(locale as Locale);
  const copy = getUiCopy(locale as Locale);

  return (
    <section className="page-shell">
      <div className="shell stack-lg">
        <SectionHeading eyebrow={copy.directionsEyebrow} title={content.directionsIntro.title} description={content.directionsIntro.description} />
        <RouteTimeline routes={content.routeGuides} locale={locale as Locale} />
      </div>
    </section>
  );
}
