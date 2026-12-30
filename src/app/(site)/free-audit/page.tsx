import AuditForm from "@/components/site/forms/AuditForm";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Free AI Readiness Audit",
  description: "Enter your website and receive a short report on where AI could cut costs or grow revenue, with an action plan.",
  path: "/free-audit",
});

export default function FreeAuditPage() {
  return (
    <section data-hero="dark" className="on-dark bg-ink-950 text-fg">
      <div className="wrap grid min-h-[80vh] gap-x-16 gap-y-12 pb-[clamp(4.5rem,9vw,8rem)] pt-[calc(var(--header-h)+clamp(2.5rem,6vw,5.5rem))] lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h1 className="type-page">Where could AI help your business?</h1>
          <p className="type-lead mt-7 max-w-[32rem]">
            Enter your website and get a short report covering costs, revenue and an action plan. You can download it as a PDF.
          </p>
          <p className="mt-6 max-w-[32rem] text-muted">The report is written by an AI model. Treat it as a starting point for a conversation, not as advice.</p>
        </div>
        <AuditForm />
      </div>
    </section>
  );
}
