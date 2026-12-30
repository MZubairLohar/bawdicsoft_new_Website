import { Arrow, BookCallButton } from "@/components/site/Button";
import EnquiryForm from "@/components/site/forms/EnquiryForm";
import { company, promises, socials } from "@/content/company";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact Us and Start a Project",
  description:
    "Tell BawdicSoft about your idea in three short steps, or book a free call. Email info@bawdicsoft.com or message us on WhatsApp.",
  path: "/contact-us",
});

const mapUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("BawdicSoft, Karachi, Pakistan");

const channels = [
  { label: "Email", text: company.email, href: `mailto:${company.email}` },
  { label: "Phone", text: company.phone, href: company.phoneHref },
  { label: "WhatsApp", text: "Start a chat", href: company.whatsapp, external: true },
  { label: "Office", text: company.city, href: mapUrl, external: true },
];

export default function ContactPage() {
  return (
    <section data-hero="paper" className="on-paper bg-paper">
      <div className="wrap pb-[clamp(4.5rem,9vw,8rem)] pt-[calc(var(--header-h)+clamp(2.25rem,4.5vw,4rem))]">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
          <div className="flex flex-col">
            <h1 className="type-page">Tell us what you want to build.</h1>
            <p className="type-lead mt-6 max-w-[30rem]">
              Three short steps. You will hear back from a person who can talk about the engineering, usually within one business day.
            </p>

            <dl className="mt-10 border-t border-ink-900 lg:mt-14">
              {channels.map((channel) => (
                <div key={channel.label} className="grid grid-cols-[6.5rem_1fr] items-baseline border-b border-line">
                  <dt className="text-muted">{channel.label}</dt>
                  <dd>
                    <a
                      href={channel.href}
                      {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="num group flex items-center justify-between gap-4 py-4 text-[1.125rem] font-semibold transition-colors hover:text-volt"
                    >
                      {channel.text}
                      <Arrow external={channel.external} className="flex-none opacity-40 transition-opacity group-hover:opacity-100" />
                      {channel.external && <span className="sr-only">(opens in a new tab)</span>}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              {socials.map((social) => (
                <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" className="text-muted underline-offset-4 hover:text-fg hover:underline">
                  {social.name}
                </a>
              ))}
            </p>
          </div>

          <div className="edge self-start rounded-[4px] bg-paper-bright p-5 ring-1 ring-line sm:p-9 lg:p-11">
            <EnquiryForm />
          </div>
        </div>

        <div className="on-volt edge mt-16 grid items-center gap-x-14 gap-y-7 rounded-[4px] bg-volt p-7 text-fg sm:p-11 lg:grid-cols-[1.4fr_1fr_auto]">
          <div>
            <h2 className="type-title !text-[clamp(1.75rem,3vw,2.625rem)]">Prefer to talk?</h2>
            <p className="mt-2 text-[1.125rem] text-muted">Book 30 minutes. You leave with clear next steps, whether or not we work together.</p>
          </div>
          <ul className="grid gap-1.5">
            {promises.map((promise) => (
              <li key={promise}>{promise}</li>
            ))}
          </ul>
          <BookCallButton variant="white" topic="Contact page" className="justify-self-start" />
        </div>
      </div>
    </section>
  );
}
