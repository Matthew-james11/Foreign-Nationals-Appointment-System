import type { OccasionBlock } from "@/lib/types";

type OccasionGridProps = {
  items: OccasionBlock[];
};

export function OccasionGrid({ items }: OccasionGridProps) {
  return (
    <div className="feature-grid occasion-grid">
      {items.map((item) => (
        <article key={item.slug} className="feature-card accent-card">
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <ul className="bullet-list">
            {item.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
