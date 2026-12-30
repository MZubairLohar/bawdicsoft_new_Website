import Link from "next/link";
import BlockScene from "@/components/visuals/BlockScene";
import { ButtonLink } from "./Button";

export default function NotFoundContent() {
  return (
    <section data-hero="dark" className="on-dark overflow-hidden bg-ink-950 text-fg">
      <div className="wrap grid min-h-[86vh] items-center gap-x-12 gap-y-12 pb-20 pt-[calc(var(--header-h)+3rem)] lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h1 className="type-page">This page was never built, or has moved.</h1>
          <p className="type-lead mt-6 max-w-[32rem]">The address may be old. These will get you back on track.</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-5">
            <ButtonLink href="/">Go to the home page</ButtonLink>
            <Link href="/services" className="link">
              Services
            </Link>
            <Link href="/portfolio" className="link">
              Our work
            </Link>
            <Link href="/contact-us" className="link">
              Contact
            </Link>
          </div>
        </div>
        <BlockScene from="found" to="gap" hint="Put it back" zoom={1.1} className="h-[20rem] sm:h-[26rem] lg:-mr-6 lg:h-[32rem]" />
      </div>
    </section>
  );
}
