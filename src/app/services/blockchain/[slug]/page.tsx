import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import ServiceDetailPage, {
  type ServiceDetail,
} from "@/components/services/ServiceDetailPage";

const blockchainServices: ServiceDetail[] = [
  {
    slug: "token",
    title: "Launch A Token And The Community That Governs It.",
    description:
      "Token design, smart contracts and DAO voting, built and tested as one system.",
    bestFor: "Founders launching a token or community-owned project.",
    included: [
      "Token Design And Supply Rules",
      "Smart Contracts For The Token And Treasury",
      "DAO Voting And Proposals",
      "Launch Support",
    ],
    project: {
      name: "AGUA",
      description: "Gold And Silver Backed Token With A DAO.",
      image: "/assets/agua-project-preview.png",
    },
  },
  {
    slug: "defi",
    title: "DeFi Products With The Front end People Actually Use.",
    description:
      "Staking, yield and swap platforms, with the dashboards your users need to trust them.",
    bestFor: "Teams building financial products on-chain.",
    included: [
      "Staking And Reward Contracts",
      "Swap And Liquidity Interfaces",
      "User And Admin Dashboards",
      "Testing Before Launch",
    ],
  },
  {
    slug: "wallet",
    title: "Wallets And Payment Flows That Move Money On-Chain.",
    description:
      "Wallet features, transfers and settlement flows, connected to the rest of your product.",
    bestFor: "Fintech and remittance founders.",
    included: [
      "Wallet Creation And Connection",
      "Transfers And Payment Flows",
      "Settlement And Reconciliation Views",
      "Payments API For Your App",
    ],
  },
  {
    slug: "contracts",
    title: "Smart Contracts Written, Tested And Ready To Deploy.",
    description:
      "Contracts built with automated tests and a deployment plan, prepared for an independent audit.",
    bestFor: "Any project that puts logic or funds on-chain.",
    included: [
      "Contract Development",
      "Automated Testing",
      "Deployment Scripts",
      "Audit Preparation",
    ],
  },
];

const legacySlugs: Record<string, string> = {
  "token-and-dao-development": "token",
  "defi-and-staking-platforms": "defi",
  "wallets-and-payments": "wallet",
  "smart-contracts": "contracts",
};

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blockchainServices.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const canonicalSlug = legacySlugs[slug] ?? slug;
  const service = blockchainServices.find((item) => item.slug === canonicalSlug);

  if (!service) {
    return { title: "Service not found | BawdicSoft" };
  }

  return {
    title: `${service.title} | Blockchain Services | BawdicSoft`,
    description: service.description,
    alternates: {
      canonical: `https://www.bawdicsoft.com/services/blockchain/${service.slug}`,
    },
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const service = blockchainServices.find((item) => item.slug === slug);

  if (!service) {
    const shortSlug = legacySlugs[slug];
    if (shortSlug) {
      permanentRedirect(`/services/blockchain/${shortSlug}`);
    }
    notFound();
  }

  return (
    <ServiceDetailPage
      category="Blockchain"
      basePath="/services/blockchain"
      heroBackground="/assets/blockchain-background.png"
      service={service}
      services={blockchainServices}
    />
  );
}
