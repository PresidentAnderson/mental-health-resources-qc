import { useTranslations } from "next-intl";
import PageHeader from "@/components/PageHeader";
import InfoSection from "@/components/InfoSection";

export default function CavacPage() {
  const t = useTranslations("cavac");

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

        <InfoSection
          title={t("servicesOffered.title")}
          content={t("servicesOffered.content")}
        />

        <InfoSection
          title={t("ivac.title")}
          content={t("ivac.content")}
        />

        <InfoSection
          title={t("contact.title")}
          content={t("contact.content")}
        />
      </div>
    </main>
  );
}
