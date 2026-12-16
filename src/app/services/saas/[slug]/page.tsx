import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import ServiceDetailPage, {
  type ServiceDetail,
} from "@/components/services/ServiceDetailPage";

const saasServices: ServiceDetail[] = [
  {
    slug: "mvp",
    title: "The Smallest Product That Proves Your Idea, Launched Fast.",
    description:
      "We build the core of your SaaS: sign-in, the main feature, billing and an admin view. Then you find your first users.",
    bestFor: "Founders validating a SaaS idea.",
    included: [
      "Scope Cut To The Essentials",
      "Sign-in, Roles And Billing",
      "Admin Panel",
      "Launch And First-user Support",
    ],
    project: {
      name: "Hashfor",
      description:
        "An AI visibility audit platform for local and service businesses.",
      image: "/assets/hashfor-website-preview.png",
    },
  },
  {
    slug: "web",
    title: "Web Apps Built To Grow With You.",
    description:
      "Full-stack web applications with a clean API, a responsive interface and room to scale.",
    bestFor: "Businesses that need a custom web product.",
    included: [
      "Front end And Back end",
      "APIs And Integrations",
      "Responsive On Every Screen",
      "Hosting And Deployment",
    ],
  },
  {
    slug: "mobile",
    title: "Mobile Apps For IOS And Android.",
    description:
      "Apps for both stores from one codebase where it fits, connected to your back end.",
    bestFor: "Founders who need a mobile product.",
    included: [
      "IOS And Android From One Codebase Where It Fits",
      "Push Notifications",
      "Back end And API",
      "App Store Submission",
    ],
  },
  {
    slug: "dashboard",
    title: "Dashboards And Admin Panels Your Team Will Use Daily.",
    description:
      "Clear views of your data, with the controls your team needs to run the product.",
    bestFor: "Teams who run on spreadsheets today.",
    included: [
      "Charts And Reports",
      "Roles And Permissions",
      "Search, Filters And Exports",
      "Connections To Your Data Sources",
    ],
    project: {
      name: "Hashfor",
      description:
        "A clear workspace for reviewing AI visibility audits and business data.",
      image: "/assets/hashfor-website-preview.png",
    },
  },
];

const legacySlugs: Record<string, string> = {
  "saas-mvp-development": "mvp",
  "custom-web-apps": "web",
  "mobile-apps": "mobile",
  "dashboards-admin-panels": "dashboard",
};

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return saasServices.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const canonicalSlug = legacySlugs[slug] ?? slug;
  const service = saasServices.find((item) => item.slug === canonicalSlug);

  if (!service) {
    return { title: "Service not found | BawdicSoft" };
  }

  return {
    title: `${service.title} | BawdicSoft`,
    description: service.description,
    alternates: {
      canonical: `https://www.bawdicsoft.com/services/saas/${service.slug}`,
    },
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const service = saasServices.find((item) => item.slug === slug);

  if (!service) {
    const shortSlug = legacySlugs[slug];
    if (shortSlug) {
      permanentRedirect(`/services/saas/${shortSlug}`);
    }
    notFound();
  }

  return (
    <ServiceDetailPage
      category="SaaS and Mobile"
      basePath="/services/saas"
      heroBackground="/assets/saas-background.png"
      service={service}
      services={saasServices}
    />
  );
}
