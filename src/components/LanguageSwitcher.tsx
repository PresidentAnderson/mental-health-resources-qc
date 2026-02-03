"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const toggleLocale = () => {
    const nextLocale = locale === "fr" ? "en" : "fr";
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <button
      onClick={toggleLocale}
      aria-label={locale === "fr" ? "Switch to English" : "Passer au français"}
      className="rounded-md border border-calm-300 bg-white px-3 py-1.5 text-sm font-medium text-calm-800 transition hover:bg-calm-50 focus:outline-none focus:ring-2 focus:ring-calm-500 focus:ring-offset-2"
    >
      {locale === "fr" ? "EN" : "FR"}
    </button>
  );
}
