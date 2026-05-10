import { MenuGrid } from "@/components/menu-grid";
import { SectionHeading } from "@/components/section-heading";
import { getSiteContent } from "@/lib/content";
import { locales, type Locale } from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { getUiCopy } from "@/lib/ui-copy";

type MenuPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: MenuPageProps) {
  const { locale } = await params;
  const content = await getSiteContent(locale as Locale);
  return buildMetadata(locale as Locale, content, "menu", "/menu");
}

export default async function MenuPage({ params }: MenuPageProps) {
  const { locale } = await params;
  const content = await getSiteContent(locale as Locale);
  const copy = getUiCopy(locale as Locale);

  return (
    <section className="page-shell">
      <div className="shell">
        <SectionHeading eyebrow={copy.menuEyebrow} title={content.menuIntro.title} description={content.menuIntro.description} />
        <MenuGrid categories={content.menuCategories} locale={locale as Locale} />
      </div>
    </section>
  );
}
