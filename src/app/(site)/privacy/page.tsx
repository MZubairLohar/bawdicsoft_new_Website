import CookieSettingsButton from "@/components/site/CookieSettingsButton";
import { company } from "@/content/company";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy Notice",
  description: "What BawdicSoft collects through this website, why, and how to have it removed.",
  path: "/privacy",
});

const sections: { title: string; text: string[] }[] = [
  {
    title: "When you contact us",
    text: [
      "The contact form and the booking form send us what you enter: your name, email, and optionally your phone, company, budget and project description. We use it to reply and to prepare for a conversation.",
      "Call times are arranged through Cal.com, which handles the details you enter in its calendar under its own privacy policy. Booking confirmations may be sent through EmailJS.",
    ],
  },
  {
    title: "When you apply for a job",
    text: ["We receive your contact details, experience, message and resume. They are used to consider your application and are visible to the people involved in hiring."],
  },
  {
    title: "When you request an AI audit",
    text: ["Your website address is sent to an AI provider, Anthropic, to write the report. Your email and website are added to our contact list, which is hosted by Brevo."],
  },
  {
    title: "Cookies and analytics",
    text: [
      "If you allow analytics, Google Analytics and our own visit log record the pages you view, your approximate location, your device type and the site that referred you. Neither runs until you allow it.",
      "Your cookie choice is stored in your browser. You can change it at any time.",
    ],
  },
  {
    title: "Keeping and removing your details",
    text: ["We keep enquiries and applications for as long as they are useful for the purpose you sent them for. To see, correct or delete what we hold about you, email us and we will reply."],
  },
];

export default function PrivacyPage() {
  return (
    <section data-hero="paper" className="on-paper bg-paper">
      <div className="wrap pb-[clamp(4.5rem,9vw,8rem)] pt-[calc(var(--header-h)+clamp(2.5rem,6vw,5.5rem))]">
        <h1 className="type-page">Privacy notice</h1>
        <p className="type-lead mt-6 max-w-[36rem]">What we collect through this website, why, and how to have it removed.</p>
        <div className="mt-14 border-t border-ink-900">
          {sections.map((section) => (
            <div key={section.title} className="grid gap-x-16 gap-y-3 border-b border-line py-8 lg:grid-cols-[1fr_1.7fr]">
              <h2 className="type-sub">{section.title}</h2>
              <div className="grid max-w-[44rem] gap-4 text-muted">
                {section.text.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-8 flex flex-wrap gap-x-7 gap-y-2">
          <a href={`mailto:${company.email}?subject=Privacy`} className="link">
            {company.email}
          </a>
          <span className="link">
            <CookieSettingsButton />
          </span>
        </p>
      </div>
    </section>
  );
}
