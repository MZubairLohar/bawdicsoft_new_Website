import { JsonLd } from "@/lib/seo";

export default function Faq({ items, title = "Questions people ask" }: { items: { q: string; a: string }[]; title?: string }) {
  return (
    <section className="on-paper section bg-paper">
      <JsonLd
        data={{
          "@type": "FAQPage",
          mainEntity: items.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
        }}
      />
      <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.7fr]">
        <h2 className="type-title">{title}</h2>
        <div className="border-t border-ink-900">
          {items.map((item, index) => (
            <details key={item.q} className="faq border-b border-line" open={index === 0}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-[1.1875rem] font-semibold leading-snug tracking-[-0.012em] transition-colors hover:text-volt [&::-webkit-details-marker]:hidden">
                {item.q}
                <svg width="18" height="18" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="2" className="mt-1 flex-none" aria-hidden="true">
                  <path d="M8 2v12M2 8h12" />
                </svg>
              </summary>
              <p className="max-w-[44rem] pb-6 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
