import FinalCta from "@/components/site/FinalCta";
import Explorer from "@/components/site/portfolio/Explorer";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Work: AI, Blockchain and SaaS Projects",
  description:
    "Products built by BawdicSoft: Hashfor, HoloVox, AGUA, DeepTrace, CyberCity, Al-Madinah Online and more. Filter by category or search by technology.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <section data-hero="paper" className="on-paper bg-paper">
        <div className="wrap grid gap-x-16 gap-y-7 pb-14 pt-[calc(var(--header-h)+clamp(2.5rem,6vw,5.5rem))] lg:grid-cols-[1.7fr_1fr] lg:items-end">
          <h1 className="type-page">Some of our projects</h1>
          <p className="type-lead">
            AI visibility audits, live call coaching, metal-backed tokens. Open any project to see the problem, what we built and what it runs on.
          </p>
        </div>
      </section>
      <Explorer />
      <FinalCta title="Yours could be next." text="Tell us what you want to build." topic="Portfolio" />
    </>
  );
}
