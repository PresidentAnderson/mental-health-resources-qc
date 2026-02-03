"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import LanguageSwitcher from "./LanguageSwitcher";

const NAV_LINKS = [
  { href: "/", key: "home" },
  { href: "/pajsm", key: "pajsm" },
  { href: "/crisis", key: "crisis" },
  { href: "/services", key: "services" },
  { href: "/cavac", key: "cavac" },
  { href: "/legal-aid", key: "legal-aid" },
  { href: "/community", key: "community" },
  { href: "/faq", key: "faq" },
  { href: "/contact", key: "contact" },
] as const;

export default function Navigation() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav
      aria-label={t("ariaLabel")}
      className="sticky top-[40px] z-40 border-b border-calm-100 bg-white/95 shadow-sm backdrop-blur"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link
          href="/"
          onClick={closeMenu}
          className="text-lg font-bold text-calm-800 no-underline hover:text-calm-600"
        >
          {t("siteTitle")}
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.key}
                href={link.href}
                className={`rounded-md px-3 py-2 text-sm font-medium no-underline transition ${
                  isActive
                    ? "bg-calm-100 text-calm-900"
                    : "text-gray-700 hover:bg-calm-50 hover:text-calm-800"
                }`}
              >
                {t(link.key)}
              </Link>
            );
          })}
          <div className="ml-2">
            <LanguageSwitcher />
          </div>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher />
          <button
            onClick={toggleMenu}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? t("closeMenu") : t("openMenu")}
            className="rounded-md p-2 text-gray-700 transition hover:bg-calm-50 focus:outline-none focus:ring-2 focus:ring-calm-500"
          >
            {isOpen ? (
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="border-t border-calm-100 bg-white px-4 pb-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1 pt-2" role="list">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.key}>
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className={`block rounded-md px-3 py-2 text-sm font-medium no-underline transition ${
                      isActive
                        ? "bg-calm-100 text-calm-900"
                        : "text-gray-700 hover:bg-calm-50 hover:text-calm-800"
                    }`}
                  >
                    {t(link.key)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </nav>
  );
}
