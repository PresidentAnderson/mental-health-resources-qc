"use client";

import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="border-t border-calm-100 bg-calm-900 px-4 py-10 text-calm-100">
      <div className="mx-auto max-w-7xl">
        {/* Emergency numbers */}
        <div className="mb-8 rounded-lg bg-crisis/10 p-4 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-white">
            {t("emergencyTitle")}
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <a
              href="tel:911"
              className="text-white no-underline hover:underline"
            >
              911
            </a>
            <a
              href="tel:1-866-277-3553"
              className="text-white no-underline hover:underline"
            >
              1-866-APPELLE (277-3553)
            </a>
            <a
              href="tel:988"
              className="text-white no-underline hover:underline"
            >
              988
            </a>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="mb-6 text-center text-xs leading-relaxed text-calm-300">
          {t("disclaimer")}
        </p>

        {/* Copyright */}
        <p className="text-center text-xs text-calm-400">
          &copy; {new Date().getFullYear()} {t("copyright")}
        </p>
      </div>
    </footer>
  );
}
