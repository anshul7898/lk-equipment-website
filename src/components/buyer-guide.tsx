import type { Faq, GuidePoint } from "@/data/catalogue";

/**
 * Buying advice on category pages: the points a buyer should settle before
 * asking for a quotation. Plain text, so it is part of the page for search
 * engines and screen readers alike.
 */
export function GuideSection({ id, title, points }: { id: string; title: string; points: GuidePoint[] }) {
  return (
    <section aria-labelledby={`${id}-heading`} className="border-t border-mist bg-white">
      <div className="container-page py-14 md:py-20">
        <h2 id={`${id}-heading`} className="max-w-3xl font-wide text-[1.9rem] leading-tight md:text-[2.4rem]">
          {title}
        </h2>
        <ul className={`reveal-group mt-8 grid gap-5 sm:grid-cols-2 ${points.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
          {points.map((p) => (
            <li key={p.title} className="rounded-[var(--radius-card)] border border-mist bg-white p-6 shadow-[var(--shadow-card)]">
              <h3 className="text-lg font-extrabold">{p.title}</h3>
              <p className="mt-2 text-slate">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * Questions buyers ask, with short factual answers. Shown open (not in an
 * accordion) so every answer can be read and found without a click. Pair it
 * with faqJsonLd() from lib/seo for the same questions.
 */
export function FaqSection({ id, title = "Frequently asked questions", faqs, tone = "white" }: { id: string; title?: string; faqs: Faq[]; tone?: "white" | "spray" }) {
  if (!faqs.length) return null;
  return (
    <section aria-labelledby={`${id}-heading`} className={tone === "spray" ? "bg-spray" : "border-t border-mist bg-white"}>
      <div className="container-page grid gap-8 py-14 md:py-20 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <h2 id={`${id}-heading`} className="font-wide text-[1.9rem] leading-tight md:text-[2.4rem]">
          {title}
        </h2>
        <dl className="divide-y divide-mist border-y border-mist">
          {faqs.map((f) => (
            <div key={f.question} className="py-6">
              <dt className="text-lg font-extrabold">{f.question}</dt>
              <dd className="mt-2 max-w-[70ch] text-slate">{f.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
