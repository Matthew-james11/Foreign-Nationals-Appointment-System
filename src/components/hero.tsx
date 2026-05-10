import { heroMedia } from "@/data/site-content";
import { Link } from "@/i18n/navigation";
import type { FeatureCard, HeroContent } from "@/lib/types";

type HeroProps = {
  content: HeroContent;
  card: FeatureCard;
  cardEyebrow: string;
};

export function Hero({ content, card, cardEyebrow }: HeroProps) {
  return (
    <section className="hero">
      <div className="hero-media">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={heroMedia.posterUrl}
          src={heroMedia.videoUrl}
        />
        <div className="hero-overlay" />
      </div>
      <div className="shell hero-content">
        <div className="hero-copy">
          <p className="eyebrow">{content.eyebrow}</p>
          <h1>{content.headline}</h1>
          <p>{content.body}</p>
          <div className="hero-actions">
            <Link href={content.primaryCta.href} className="button-primary">
              {content.primaryCta.label}
            </Link>
            <Link href={content.secondaryCta.href} className="button-secondary">
              {content.secondaryCta.label}
            </Link>
          </div>
          <small>{content.ambientLabel}</small>
        </div>
        <div className="hero-card">
          <span>{cardEyebrow}</span>
          <strong>{card.title}</strong>
          <p>{card.description}</p>
        </div>
      </div>
    </section>
  );
}
