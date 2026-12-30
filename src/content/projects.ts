export type ProjectCategory = "AI & Data" | "Blockchain" | "Web Applications" | "SaaS" | "Education";

export const projectCategories: ProjectCategory[] = [
  "AI & Data",
  "Blockchain",
  "Web Applications",
  "SaaS",
  "Education",
];

export type Project = {
  slug: string;
  name: string;
  kind: string;
  categories: ProjectCategory[];
  summary: string;
  problem: string;
  contribution: string;
  features: string[];
  stack: string[];
  href?: string;
  hrefLabel?: string;
  offlineNote?: string;
  image: string;
  imageAlt: string;
  /** Which part of the screenshot to keep when it is cropped. */
  focus?: string;
  detailImage?: string;
  detailAlt?: string;
  mobileImage?: string;
  service: { label: string; href: string };
  theme: { bg: string; fg: string; muted: string; accent: string; line: string };
  featured: boolean;
};

/** Shown in this order on the projects page, and on the homepage when featured. */
export const projects: Project[] = [
  {
    slug: "hashfor",
    name: "Hashfor",
    kind: "AI visibility audit platform",
    categories: ["SaaS", "AI & Data"],
    summary:
      "Hashfor checks how AI assistants read a business's website, then fixes what keeps it out of the answer.",
    problem:
      "People now ask AI assistants for recommendations. A business can rank well on Google and still be missing from those answers, with no way to see why.",
    contribution:
      "We built the audit flow, the customer dashboard and the marketing site as one product, from a single URL field to an ongoing workspace.",
    features: [
      "Website audit from a single URL",
      "AI visibility score and history",
      "Keyword and prompt tracking",
      "Customer dashboard with reports",
    ],
    stack: ["Next.js", "Tailwind CSS", "Analytics"],
    href: "https://www.hashfor.com/",
    hrefLabel: "hashfor.com",
    image: "/work/hashfor-street.webp",
    imageAlt: "Hashfor home page with a 3D street, where AI assistants send customers to every shop but yours",
    detailImage: "/work/hashfor-dashboard.webp",
    detailAlt: "Hashfor customer dashboard showing an AI visibility score",
    mobileImage: "/work/hashfor-street-mobile.webp",
    service: { label: "SaaS MVP development", href: "/services/saas/mvp" },
    theme: { bg: "#26393C", fg: "#F2F6F2", muted: "#B7C7C2", accent: "#9CC9B0", line: "rgba(156,201,176,.3)" },
    featured: true,
  },
  {
    slug: "holovox",
    name: "HoloVox",
    kind: "Real-time AI call assistant",
    categories: ["AI & Data", "SaaS"],
    summary:
      "HoloVox listens to a meeting as it happens and suggests what to say, using the user's own documents and past calls.",
    problem:
      "Advice after a call comes too late. The product has to follow a live conversation and respond while it still matters.",
    contribution:
      "We worked on the AI coaching platform and its real-time voice conversations.",
    features: [
      "Real-time voice conversations",
      "Suggestions drawn from your own documents",
      "Coaching during live calls",
    ],
    stack: ["LLM integration", "Real-time voice", "Web application"],
    href: "https://holovox.io/",
    hrefLabel: "holovox.io",
    image: "/work/holovox.webp",
    imageAlt: "HoloVox home page with the line Be your best self on every call",
    detailImage: "/work/holovox-detail.webp",
    detailAlt: "HoloVox page reading Every call is a high-stakes call",
    mobileImage: "/work/holovox-mobile.webp",
    service: { label: "Chat and voice assistants", href: "/services/ai/chat" },
    theme: { bg: "#BF123F", fg: "#FFFFFF", muted: "#FFE3EA", accent: "#D6FF3D", line: "rgba(255,255,255,.4)" },
    featured: true,
  },
  {
    slug: "agua-coin",
    name: "AGUA Coin",
    kind: "Precious-metal token platform",
    categories: ["Blockchain", "Web Applications"],
    summary:
      "A DAO token and platform with two stablecoins, SAG and SAU, backed by physical gold and silver.",
    problem:
      "The client needed a decentralised currency platform backed by physical precious metals. That meant live metal pricing, complex contract logic and an interface ordinary buyers could trust.",
    contribution:
      "We built the full Web3 platform: live gold and silver price feeds, wallet integration, the stablecoin minting flow and the governance side of the DAO.",
    features: [
      "Live gold and silver pricing",
      "Multi-signature wallet integration",
      "DAO governance dashboard",
      "Asset-backed stablecoin minting",
    ],
    stack: ["Next.js", "Solidity", "Web3.js", "Tailwind CSS"],
    href: "https://www.aguacoins.com/",
    hrefLabel: "aguacoins.com",
    image: "/work/agua-coin.webp",
    imageAlt: "AGUA home page with gold and silver coins above a live metal price ticker",
    mobileImage: "/work/agua-coin-mobile.webp",
    service: { label: "Token development", href: "/services/blockchain/token" },
    theme: { bg: "#0B1626", fg: "#F7EFD9", muted: "#B4B9C4", accent: "#E2A91C", line: "rgba(226,169,28,.28)" },
    featured: true,
  },
  {
    slug: "deep-trace",
    name: "DeepTrace",
    kind: "AI content detection",
    categories: ["AI & Data", "Web Applications"],
    summary:
      "DeepTrace analyses text, images and video, and estimates whether each was made by a person or a machine.",
    problem:
      "Educators, publishers and researchers need to judge whether content is machine-made, across formats that each need a different kind of analysis.",
    contribution:
      "We built the Python and TensorFlow analysis service and the Next.js interface that turns model output into a result people can read.",
    features: [
      "Text, image and video detection",
      "Probability breakdown for each result",
      "Visual reporting dashboard",
      "Separate analysis flow per format",
    ],
    stack: ["Python", "TensorFlow", "Next.js", "Data visualisation"],
    href: "https://deep-trace-snowy.vercel.app/",
    hrefLabel: "Open DeepTrace",
    image: "/work/deep-trace.webp",
    imageAlt: "DeepTrace home page with a green particle field",
    focus: "left top",
    detailImage: "/work/deep-trace-detail.webp",
    detailAlt: "DeepTrace detection tools for text, images and video",
    mobileImage: "/work/deep-trace-mobile.webp",
    service: { label: "Machine learning and NLP", href: "/services/ai/ml-nlp" },
    theme: { bg: "#04120E", fg: "#E9FBF4", muted: "#9DB8AE", accent: "#2BE0A6", line: "rgba(43,224,166,.25)" },
    featured: true,
  },
  {
    slug: "cybercity",
    name: "CyberCity",
    kind: "Website security audit agent",
    categories: ["AI & Data", "Web Applications"],
    summary:
      "CyberCity scans a website for vulnerabilities and explains what to fix, in order of severity.",
    problem:
      "Most small teams learn about a security gap after someone uses it. Manual audits are thorough, but too slow to run often.",
    contribution:
      "We built the scanning service and dashboard with React and Node.js, packaged in Docker, with reports a non-specialist can act on.",
    features: [
      "Automated vulnerability scanning",
      "Severity-based risk scoring",
      "PDF reports",
      "Step-by-step remediation guidance",
    ],
    stack: ["React", "Node.js", "Docker"],
    href: "https://vulnerability-dun.vercel.app/",
    hrefLabel: "Open CyberCity",
    image: "/work/cybercity-audit.webp",
    imageAlt: "CyberCity security audit agent with a dark globe and a website address field",
    service: { label: "AI agents", href: "/services/ai/agents" },
    theme: { bg: "#110718", fg: "#F6EEFC", muted: "#B9A8C6", accent: "#B26BFF", line: "rgba(178,107,255,.28)" },
    featured: true,
  },
  {
    slug: "sigmantarian",
    name: "Sigmantarian",
    kind: "Crypto rewards and staking",
    categories: ["Blockchain", "Web Applications"],
    summary:
      "A blockchain affiliate platform with staking plans and rewards distributed by smart contract.",
    problem:
      "Affiliate rewards are hard to trust when the maths happens out of sight. The platform had to handle layered reward rules and show its work.",
    contribution:
      "We paired a React front end with a Node.js back end, and moved reward distribution into smart contracts.",
    features: [
      "Automated reward distribution",
      "Staking plans and packages",
      "On-chain transaction record",
      "Member accounts",
    ],
    stack: ["React", "Node.js", "Smart contracts", "Figma"],
    offlineNote: "The public site is currently offline.",
    image: "/work/sigmantarian.webp",
    imageAlt: "Sigmantarian home page with a stream of blue particles",
    service: { label: "DeFi development", href: "/services/blockchain/defi" },
    theme: { bg: "#050713", fg: "#EAF4FF", muted: "#9FB0C8", accent: "#27C4E8", line: "rgba(39,196,232,.26)" },
    featured: true,
  },
  {
    slug: "al-madinah-online",
    name: "Al-Madinah Online",
    kind: "Cambridge International online school",
    categories: ["Education", "Web Applications"],
    summary:
      "The website and learning environment for an online Cambridge International School, with IGCSE subjects alongside Islamic Studies and Arabic.",
    problem:
      "The school needed one place for prospective parents, enrolled students and teachers, without making any of them feel like an afterthought.",
    contribution:
      "We designed a custom WordPress theme and integrated a learning management system, so admissions and teaching live on the same site.",
    features: [
      "Learning management integration",
      "Parent, teacher and student access",
      "Trial lesson and registration flow",
      "Responsive design",
    ],
    stack: ["WordPress", "Custom theme", "LMS integration", "UI/UX design"],
    href: "https://almadinahonline.co.uk/",
    hrefLabel: "almadinahonline.co.uk",
    image: "/work/al-madinah-online.webp",
    imageAlt: "Al-Madinah Online home page introducing its online school",
    focus: "right top",
    detailImage: "/work/al-madinah-online-detail.webp",
    detailAlt: "Al-Madinah Online section on Cambridge education from home",
    mobileImage: "/work/al-madinah-online-mobile.webp",
    service: { label: "Web applications", href: "/services/saas/web" },
    theme: { bg: "#0A2A6B", fg: "#FFFFFF", muted: "#C4D3F2", accent: "#7DB4FF", line: "rgba(125,180,255,.34)" },
    featured: true,
  },
  {
    slug: "fgrf-foundation",
    name: "FGRF Foundation",
    kind: "Global relief charity",
    categories: ["Web Applications"],
    summary:
      "The website of Faizan Global Relief Foundation, covering its relief projects, departments and donations.",
    problem:
      "A charity has to earn trust quickly. Visitors want to see where help is going, and how to give, without searching for either.",
    contribution:
      "We built a clear, fast site around the foundation's projects, with a direct route to donating.",
    features: ["Donation flow", "Relief project listings", "Accessible page structure", "Responsive design"],
    stack: ["Next.js", "Stripe API", "Framer Motion", "Tailwind CSS"],
    href: "https://fgrf.org/",
    hrefLabel: "fgrf.org",
    image: "/work/fgrf-foundation.webp",
    imageAlt: "FGRF Foundation home page showing relief work and project totals",
    mobileImage: "/work/fgrf-foundation-mobile.webp",
    service: { label: "Web applications", href: "/services/saas/web" },
    theme: { bg: "#0F4C78", fg: "#FFFFFF", muted: "#CBE0EF", accent: "#6FDDD7", line: "rgba(255,255,255,.28)" },
    featured: false,
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
