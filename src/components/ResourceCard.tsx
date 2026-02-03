"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

interface ResourceCardProps {
  titleKey: string;
  descriptionKey: string;
  href: string;
  icon: string;
}

export default function ResourceCard({
  titleKey,
  descriptionKey,
  href,
  icon,
}: ResourceCardProps) {
  const t = useTranslations("home");

  return (
    <Link
      href={href}
      className="group block rounded-xl border border-calm-100 bg-white p-6 no-underline shadow-sm transition hover:border-calm-300 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-calm-500 focus:ring-offset-2"
    >
      <div className="mb-3 text-3xl" aria-hidden="true">
        {icon}
      </div>
      <h3 className="mb-2 text-lg font-semibold text-calm-800 group-hover:text-calm-600">
        {t(titleKey)}
      </h3>
      <p className="text-sm leading-relaxed text-gray-600">
        {t(descriptionKey)}
      </p>
    </Link>
  );
}
