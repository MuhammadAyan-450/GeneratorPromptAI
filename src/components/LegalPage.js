import Link from "next/link";

// Shared layout for the trust pages (About, Contact, Privacy, Terms).
export default function LegalPage({ eyebrow, title, intro, updated, children }) {
  return (
    <div className="bg-gradient-to-b from-indigo-50/60 to-white">
      <div className="max-w-3xl mx-auto px-5 py-12 md:py-16">
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-indigo-600">
            Home
          </Link>{" "}
          <span aria-hidden="true">/</span>{" "}
          <span className="text-gray-700">{title}</span>
        </nav>

        <header className="mb-10">
          {eyebrow && (
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-3">
              {eyebrow}
            </p>
          )}
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
            {title}
          </h1>
          {intro && (
            <p className="mt-4 text-lg text-gray-600 leading-relaxed">{intro}</p>
          )}
          {updated && (
            <p className="mt-3 text-sm text-gray-500">Last updated: {updated}</p>
          )}
        </header>

        <div className="space-y-6">{children}</div>
      </div>
    </div>
  );
}

export function Section({ id, title, children }) {
  return (
    <section
      id={id}
      className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm"
    >
      <h2 className="text-xl font-bold text-gray-900 mb-4">{title}</h2>
      <div className="space-y-4 text-gray-700 leading-relaxed [&_a]:text-indigo-600 [&_a]:underline [&_a:hover]:text-indigo-800 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_strong]:text-gray-900 [&_h3]:font-semibold [&_h3]:text-gray-900 [&_h3]:pt-2">
        {children}
      </div>
    </section>
  );
}

export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
