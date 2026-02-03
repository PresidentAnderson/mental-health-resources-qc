import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Hero from "@/components/Hero";
import ResourceCard from "@/components/ResourceCard";

const resources = [
  {
    key: "pajsm",
    icon: "🏥",
    href: "/pajsm",
  },
  {
    key: "crisis",
    icon: "🆘",
    href: "/crisis",
  },
  {
    key: "services",
    icon: "🩺",
    href: "/services",
  },
  {
    key: "cavac",
    icon: "🤝",
    href: "/cavac",
  },
  {
    key: "legalAid",
    icon: "⚖️",
    href: "/legal-aid",
  },
  {
    key: "community",
    icon: "🏘️",
    href: "/community",
  },
  {
    key: "faq",
    icon: "❓",
    href: "/faq",
  },
];

export default function HomePage() {
  const t = useTranslations("home");

  return (
    <main className="bg-warm-50 min-h-screen">
      <Hero />

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-calm-800 mb-8 text-center text-3xl font-bold">
          {t("sectionTitle")}
        </h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource) => (
            <ResourceCard
              key={resource.key}
              icon={resource.icon}
              titleKey={`cards.${resource.key}.title`}
              descriptionKey={`cards.${resource.key}.description`}
              href={resource.href}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
