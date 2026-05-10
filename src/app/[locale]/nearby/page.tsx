import { NearbyGrid } from "@/components/nearby-grid";
import { SectionHeading } from "@/components/section-heading";
import { getSiteContent } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { type Locale } from "@/lib/constants";
import { getUiCopy } from "@/lib/ui-copy";

type NearbyPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: NearbyPageProps) {
  const { locale } = await params;
  const content = await getSiteContent(locale as Locale);
  return buildMetadata(locale as Locale, content, "nearby", "/nearby");
}

export default async function NearbyPage({ params }: NearbyPageProps) {
  const { locale } = await params;
  const content = await getSiteContent(locale as Locale);
  const copy = getUiCopy(locale as Locale);

  return (
    <section className="page-shell">
      <div className="shell stack-lg">
        <SectionHeading eyebrow={copy.nearbyEyebrow} title={content.nearbyIntro.title} description={content.nearbyIntro.description} />
        <NearbyGrid items={content.nearbySpots} />
      </div>
    </section>
  );
}
