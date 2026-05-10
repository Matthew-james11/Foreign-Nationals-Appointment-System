"use client";

import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "@/components/language-switcher";

export function SiteHeader() {
  const t = useTranslations();

  const navItems = [
    { href: "/", label: t("nav.home") },
    { href: "/menu", label: t("nav.menu") },
    { href: "/reservation", label: t("nav.reservation") },
    { href: "/occasions", label: t("nav.occasions") },
    { href: "/nearby", label: t("nav.nearby") },
    { href: "/directions", label: t("nav.directions") },
    { href: "/story", label: t("nav.story") },
  ];

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="brand-mark">
          <span className="brand-kicker">{t("nav.brandKicker")}</span>
          <span className="brand-name">Oh!MeaL Hongdae</span>
        </Link>
        <nav className="site-nav">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <LanguageSwitcher />
      </div>
    </header>
  );
}
