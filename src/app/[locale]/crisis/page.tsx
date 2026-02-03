import { useTranslations } from "next-intl";
import PageHeader from "@/components/PageHeader";
import ContactCard from "@/components/ContactCard";

const crisisContacts = [
  "911",
  "infoSocial",
  "appelle",
  "suicide",
  "telAide",
  "telJeunes",
];

export default function CrisisPage() {
  const t = useTranslations("crisis");

  return (
    <main className="bg-warm-50 min-h-screen">
      <PageHeader title={t("title")} description={t("description")} />

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {crisisContacts.map((contact) => (
            <ContactCard
              key={contact}
              name={t(`contacts.${contact}.name`)}
              description={t(`contacts.${contact}.description`)}
              phone={t(`contacts.${contact}.phone`)}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
