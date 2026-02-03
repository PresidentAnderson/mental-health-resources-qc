"use client";

import { useTranslations } from "next-intl";

export default function Hero() {
  const t = useTranslations("home");

  return (
    <section className="bg-gradient-to-br from-calm-700 via-calm-600 to-calm-500 px-4 py-20 text-center text-white md:py-32">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
          {t("heroTitle")}
        </h1>
        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-calm-100 md:text-xl">
          {t("heroSubtitle")}
        </p>
      </div>
    </section>
  );
}
