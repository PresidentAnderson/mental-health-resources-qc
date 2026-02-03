interface ContactCardProps {
  name: string;
  phone?: string;
  website?: string;
  description: string;
}

export default function ContactCard({
  name,
  phone,
  website,
  description,
}: ContactCardProps) {
  return (
    <div className="rounded-xl border border-calm-100 bg-white p-6 shadow-sm transition hover:shadow-md">
      <h3 className="mb-2 text-lg font-semibold text-calm-800">{name}</h3>
      <p className="mb-4 text-sm leading-relaxed text-gray-600">
        {description}
      </p>
      <div className="flex flex-col gap-2 text-sm">
        {phone && <a
          href={`tel:${phone.replace(/\s/g, "")}`}
          className="inline-flex items-center gap-2 text-calm-700 no-underline hover:underline"
        >
          <svg
            className="h-4 w-4 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
            />
          </svg>
          {phone}
        </a>}
        {website && (
          <a
            href={website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-calm-700 no-underline hover:underline"
          >
            <svg
              className="h-4 w-4 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
            {website}
          </a>
        )}
      </div>
    </div>
  );
}
