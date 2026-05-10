import { SectionHeading } from "@/components/section-heading";
import { getSiteContent } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { type Locale } from "@/lib/constants";
import { getUiCopy } from "@/lib/ui-copy";

type StoryPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: StoryPageProps) {
  const { locale } = await params;
  const content = await getSiteContent(locale as Locale);
  return buildMetadata(locale as Locale, content, "story", "/story");
}

export default async function StoryPage({ params }: StoryPageProps) {
  const { locale } = await params;
  const content = await getSiteContent(locale as Locale);
  const copy = getUiCopy(locale as Locale);

  return (
    <section className="page-shell">
      <div className="shell stack-lg">
        <SectionHeading eyebrow={copy.storyEyebrow} title={content.story.intro} />
        <div className="feature-grid">
          {content.story.sections.map((section) => (
            <article key={section.title} className="story-panel">
              <h3>{section.title}</h3>
              <p>{section.description}</p>
            </article>
          ))}
        </div>
        <div className="feature-grid">
          {content.story.faqs.map((faq) => (
            <article key={faq.question} className="story-panel">
              <p className="eyebrow">FAQ</p>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
