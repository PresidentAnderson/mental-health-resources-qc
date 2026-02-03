import { useTranslations } from "next-intl";
import PageHeader from "@/components/PageHeader";
import InfoSection from "@/components/InfoSection";

export default function ContactPage() {
  const t = useTranslations("contact");

  return (
    <main className="bg-warm-50 min-h-screen">
      <PageHeader title={t("title")} description={t("description")} />

      <div className="mx-auto max-w-4xl space-y-8 px-4 py-12">
        <InfoSection
          title={t("emergency.title")}
          content={t("emergency.content")}
        />

        <InfoSection
          title={t("regions.title")}
          content={t("regions.content")}
        />

        <InfoSection
          title={t("general.title")}
          content={t("general.content")}
        />
      </div>
    </main>
  );
}
