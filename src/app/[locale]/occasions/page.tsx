import { OccasionGrid } from "@/components/occasion-grid";
import { SectionHeading } from "@/components/section-heading";
import { getSiteContent } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { type Locale } from "@/lib/constants";
import { getUiCopy } from "@/lib/ui-copy";

type OccasionsPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: OccasionsPageProps) {
  const { locale } = await params;
  const content = await getSiteContent(locale as Locale);
  return buildMetadata(locale as Locale, content, "occasions", "/occasions");
}

export default async function OccasionsPage({ params }: OccasionsPageProps) {
  const { locale } = await params;
  const content = await getSiteContent(locale as Locale);
  const copy = getUiCopy(locale as Locale);

  return (
    <section className="page-shell">
      <div className="shell stack-lg">
        <SectionHeading eyebrow={copy.occasionsEyebrow} title={content.occasionIntro.title} description={content.occasionIntro.description} />
        <OccasionGrid items={content.occasions} />
      </div>
    </section>
  );
}
