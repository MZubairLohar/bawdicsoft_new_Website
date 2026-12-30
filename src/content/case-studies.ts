export type CaseStudy = {
  slug: string;
  sector: string;
  title: string;
  shortTitle: string;
  summary: string;
  client: string;
  clientContext: string;
  challenge: string;
  limitations: string[];
  solution: string;
  approach: { title: string; text: string }[];
  diagram: "team" | "modernise" | "automation" | "infrastructure";
  technologies: string[];
  results: { value?: string; label: string }[];
  takeaways: string[];
  service: { label: string; href: string };
};

/**
 * Published by BawdicSoft with the client names withheld.
 * Only outcomes stated in the original stories appear here.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "scaling-a-saas-platform",
    sector: "SaaS",
    title: "Scaling a SaaS platform with a dedicated engineering team",
    shortTitle: "Doubling release speed for a growing SaaS company",
    summary:
      "Customers were arriving faster than the in-house team could ship. A senior team joined their process and cleared the way.",
    client: "Confidential B2B SaaS company",
    clientContext: "US-based, around 200 employees",
    challenge:
      "The company was growing quickly, and its engineering team had become the bottleneck. It needed to deliver faster without giving up code quality or security.",
    limitations: [
      "Not enough engineering capacity",
      "Feature releases slipping",
      "Rising pressure on the in-house team",
      "Senior engineers hard to hire quickly",
    ],
    solution:
      "We placed a dedicated team of senior full-stack engineers inside the client's own process, using their stack, their sprint rhythm and their review standards.",
    approach: [
      { title: "Match the stack", text: "Senior full-stack engineers were chosen to fit the technology already in use." },
      { title: "Join the rhythm", text: "Sprint planning and weekly reporting ran inside the client's agile process." },
      { title: "Hold the standard", text: "Code review and QA followed the client's enterprise requirements." },
      { title: "Stay close", text: "The team worked directly with product and engineering leads." },
    ],
    diagram: "team",
    technologies: ["Full-stack engineering", "Agile delivery", "Code review", "Quality assurance"],
    results: [
      { value: "2×", label: "feature release velocity" },
      { value: "40%", label: "smaller development backlog" },
      { label: "The in-house team returned to core architecture and roadmap" },
      { label: "Lower development cost than hiring locally" },
    ],
    takeaways: [
      "Extra engineers help only when they adopt the existing standards.",
      "Weekly reporting keeps an extended team visible to everyone.",
      "Freeing the core team is as valuable as the features shipped.",
    ],
    service: { label: "Web applications", href: "/services/saas/web" },
  },
  {
    slug: "modernizing-a-fintech-platform",
    sector: "FinTech",
    title: "Modernizing a legacy platform for a FinTech company",
    shortTitle: "Rebuilding a FinTech platform while it stayed live",
    summary:
      "A platform that slowed down at peak hours became modular, tested and faster, without interrupting operations.",
    client: "Confidential financial technology provider",
    clientContext: "Middle East",
    challenge:
      "The platform struggled at its busiest moments. The client needed a modern, secure architecture, and live operations could not stop while it was built.",
    limitations: [
      "Poor scalability at peak usage",
      "Slow transaction processing",
      "Rising maintenance costs",
      "Security and compliance concerns",
    ],
    solution:
      "We assessed the whole system first, then replaced it in parts. Legacy components became modular services, with automated tests and a delivery pipeline protecting each step.",
    approach: [
      { title: "Assess", text: "A full architecture and risk assessment set the order of work." },
      { title: "Separate", text: "Legacy components were refactored into modular services." },
      { title: "Strengthen", text: "Performance work and security practices were applied service by service." },
      { title: "Automate", text: "Automated testing and CI/CD made each release repeatable." },
    ],
    diagram: "modernise",
    technologies: ["Architecture assessment", "Modular services", "Automated testing", "CI/CD"],
    results: [
      { value: "45%", label: "better system performance" },
      { value: "70%", label: "fewer production incidents" },
      { label: "Stronger security for sensitive financial data" },
      { label: "Ready for future growth and integrations" },
    ],
    takeaways: [
      "Replacing a live system in parts is safer than one large switch.",
      "A risk assessment decides what to touch first.",
      "Automated tests are what make steady change possible.",
    ],
    service: { label: "Web applications", href: "/services/saas/web" },
  },
  {
    slug: "ai-automation-for-operations",
    sector: "SaaS and operations",
    title: "AI automation to reduce operational costs",
    shortTitle: "Halving manual processing with AI automation",
    summary:
      "Data processing, reporting and customer operations ran on manual work. Automation took the repetitive part.",
    client: "Confidential operations platform",
    clientContext: "Around 150 employees",
    challenge:
      "Core operations depended on people moving and checking data by hand. The work was slow, expensive and easy to get wrong.",
    limitations: [
      "Manual data processing",
      "Internal reports assembled by hand",
      "Customer operations full of repeated steps",
      "Errors and inconsistent output",
    ],
    solution:
      "We designed AI workflows around how the team already worked, connected them to existing tools, and kept monitoring in place so results could be trusted.",
    approach: [
      { title: "Map the work", text: "We identified the repeated steps in processing, reporting and operations." },
      { title: "Classify", text: "Incoming data is sorted and processed automatically." },
      { title: "Connect", text: "Workflows link to the systems the client already used." },
      { title: "Watch", text: "Monitoring tracks performance and catches drift." },
    ],
    diagram: "automation",
    technologies: ["AI automation", "Data classification", "System integration", "Monitoring"],
    results: [
      { value: "30%+", label: "lower operational costs" },
      { value: "50%+", label: "less manual processing time" },
      { label: "More accurate and consistent reporting" },
      { label: "Teams freed for higher-value work" },
    ],
    takeaways: [
      "Automate the steps people repeat, not the decisions they own.",
      "Fitting existing tools beats replacing them.",
      "Monitoring is part of the product, not an extra.",
    ],
    service: { label: "AI agents", href: "/services/ai/agents" },
  },
  {
    slug: "blockchain-infrastructure-for-digital-assets",
    sector: "FinTech and digital assets",
    title: "Secure blockchain infrastructure for a digital asset platform",
    shortTitle: "Audit-ready infrastructure for digital assets",
    summary:
      "A stealth Web3 company needed foundations it could commercialise: contracts, back end, monitoring and documentation.",
    client: "Stealth Web3 infrastructure company",
    clientContext: "Europe",
    challenge:
      "The client needed infrastructure for digital asset transactions that was secure, could scale, and could be maintained for years with regulation in mind.",
    limitations: [
      "High demands on system integrity",
      "Smart contract security from day one",
      "Long-term maintainability",
      "Awareness of regulatory expectations",
    ],
    solution:
      "We delivered a distributed system designed for failure as well as success: audit-ready contracts, a connected back end, and logging and recovery built in.",
    approach: [
      { title: "Contracts", text: "Smart contracts were structured so an auditor could follow them." },
      { title: "Back end", text: "Services were integrated with the blockchain infrastructure." },
      { title: "Observability", text: "Monitoring, logging and failure handling covered the whole path." },
      { title: "Documentation", text: "Clear documentation supports long-term maintenance." },
    ],
    diagram: "infrastructure",
    technologies: ["Smart contracts", "Distributed systems", "Monitoring and logging", "Web3 infrastructure"],
    results: [
      { value: "Zero", label: "critical security incidents reported" },
      { label: "Secure, reliable transaction processing" },
      { label: "Scaled smoothly as usage increased" },
      { label: "The client could move towards commercialisation" },
    ],
    takeaways: [
      "Audit readiness starts with structure, not with the audit.",
      "Failure handling deserves as much design as the happy path.",
      "Documentation is what makes infrastructure transferable.",
    ],
    service: { label: "Smart contracts", href: "/services/blockchain/contracts" },
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
