//AI Page1
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import ServiceDetailPage, {
  type ServiceDetail,
} from "@/components/services/ServiceDetailPage";

const aiServices: ServiceDetail[] = [
  {
    slug: "custom",
    title: "AI Products Built Around Your Idea, Not A Template.",
    description:
      "We take an idea from scoping to a working AI product, including the model choices, the data and the interface.",
    bestFor: "Founders adding AI to a new or existing product.",
    included: [
      "Scoping And AI Feasibility Check",
      "LLM Integration With The Leading Model Providers",
      "Answers Grounded In Your Own Documents And Data",
      "Admin Screen And Usage Tracking",
    ],
    project: {
      name: "HoloVox",
      description: "An AI coaching platform with real-time voice conversations.",
      image: "/assets/holovox-website-preview.png",
    },
  },
  {
    slug: "agents",
    title: "AI Agents That Do The Repetitive Work For You.",
    description:
      "Agents that talk to customers, qualify leads and run routine tasks, with a clean handoff to your team.",
    bestFor: "Teams who lose time on sales follow-up and support.",
    included: [
      "Lead Capture And Qualification",
      "Support Answers From Your Knowledge Base",
      "Connections To CRM, Email And WhatsApp",
      "Human Handoff When The Agent Is Unsure",
    ],
  },
  {
    slug: "chat",
    title: "Chat And Voice Assistants Your Users Will Actually Talk To.",
    description:
      "Website and messaging chatbots, plus real-time voice conversations for products where talking beats typing.",
    bestFor: "Products that need guided conversations or coaching.",
    included: [
      "Website And WhatsApp Chatbots",
      "Real-time Voice Conversations",
      "Multiple Languages",
      "Transcripts And Summaries",
    ],
    project: {
      name: "HoloVox",
      description: "An AI coaching platform with real-time voice conversations.",
      image: "/assets/holovox-website-preview.png",
    },
  },
  {
    slug: "ml-nlp",
    title: "Models That Make Sense Of Your Data.",
    description:
      "Practical machine learning and language processing, built into your product and its data pipeline.",
    bestFor: "Products with a lot of text or user data.",
    included: [
      "Text Classification And Summaries",
      "Semantic Search",
      "Scoring And Recommendation Models",
      "Data Pipelines And Monitoring",
    ],
  },
];

const legacySlugs: Record<string, string> = {
  "custom-ai-solution": "custom",
  "ai-agents-and-automation": "agents",
  "chatbots-and-voice-agents": "chat",
  "machine-learning-and-nlp": "ml-nlp",
};

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return aiServices.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const canonicalSlug = legacySlugs[slug] ?? slug;
  const service = aiServices.find((item) => item.slug === canonicalSlug);

  if (!service) {
    return { title: "Service not found | BawdicSoft" };
  }

  return {
    title: `${service.title} | AI Services | BawdicSoft`,
    description: service.description,
    alternates: {
      canonical: `https://www.bawdicsoft.com/services/ai/${service.slug}`,
    },
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const service = aiServices.find((item) => item.slug === slug);

  if (!service) {
    const shortSlug = legacySlugs[slug];
    if (shortSlug) {
      permanentRedirect(`/services/ai/${shortSlug}`);
    }
    notFound();
  }

  return (
    <ServiceDetailPage
      category="AI"
      basePath="/services/ai"
      heroBackground="/assets/ai-background.png"
      service={service}
      services={aiServices}
    />
  );
}
