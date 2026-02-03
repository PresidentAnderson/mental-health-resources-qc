"use client";

import { useTranslations } from "next-intl";

export default function EmergencyBanner() {
  const t = useTranslations("emergency");

  return (
    <div
      role="alert"
      className="sticky top-0 z-50 bg-crisis px-4 py-2 text-center text-sm font-semibold text-white shadow-md"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-1">
        <span className="inline-flex items-center gap-1">
          <span aria-hidden="true">&#9888;</span>
          {t("label")}
        </span>
        <a
          href="tel:911"
          className="rounded bg-white/20 px-2 py-0.5 text-white no-underline transition hover:bg-white/30"
        >
          911
        </a>
        <a
          href="tel:1-866-277-3553"
          className="rounded bg-white/20 px-2 py-0.5 text-white no-underline transition hover:bg-white/30"
        >
          1-866-APPELLE
        </a>
        <a
          href="tel:988"
          className="rounded bg-white/20 px-2 py-0.5 text-white no-underline transition hover:bg-white/30"
        >
          988
        </a>
      </div>
    </div>
  );
}
