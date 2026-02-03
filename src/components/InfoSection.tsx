import { ReactNode } from "react";

interface InfoSectionProps {
  title: string;
  children?: ReactNode;
  content?: string;
  icon?: string;
}

export default function InfoSection({ title, children, content, icon }: InfoSectionProps) {
  return (
    <section className="py-8">
      <div className="mb-4 flex items-start gap-3">
        {icon && (
          <span className="text-2xl" aria-hidden="true">
            {icon}
          </span>
        )}
        <h2 className="text-xl font-semibold text-calm-800 md:text-2xl">
          {title}
        </h2>
      </div>
      <div className="text-base leading-relaxed text-gray-700">
        {children ?? content}
      </div>
    </section>
  );
}
