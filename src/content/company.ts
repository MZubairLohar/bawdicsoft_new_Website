export const SITE_URL = "https://www.bawdicsoft.com";

export const company = {
  name: "BawdicSoft",
  legalName: "BawdicSoft LLC Pvt. Ltd.",
  founded: 2018,
  description:
    "BawdicSoft is a product engineering company. We design and build AI systems, blockchain platforms and SaaS products for founders and businesses worldwide.",
  email: "info@bawdicsoft.com",
  phone: "+92 317 8866631",
  phoneHref: "tel:+923178866631",
  city: "Karachi, Pakistan",
  whatsapp:
    "https://wa.me/923178866631?text=" +
    encodeURIComponent("Hi BawdicSoft, I'd like to discuss a project"),
  bookingUrl: "https://cal.com/bawdic-soft-cak93o/30min",
  responseTime: "We usually reply within one business day.",
} as const;

export const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/bawdicsoft" },
  { name: "X", href: "https://twitter.com/BawdicSoft" },
  { name: "Facebook", href: "https://www.facebook.com/BawdicSoftPvtLtd" },
] as const;

export const promises = [
  "Fixed quote before development",
  "Weekly demos you can click through",
  "Working hours that overlap with the US",
] as const;

/** Figures already published by BawdicSoft. See REDESIGN_AUDIT.md, section 4. */
export const stats = [
  { value: 100, suffix: "+", label: "clients served" },
  { value: 15, suffix: "+", label: "countries" },
  { value: 22, suffix: "+", label: "people on the team" },
  { value: 2018, suffix: "", label: "founded in Karachi", plain: true },
] as const;

export type Client = {
  name: string;
  project: string;
  photo?: string;
  linkedin?: string;
  projectHref?: string;
  /** Add only a real, approved quote. The layout shows it when present. */
  quote?: string;
};

export const clients: Client[] = [
  {
    name: "Martin Mobarak",
    project: "Agua",
    photo: "/people/martin-mobarak-enhanced.webp",
    linkedin: "https://www.linkedin.com/in/martin-mobarak-b8b41033/",
    projectHref: "/portfolio/agua-coin",
  },
  {
    name: "Robert Douglas Scott",
    project: "HoloVox",
    photo: "/people/robert-douglas-scott-enhanced.webp",
    linkedin: "https://www.linkedin.com/in/robert-douglas-scott-a0919134/",
    projectHref: "/portfolio/holovox",
  },
  {
    name: "Vincent Esposito",
    project: "Stock analysis",
    photo: "/people/vincent-esposito-enhanced.webp",
    linkedin: "https://www.linkedin.com/in/vincent-esposito-aif%C2%AE-2213734/",
  },
  {
    name: "Jaedin Falcone",
    project: "AI stock analysis",
    photo: "/people/jaedin-falcone-enhanced.webp",
    linkedin: "https://www.linkedin.com/in/jaedin-falcone-528606152/",
  },
  { name: "Nick Zaryaki", project: "Stock analysis" },
  { name: "Elvis de Oleo", project: "Smart contract infrastructure" },
];

export const leaders = [
  {
    name: "Syed Bilal Hashmi",
    role: "CEO",
    photo: "/people/syed-bilal-hashmi-enhanced.webp",
    quote:
      "We blend bold vision with practical software solutions to transform complex challenges into clear competitive advantages.",
    text: "Since 2018, BawdicSoft has been the navigator for businesses in the digital age. Our purpose is to be the catalyst that turns our clients' potential into measurable progress.",
  },
  {
    name: "Muhammad Zubair",
    role: "Director",
    photo: "/people/muhammad-zubair-enhanced.webp",
    quote:
      "Excellence isn't about the size of the investment, but the intelligence of the execution.",
    text: "We run a tight ship, with streamlined processes and a lean team. Our goal is to master the balance of perfection on a budget, and make robust solutions accessible to every client.",
  },
] as const;

/** Each stage answers a common worry with something the client receives. */
export const processStages = [
  {
    name: "Discovery",
    worry: "They built the wrong thing.",
    summary: "Understand the business before the software.",
    detail: "We start with your users and your revenue model. If the idea has a weak spot, you hear about it here.",
    sheet: "Questions we answer together",
    rows: [
      ["Who", "Who has this problem badly enough to pay?"],
      ["Today", "What do they use now, and what annoys them?"],
      ["Proof", "What is the smallest thing that would show it works?"],
      ["Risk", "Which assumption could sink the idea?"],
    ],
  },
  {
    name: "Strategy and scope",
    worry: "The budget never stopped growing.",
    summary: "Agree what gets built, when, and for how much.",
    detail: "Everything is written down before development starts, in words you can check without an engineer.",
    sheet: "Your quote",
    rows: [
      ["Scope", "Each feature, in plain words"],
      ["Timeline", "Stages with dates, approved by you"],
      ["Price", "One fixed number"],
      ["Changes", "Discussed before any work on them starts"],
    ],
  },
  {
    name: "Engineering",
    worry: "The launch date kept moving.",
    summary: "Build in short cycles you can see.",
    detail: "You see working software every week, so a delay cannot hide for months.",
    sheet: "Weekly demos",
    rows: [
      ["Week 1", "Sign-in works. You try it on your phone."],
      ["Week 2", "First orders can be created."],
      ["Week 3", "Payments run in test mode."],
      ["Week 4", "Your notes from week 3 are in the build."],
    ],
  },
  {
    name: "Testing",
    worry: "Security was left until the end.",
    summary: "Find the problems before your users do.",
    detail: "Peer review runs through the whole build. Before launch we check function, security and speed together.",
    sheet: "Before any release",
    rows: [
      ["Review", "Another engineer reads the change"],
      ["Access", "Roles and permissions are checked"],
      ["Tests", "Automated and manual tests pass"],
      ["Release", "Deployment is controlled and repeatable"],
    ],
  },
  {
    name: "Launch",
    worry: "Nobody could say whether we were ready.",
    summary: "Go live with a plan.",
    detail: "We handle the technical side of launch day and stay close while the first users arrive.",
    sheet: "Launch day",
    rows: [
      ["Hosting", "Set up and monitored"],
      ["Stores", "App submission handled, where it applies"],
      ["Go live", "Deployed at a time you choose"],
      ["Contact", "One named person to call"],
    ],
  },
  {
    name: "Growth and support",
    worry: "They disappeared after launch.",
    summary: "Keep improving what you shipped.",
    detail: "Products change once people use them. We stay on as a technical partner who knows the codebase.",
    sheet: "After launch",
    rows: [
      ["Fixes", "Problems found by real users are resolved"],
      ["Features", "New ideas are scoped the same way"],
      ["Scale", "Infrastructure keeps pace with demand"],
      ["Handover", "Your own team can take over at any point"],
    ],
  },
] as const;

export const techGroups = [
  {
    name: "Product and web",
    disciplines: ["ai", "blockchain", "saas"],
    items: ["Next.js", "React", "TypeScript", "Node.js", "Tailwind CSS", "WordPress", "Shopify", "Figma"],
  },
  {
    name: "AI and data",
    disciplines: ["ai", "saas"],
    items: ["Python", "TensorFlow", "LangChain", "OpenAI API", "Gemini API", "FastAPI", "Pandas", "NumPy"],
  },
  {
    name: "Blockchain",
    disciplines: ["blockchain"],
    items: ["Solidity", "Ethereum", "Hardhat", "Ethers.js", "Web3.js", "MetaMask", "IPFS"],
  },
  {
    name: "Data and infrastructure",
    disciplines: ["ai", "blockchain", "saas"],
    items: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Supabase", "Firebase", "Docker", "CI/CD", "Stripe API"],
  },
] as const;
