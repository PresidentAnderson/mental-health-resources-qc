"use client";

interface AccordionItemProps {
  question: string;
  answer: string;
}

export default function AccordionItem({ question, answer }: AccordionItemProps) {
  return (
    <details className="group rounded-lg border border-calm-100 bg-white shadow-sm transition open:shadow-md">
      <summary className="cursor-pointer list-none px-5 py-4 text-base font-medium text-calm-800 transition hover:bg-calm-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-calm-500 [&::-webkit-details-marker]:hidden">
        <div className="flex items-center justify-between gap-4">
          <span>{question}</span>
          <span
            className="shrink-0 text-calm-500 transition-transform group-open:rotate-180"
            aria-hidden="true"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </span>
        </div>
      </summary>
      <div className="border-t border-calm-50 px-5 py-4 text-sm leading-relaxed text-gray-700">
        {answer}
      </div>
    </details>
  );
}
