import { googleMapUrl, naverMapUrl } from "@/lib/constants";
import type { Locale } from "@/lib/constants";
import type { RouteGuide } from "@/lib/types";
import { getUiCopy } from "@/lib/ui-copy";

type RouteTimelineProps = {
  routes: RouteGuide[];
  locale: Locale;
};

export function RouteTimeline({ routes, locale }: RouteTimelineProps) {
  const copy = getUiCopy(locale);

  return (
    <div className="route-stack">
      {routes.map((route) => (
        <article key={route.exit} className="route-card">
          <div className="route-header">
            <div>
              <p className="eyebrow">{route.exit}</p>
              <h3>{route.duration}</h3>
            </div>
            <div className="route-actions">
              <a href={route.mapUrl} target="_blank" rel="noreferrer">
                {copy.googleRoute}
              </a>
              <a href={naverMapUrl || googleMapUrl} target="_blank" rel="noreferrer">
                {copy.naverMap}
              </a>
            </div>
          </div>
          <p>{route.summary}</p>
          <ol className="route-steps">
            {route.steps.map((step, index) => (
              <li key={step.title}>
                <span>{index + 1}</span>
                <div>
                  <strong>{step.title}</strong>
                  <p>{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </article>
      ))}
    </div>
  );
}
