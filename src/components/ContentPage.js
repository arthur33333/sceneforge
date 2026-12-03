import Footer from "@/components/Footer";

/**
 * Shared scrollable wrapper for informational pages (About, Contact, legal pages).
 */
export default function ContentPage({ title, subtitle, updated, children }) {
  return (
    <div className="flex-1 w-full flex flex-col overflow-y-auto custom-scrollbar">
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-6 py-10 md:py-16">
        <header className="mb-10 space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-primary-text">{title}</h1>
          {subtitle && <p className="text-sm md:text-base text-secondary-text leading-relaxed">{subtitle}</p>}
          {updated && <p className="text-xs text-secondary-text">Last updated: {updated}</p>}
        </header>
        <article className="legal-content space-y-8 text-sm leading-relaxed text-secondary-text">{children}</article>
      </main>
      <Footer />
    </div>
  );
}

export function Section({ title, children }) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold text-primary-text">{title}</h2>
      {children}
    </section>
  );
}
