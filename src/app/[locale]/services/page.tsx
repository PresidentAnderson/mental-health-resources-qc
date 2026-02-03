import { useTranslations } from "next-intl";
import PageHeader from "@/components/PageHeader";
import InfoSection from "@/components/InfoSection";

export default function ServicesPage() {
  const t = useTranslations("services");

  return (
    <main className="bg-warm-50 min-h-screen">
      <PageHeader title={t("title")} description={t("description")} />

      <div className="mx-auto max-w-4xl space-y-8 px-4 py-12">
        <InfoSection
          title={t("cisss.title")}
          content={t("cisss.content")}
        />

        <InfoSection
          title={t("firstLine.title")}
          content={t("firstLine.content")}
        />

        <InfoSection
          title={t("specialized.title")}
          content={t("specialized.content")}
        />

        <InfoSection
          title={t("access.title")}
          content={t("access.content")}
        />
      </div>
    </main>
  );
}
