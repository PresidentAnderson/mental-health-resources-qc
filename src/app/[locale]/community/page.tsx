import { useTranslations } from "next-intl";
import PageHeader from "@/components/PageHeader";
import ContactCard from "@/components/ContactCard";

const organizations = ["acsm", "ffapamm", "alpabem", "peerSupport"];

export default function CommunityPage() {
  const t = useTranslations("community");

  return (
    <main className="bg-warm-50 min-h-screen">
      <PageHeader title={t("title")} description={t("description")} />

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {organizations.map((org) => {
            const hasWebsite = org !== "peerSupport";
            return (
              <ContactCard
                key={org}
                name={t(`organizations.${org}.name`)}
                description={t(`organizations.${org}.description`)}
                website={hasWebsite ? t(`organizations.${org}.website`) : undefined}
              />
            );
          })}
        </div>
      </section>
    </main>
  );
}
