"use client";

import { useLocale } from "next-intl";

import { localeLabels, locales } from "@/lib/constants";
import { Link, usePathname } from "@/i18n/navigation";

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const localizedPathname =
    pathname.replace(/^\/(ko|en|ja|zh-cn|zh-tw)(?=\/|$)/, "") || "/";

  return (
    <div className="language-switcher" aria-label="Language switcher">
      {locales.map((item) => (
        <Link
          key={item}
          href={localizedPathname}
          locale={item}
          className={item === locale ? "is-active" : undefined}
        >
          {localeLabels[item]}
        </Link>
      ))}
    </div>
  );
}
