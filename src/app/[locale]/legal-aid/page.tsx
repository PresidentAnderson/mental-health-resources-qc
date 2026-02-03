import { useTranslations } from "next-intl";
import PageHeader from "@/components/PageHeader";
import InfoSection from "@/components/InfoSection";

export default function LegalAidPage() {
  const t = useTranslations("legalAid");

  return (
    <main className="bg-warm-50 min-h-screen">
      <PageHeader title={t("title")} description={t("description")} />

      <div className="mx-auto max-w-4xl space-y-8 px-4 py-12">
        <InfoSection
          title={t("aideJuridique.title")}
          content={t("aideJuridique.content")}
        />

        <InfoSection
          title={t("eligibility.title")}
          content={t("eligibility.content")}
        />

        <InfoSection
          title={t("p38.title")}
          content={t("p38.content")}
        />

        <InfoSection
          title={t("taq.title")}
          content={t("taq.content")}
        />

        <InfoSection
          title={t("familyRights.title")}
          content={t("familyRights.content")}
        />

        <InfoSection
          title={t("guardianship.title")}
          content={t("guardianship.content")}
        />
      </div>
    </main>
  );
}
