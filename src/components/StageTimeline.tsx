"use client";

import { useTranslations } from "next-intl";

const STAGES = [1, 2, 3, 4, 5, 6] as const;

export default function StageTimeline() {
  const t = useTranslations("pajsm");

  return (
    <div className="py-8">
      <div className="relative ml-6 border-l-2 border-calm-300 pl-8 md:ml-0 md:pl-10">
        {STAGES.map((stage, index) => (
          <div
            key={stage}
            className={`relative pb-10 ${
              index === STAGES.length - 1 ? "pb-0" : ""
            }`}
          >
            {/* Numbered circle */}
            <div className="absolute -left-[calc(2rem+1px)] flex h-10 w-10 items-center justify-center rounded-full border-2 border-calm-500 bg-calm-600 text-sm font-bold text-white shadow-md md:-left-[calc(2.5rem+1px)] md:h-12 md:w-12 md:text-base">
              {stage}
            </div>

            {/* Content */}
            <div className="rounded-lg border border-calm-100 bg-white p-5 shadow-sm transition hover:shadow-md">
              <h3 className="mb-2 text-base font-semibold text-calm-800 md:text-lg">
                {t(`stages.${stage}.title`)}
              </h3>
              <p className="text-sm leading-relaxed text-gray-600">
                {t(`stages.${stage}.description`)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
