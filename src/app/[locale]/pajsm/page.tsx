import { useTranslations } from "next-intl";
import PageHeader from "@/components/PageHeader";
import InfoSection from "@/components/InfoSection";
import StageTimeline from "@/components/StageTimeline";

export default function PajsmPage() {
  const t = useTranslations("pajsm");

  return (
    <main className="bg-warm-50 min-h-screen">
      <PageHeader title={t("title")} description={t("description")} />

      <div className="mx-auto max-w-4xl space-y-8 px-4 py-12">
        <InfoSection
          title={t("whatIs.title")}
          content={t("whatIs.content")}
        />

        <InfoSection
          title={t("whoFor.title")}
          content={t("whoFor.content")}
        />

        <StageTimeline />

        <InfoSection
          title={t("eligibility.title")}
          content={t("eligibility.content")}
        />

        <InfoSection
          title={t("exclusions.title")}
          content={t("exclusions.content")}
        />

        <InfoSection
          title={t("access.title")}
          content={t("access.content")}
        />
      </div>
    </main>
  );
}
