import { useTranslations } from "next-intl";
import PageHeader from "@/components/PageHeader";
import AccordionItem from "@/components/AccordionItem";

const faqKeys = [
  "crisis",
  "p38",
  "forceTraitement",
  "pajsm",
  "cavacAccess",
  "legalAidAccess",
];

export default function FaqPage() {
  const t = useTranslations("faq");

  return (
    <main className="bg-warm-50 min-h-screen">
      <PageHeader title={t("title")} description={t("description")} />

      <div className="mx-auto max-w-3xl space-y-4 px-4 py-12">
        {faqKeys.map((key) => (
          <AccordionItem
            key={key}
            question={t(`questions.${key}.q`)}
            answer={t(`questions.${key}.a`)}
          />
        ))}
      </div>
    </main>
  );
}
