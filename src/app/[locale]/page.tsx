import { Link } from "@/i18n/navigation";
import { OccasionGrid } from "@/components/occasion-grid";
import { Hero } from "@/components/hero";
import { NearbyGrid } from "@/components/nearby-grid";
import { ReviewStrip } from "@/components/review-strip";
import { SectionHeading } from "@/components/section-heading";
import { getSiteContent } from "@/lib/content";
import { formatCurrencyForLocale } from "@/lib/currency";
import { buildMetadata } from "@/lib/metadata";
import { locales, siteUrl, type Locale } from "@/lib/constants";
import { getUiCopy } from "@/lib/ui-copy";

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: HomePageProps) {
  const { locale } = await params;
  const content = await getSiteContent(locale as Locale);
  return buildMetadata(locale as Locale, content, "home", "");
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  const content = await getSiteContent(locale as Locale);
  const copy = getUiCopy(locale as Locale);
  const heroCard = content.highlights[0] ?? {
    title: content.settings.siteName,
    description: content.settings.ogDescription,
  };

  return (
    <>
      <Hero content={content.hero} card={heroCard} cardEyebrow={copy.heroCardEyebrow} />
      <section className="page-shell">
        <div className="shell stack-lg">
          <div className="feature-grid">
            {content.highlights.map((item) => (
              <article key={item.title} className="feature-card">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

          <section>
            <SectionHeading title={content.menuIntro.title} description={content.menuIntro.description} />
            <div className="menu-grid">
              {content.menuCategories.slice(0, 2).flatMap((category) => category.items.slice(0, 2)).map((item) => (
                <article key={item.slug} className="feature-card">
                  <p className="eyebrow">{item.category}</p>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <p className="menu-note">{formatCurrencyForLocale(locale as Locale, item.basePriceUsd)}</p>
                  <p className="menu-note">{item.signatureNote}</p>
                </article>
              ))}
            </div>
            <div style={{ marginTop: 24 }}>
              <Link href="/menu" className="button-primary">
                {copy.exploreMenu}
              </Link>
            </div>
          </section>

          <section>
            <SectionHeading title={content.occasionIntro.title} description={content.occasionIntro.description} />
            <OccasionGrid items={content.occasions} />
          </section>

          <section>
            <SectionHeading title={content.nearbyIntro.title} description={content.nearbyIntro.description} />
            <NearbyGrid items={content.nearbySpots} />
          </section>

          <section>
            <SectionHeading title={content.directionsIntro.title} description={content.directionsIntro.description} />
            <div className="feature-grid">
              {content.routeGuides.map((guide) => (
                <article key={guide.exit} className="feature-card accent-card">
                  <p className="eyebrow">{guide.exit}</p>
                  <h3>{guide.duration}</h3>
                  <p>{guide.summary}</p>
                </article>
              ))}
            </div>
          </section>

          <section>
            <SectionHeading eyebrow={copy.reviewsEyebrow} title={copy.reviewsTitle} />
            <ReviewStrip reviews={content.reviews} />
          </section>
        </div>
      </section>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Restaurant",
            name: content.settings.siteName,
            url: `${siteUrl}/${locale}`,
            servesCuisine: ["Korean fusion", "Comfort food", "Steak", "Pasta"],
            areaServed: "Seoul",
            availableLanguage: locales,
          }),
        }}
      />
    </>
  );
}
