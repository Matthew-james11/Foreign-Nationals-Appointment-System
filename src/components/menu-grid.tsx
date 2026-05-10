import Image from "next/image";

import { formatMenuPriceForLocale, getExchangeRateNote, getServiceFeeNote } from "@/lib/currency";
import type { Locale } from "@/lib/constants";
import type { MenuCategory } from "@/lib/types";
import { getUiCopy } from "@/lib/ui-copy";

type MenuGridProps = {
  categories: MenuCategory[];
  locale: Locale;
};

export function MenuGrid({ categories, locale }: MenuGridProps) {
  const copy = getUiCopy(locale);

  return (
    <div className="stack-lg">
      <p className="muted">{getExchangeRateNote(locale)}</p>
      <p className="muted">{getServiceFeeNote(locale)}</p>
      {categories.map((category) => (
        <section key={category.slug} className="menu-category">
          <div className="section-heading">
            <p className="eyebrow">{category.title}</p>
            <p>{category.description}</p>
          </div>
          <div className="menu-grid">
            {category.items.map((item) => (
              <article key={item.slug} className="menu-card">
                <div className="menu-image-wrap">
                  <Image src={item.image} alt={item.name} fill sizes="(max-width: 768px) 100vw, 33vw" />
                </div>
                <div className="menu-card-body">
                  <div className="menu-card-top">
                    <h3>{item.name}</h3>
                    <span>{formatMenuPriceForLocale(locale, item.basePriceUsd)}</span>
                  </div>
                  <p>{item.description}</p>
                  <p className="muted">
                    {copy.menuCategory}: {item.category}
                  </p>
                  <p className="menu-note">{item.signatureNote}</p>
                  <ul className="pill-list">
                    {item.bestFor.map((label) => (
                      <li key={label}>{label}</li>
                    ))}
                  </ul>
                  <p className="muted">
                    {copy.menuIngredients}: {item.ingredients.join(", ")}
                  </p>
                  <p className="muted">{item.allergenNote}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
