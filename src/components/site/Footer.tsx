import Link from "next/link";
import { company, socials } from "@/content/company";
import { disciplines, servicePath, servicesIn } from "@/content/services";
import CookieSettingsButton from "./CookieSettingsButton";
import { LogoMark } from "./Logo";

const pages = [
  { label: "All services", href: "/services" },
  { label: "Our work", href: "/portfolio" },
  { label: "Case studies", href: "/casestudies" },
  { label: "About", href: "/about-us" },
  { label: "Careers", href: "/careers" },
  { label: "Insights", href: "/blogs" },
  { label: "Contact", href: "/contact-us" },
];

const linkClass = "inline-block py-[0.3rem] text-muted transition-colors hover:text-fg";

export default function Footer() {
  return (
    <footer className="on-dark relative overflow-hidden bg-ink-950 text-fg">
      <div className="pointer-events-none absolute -bottom-[14%] -right-[6%] hidden h-[118%] lg:block" aria-hidden="true">
        <LogoMark className="h-full w-auto text-[#171A1F]" />
        {/* The same mark in blue, seen only where the mouse lights it. */}
        <div className="mark-light absolute inset-0">
          <LogoMark className="h-full w-auto text-[#16307F]" />
        </div>
      </div>
      <div className="wrap relative pb-8 pt-20">
        <div className="grid gap-x-10 gap-y-14 lg:grid-cols-[1.25fr_2.4fr]">
          <div>
            <Link href="/" aria-label="BawdicSoft home" className="inline-flex items-center gap-3.5">
              <LogoMark className="h-12 w-auto" />
              <span className="text-[1.875rem] font-semibold tracking-[-0.035em] [font-stretch:108%]">BawdicSoft</span>
            </Link>
            <p className="mt-6 max-w-[21rem] text-muted">
              AI, blockchain and SaaS engineering for founders and businesses worldwide.
            </p>
            <address className="mt-8 grid justify-items-start gap-1 not-italic">
              <a href={`mailto:${company.email}`} className="type-sub transition-colors hover:text-accent">
                {company.email}
              </a>
              <a href={company.phoneHref} className="type-sub num transition-colors hover:text-accent">
                {company.phone}
              </a>
              <span className="mt-2 text-muted">{company.city}</span>
            </address>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-10 min-[480px]:grid-cols-2 md:grid-cols-4">
            {disciplines.map((discipline) => (
              <nav key={discipline.id} aria-label={discipline.name}>
                <h2 className="mb-2 font-semibold leading-snug">{discipline.short}</h2>
                <ul>
                  {servicesIn(discipline.id).map((service) => (
                    <li key={service.slug}>
                      <Link href={servicePath(service)} className={linkClass}>
                        {service.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            <nav aria-label="Company">
              <h2 className="mb-2 font-semibold leading-snug">Company</h2>
              <ul>
                {pages.map((page) => (
                  <li key={page.href}>
                    <Link href={page.href} className={linkClass}>
                      {page.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-x-10 gap-y-5 border-t border-line pt-7 text-[0.9375rem] text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {company.legalName} ISO 27001 certified.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {[...socials, { name: "WhatsApp", href: company.whatsapp }].map((social) => (
              <li key={social.name}>
                <a href={social.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-fg">
                  {social.name}
                </a>
              </li>
            ))}
            <li>
              <Link href="/privacy" className="transition-colors hover:text-fg">
                Privacy
              </Link>
            </li>
            <li>
              <CookieSettingsButton />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
