import type { NearbySpot } from "@/lib/types";

type NearbyGridProps = {
  items: NearbySpot[];
};

export function NearbyGrid({ items }: NearbyGridProps) {
  return (
    <div className="feature-grid">
      {items.map((item) => (
        <article key={item.slug} className="feature-card">
          <span className="spot-time">{item.walkTime}</span>
          <h3>{item.name}</h3>
          <p>{item.description}</p>
          <p className="menu-note">{item.pairingTip}</p>
        </article>
      ))}
    </div>
  );
}
