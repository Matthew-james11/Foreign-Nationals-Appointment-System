import { googleMapUrl, naverMapUrl, restaurantAddress } from "@/lib/constants";
import type { Locale } from "@/lib/constants";
import { getUiCopy } from "@/lib/ui-copy";

type SiteFooterProps = {
  locale: Locale;
};

export function SiteFooter({ locale }: SiteFooterProps) {
  const copy = getUiCopy(locale);

  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <p className="footer-brand">Oh!MeaL Hongdae</p>
          <p>{restaurantAddress}</p>
          <p>{copy.footerTagline}</p>
        </div>
        <div>
          <p className="footer-title">{copy.footerNavigation}</p>
          <a href={googleMapUrl} target="_blank" rel="noreferrer">
            Google Maps
          </a>
          <a href={naverMapUrl} target="_blank" rel="noreferrer">
            Naver Map
          </a>
        </div>
        <div>
          <p className="footer-title">{copy.footerStack}</p>
          <p>Next.js 15, next-intl, Sanity, Supabase, Stripe, Resend</p>
          <p>{copy.footerStackDescription}</p>
        </div>
      </div>
    </footer>
  );
}
