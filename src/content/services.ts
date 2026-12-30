export type DisciplineId = "ai" | "blockchain" | "saas";

export type SectionId =
  | "applications"
  | "problems"
  | "capabilities"
  | "approach"
  | "project"
  | "faq";

export type Service = {
  discipline: DisciplineId;
  slug: string;
  name: string;
  menu: string;
  headline: string;
  intro: string;
  bestFor: string;
  included: string[];
  applications: { title: string; text: string }[];
  problems: { before: string; after: string }[];
  capabilities: { title: string; items: string[] }[];
  approach: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  related: string[];
  /** Order of the middle sections. Each page tells its story differently. */
  order: SectionId[];
  heroLayout: "beside" | "below" | "bleed";
  cta: string;
  metaTitle: string;
  metaDescription: string;
};

export type Discipline = {
  id: DisciplineId;
  name: string;
  short: string;
  line: string;
  description: string;
  outcome: string;
  problems: string[];
  idealFor: string;
  stack: string[];
  projects: string[];
};

export const disciplines: Discipline[] = [
  {
    id: "ai",
    name: "AI and intelligent automation",
    short: "Artificial intelligence",
    line: "Put models to work on real workflows.",
    description:
      "Support, sales operations, document handling and search. We build AI into the way your team already works, and make it clear when a person should step in.",
    outcome: "Fewer manual hours, faster answers for customers, and AI features that set your product apart.",
    problems: [
      "Your team answers the same questions every day",
      "Leads go cold before anyone replies",
      "Knowledge is buried in documents nobody searches",
    ],
    idealFor: "Founders adding AI to a product, and teams losing hours to repetitive work.",
    stack: ["Python", "LangChain", "OpenAI API", "Gemini API", "TensorFlow", "FastAPI"],
    projects: ["deep-trace", "holovox", "cybercity"],
  },
  {
    id: "blockchain",
    name: "Blockchain and Web3",
    short: "Blockchain and Web3",
    line: "On-chain systems that move real value.",
    description:
      "Tokens, DeFi platforms, wallets and the contracts underneath them. Built with tests, prepared for audit, and wrapped in an interface people can follow.",
    outcome: "Contracts ready for audit and deployment, transparent logic, and Web3 products users can trust.",
    problems: [
      "Token rules exist in a slide, not in code",
      "Users abandon the flow at the wallet step",
      "One contract mistake could cost everything",
    ],
    idealFor: "Founders launching a token, and fintech teams moving money on-chain.",
    stack: ["Solidity", "Ethereum", "Hardhat", "Ethers.js", "Web3.js", "IPFS"],
    projects: ["agua-coin", "sigmantarian"],
  },
  {
    id: "saas",
    name: "SaaS and product engineering",
    short: "SaaS and products",
    line: "From the first release to the thousandth customer.",
    description:
      "MVPs, web and mobile apps, and the dashboards that run them. We start with the smallest product that proves your idea and keep the codebase ready to grow.",
    outcome: "A launch-ready product on a fixed quote, and real user feedback sooner.",
    problems: [
      "You have the idea but no engineering team",
      "Every estimate you receive is open-ended",
      "Your business runs on spreadsheets that no longer fit",
    ],
    idealFor: "Founders validating an idea, and businesses replacing manual systems.",
    stack: ["Next.js", "React", "Node.js", "PostgreSQL", "MongoDB", "Stripe API"],
    projects: ["hashfor", "al-madinah-online"],
  },
];

export const services: Service[] = [
  /* ---------------------------------------------------------------- AI */
  {
    discipline: "ai",
    slug: "custom",
    name: "Custom AI products",
    menu: "AI built around your idea and your data",
    headline: "An AI product built around your idea, not a template.",
    intro:
      "We take an idea from scoping to a working AI product, including the model choices, the data and the interface people use.",
    bestFor: "Founders adding AI to a new or existing product.",
    included: [
      "Scoping and AI feasibility check",
      "Integration with the leading model providers",
      "Answers grounded in your own documents and data",
      "Admin screen and usage tracking",
    ],
    applications: [
      { title: "Document assistants", text: "Ask a question across contracts, policies or manuals, and see which page the answer came from." },
      { title: "Research and analysis tools", text: "Collect information from many sources and present it in a form people can check." },
      { title: "AI features in an existing product", text: "Drafting, summarising or search, added where your users already work." },
      { title: "Internal copilots", text: "A private assistant that knows your processes and respects who may see what." },
    ],
    problems: [
      { before: "A demo that impresses once, then gives wrong answers in use", after: "Answers tied to your sources, with the reference shown" },
      { before: "No idea what each request costs", after: "Usage tracking from the first release" },
      { before: "Locked in to one model provider", after: "A design that lets you change models later" },
    ],
    capabilities: [
      { title: "Models", items: ["Provider comparison", "Prompt and tool design", "Fallback behaviour"] },
      { title: "Your data", items: ["Document ingestion", "Semantic search", "Access rules"] },
      { title: "The product", items: ["Interface design", "Accounts and roles", "Admin and usage views"] },
    ],
    approach: [
      { title: "Check it is possible", text: "We test the hardest part of the idea on real examples before you commit to a build." },
      { title: "Choose the model", text: "Quality, speed and running cost are compared on your own data." },
      { title: "Build the product around it", text: "Interface, accounts, data pipeline and admin screen, shown weekly." },
      { title: "Measure and tune", text: "Usage and answer quality guide what we improve after launch." },
    ],
    faqs: [
      { q: "Do I need my own AI model?", a: "Usually not. Most products work well on an existing model combined with your data and careful design. If a custom model is worth it, we explain why before you pay for one." },
      { q: "Will my data be used to train someone else's model?", a: "We review each provider's data terms with you during scoping and choose a setup that fits your requirements. Every project is covered by an NDA." },
      { q: "What if AI is the wrong tool for my idea?", a: "We tell you. The feasibility check comes first so you find out early, not after a build." },
      { q: "Can you add AI to a product we already have?", a: "Yes. We can work with your codebase and your team, or build the AI part as a separate service your product calls." },
    ],
    related: ["holovox", "deep-trace"],
    order: ["applications", "problems", "capabilities", "project", "approach", "faq"],
    heroLayout: "beside",
    cta: "Tell us what the AI should do",
    metaTitle: "Custom AI Product Development",
    metaDescription:
      "Custom AI products from feasibility check to launch: model integration, answers grounded in your data, and an interface people use. Fixed quote before development.",
  },
  {
    discipline: "ai",
    slug: "agents",
    name: "AI agents",
    menu: "Agents that qualify, answer and follow up",
    headline: "Agents that do the repetitive work, and know when to ask.",
    intro:
      "Agents that talk to customers, qualify leads and run routine tasks, with a clean handoff to your team.",
    bestFor: "Teams that lose time to sales follow-up and support.",
    included: [
      "Lead capture and qualification",
      "Support answers from your knowledge base",
      "Connections to CRM, email and WhatsApp",
      "Human handoff when the agent is unsure",
    ],
    applications: [
      { title: "Lead qualification", text: "Reply to a new enquiry, ask the questions your sales team asks, and update the CRM." },
      { title: "First-line support", text: "Resolve common questions from your knowledge base and route the rest with full context." },
      { title: "Back-office tasks", text: "Read incoming documents, extract the fields you need and file them in the right place." },
      { title: "Monitoring and audits", text: "Check a system on a schedule and report only what needs attention." },
    ],
    problems: [
      { before: "Enquiries wait until someone is free", after: "Every enquiry gets a considered first reply" },
      { before: "Copying details between tools by hand", after: "The agent updates your CRM and tells you what it did" },
      { before: "Automation that guesses when it does not know", after: "Clear limits, and a person brought in at the right moment" },
    ],
    capabilities: [
      { title: "Decide", items: ["Task planning", "Business rules", "Confidence limits"] },
      { title: "Act", items: ["CRM and email tools", "WhatsApp", "Internal APIs"] },
      { title: "Stay accountable", items: ["Activity log", "Approval steps", "Human handoff"] },
    ],
    approach: [
      { title: "Follow the work", text: "We watch how the task is done today and note where judgement is needed." },
      { title: "Set the limits", text: "You decide what the agent may do alone, and what always needs a person." },
      { title: "Run alongside your team", text: "The agent drafts first. Your team approves until you trust it with more." },
      { title: "Hand over gradually", text: "Permissions widen as the activity log shows it is ready." },
    ],
    faqs: [
      { q: "How is an agent different from a chatbot?", a: "A chatbot answers. An agent also acts: it can look up a record, update your CRM or book a call, within the limits you set." },
      { q: "What happens when it gets something wrong?", a: "Each action is logged, sensitive actions can require approval, and unsure cases go to a person. We design those rules with you before launch." },
      { q: "Which tools can it connect to?", a: "CRM, email and WhatsApp are common starting points. If a system has an API, we can usually connect to it." },
      { q: "Will it replace my team?", a: "The aim is to remove the repeated steps so your team spends its time on conversations and decisions that need a person." },
    ],
    related: ["cybercity"],
    order: ["problems", "applications", "approach", "capabilities", "project", "faq"],
    heroLayout: "below",
    cta: "Describe the task you want off your desk",
    metaTitle: "AI Agent Development and Workflow Automation",
    metaDescription:
      "AI agents that qualify leads, answer support questions and update your tools, with approval steps and human handoff. Built by BawdicSoft on a fixed quote.",
  },
  {
    discipline: "ai",
    slug: "chat",
    name: "Chat and voice assistants",
    menu: "Conversations on web, WhatsApp and voice",
    headline: "Assistants people will actually talk to.",
    intro:
      "Website and messaging chatbots, plus real-time voice for products where talking beats typing.",
    bestFor: "Products that need guided conversations or coaching.",
    included: [
      "Website and WhatsApp chatbots",
      "Real-time voice conversations",
      "Multiple languages",
      "Transcripts and summaries",
    ],
    applications: [
      { title: "Website assistants", text: "Answer product questions and guide visitors to the right next step." },
      { title: "WhatsApp service", text: "Meet customers in the app they already use, with the same knowledge behind it." },
      { title: "Voice coaching", text: "Real-time spoken conversations for practice, training and live support." },
      { title: "Call notes", text: "Transcripts and summaries that arrive when the call ends." },
    ],
    problems: [
      { before: "A bot that traps people in menus", after: "Open conversation, with a way out to a person" },
      { before: "Long pauses that make voice feel broken", after: "A voice pipeline designed around response time" },
      { before: "Conversations that vanish when they end", after: "Transcripts and summaries your team can use" },
    ],
    capabilities: [
      { title: "Conversation", items: ["Tone and persona", "Guided flows", "Language switching"] },
      { title: "Voice", items: ["Speech to text", "Text to speech", "Interruption handling"] },
      { title: "After the call", items: ["Transcripts", "Summaries", "CRM updates"] },
    ],
    approach: [
      { title: "Write the conversation", text: "We script real exchanges with you before any code, including the awkward ones." },
      { title: "Ground the answers", text: "The assistant learns from your content and says so when it does not know." },
      { title: "Test by talking", text: "Weekly demos are live conversations. You try to break it." },
      { title: "Launch and listen", text: "Transcripts show what people ask for, and what to improve next." },
    ],
    faqs: [
      { q: "Can one assistant cover both the website and WhatsApp?", a: "Yes. Both can share the same knowledge and rules, with the wording adjusted for each channel." },
      { q: "How natural does voice sound?", a: "Current voice models are convincing. What usually breaks the illusion is delay, so we design the whole path around response time and let you judge it in a demo." },
      { q: "Which languages do you support?", a: "That depends on the models chosen. We test your languages with real phrases during scoping before promising quality." },
      { q: "Can a person take over a chat?", a: "Yes. We build the handoff so your team sees the full conversation and the customer never repeats themselves." },
    ],
    related: ["holovox"],
    order: ["applications", "project", "problems", "approach", "capabilities", "faq"],
    heroLayout: "beside",
    cta: "Tell us who will be talking to it",
    metaTitle: "Chatbot and Voice Assistant Development",
    metaDescription:
      "Website and WhatsApp chatbots and real-time voice assistants, with multiple languages, transcripts and a clean handoff to your team.",
  },
  {
    discipline: "ai",
    slug: "ml-nlp",
    name: "Machine learning and NLP",
    menu: "Models that sort, score and search your data",
    headline: "Models that make sense of your data.",
    intro:
      "Practical machine learning and language processing, built into your product and its data pipeline.",
    bestFor: "Products with a lot of text or user data.",
    included: [
      "Text classification and summaries",
      "Semantic search",
      "Scoring and recommendation models",
      "Data pipelines and monitoring",
    ],
    applications: [
      { title: "Sorting text at volume", text: "Label tickets, reviews or documents as they arrive, using your categories." },
      { title: "Search by meaning", text: "Find the right record even when the words do not match." },
      { title: "Scoring", text: "Rank leads, listings or risks so people look at the right ones first." },
      { title: "Content analysis", text: "Detect patterns in text, images or video that people cannot check one by one." },
    ],
    problems: [
      { before: "Data collected for years and never used", after: "A pipeline that turns it into a decision or a feature" },
      { before: "Search that needs the exact word", after: "Results that match what the person meant" },
      { before: "A model that was accurate once", after: "Monitoring that shows when it needs retraining" },
    ],
    capabilities: [
      { title: "Language", items: ["Classification", "Summaries", "Entity extraction"] },
      { title: "Prediction", items: ["Scoring", "Recommendations", "Anomaly detection"] },
      { title: "Operations", items: ["Data pipelines", "Evaluation sets", "Monitoring"] },
    ],
    approach: [
      { title: "Look at the data", text: "Quality, quantity and gaps decide what is realistic. We start there." },
      { title: "Set a baseline", text: "A simple method first, so any model has to earn its place." },
      { title: "Train and evaluate", text: "Results are measured on examples the model has never seen." },
      { title: "Put it in the product", text: "The model ships behind an API with monitoring attached." },
    ],
    faqs: [
      { q: "How much data do we need?", a: "Less than most people expect for language tasks, since we can build on pretrained models. We review a sample and give you a straight answer." },
      { q: "How do we know the model is good enough?", a: "We agree the measure before training, then test on examples it has not seen. You see where it fails as well as where it works." },
      { q: "Can it run on our own infrastructure?", a: "Often, yes. It depends on the model size and your hosting, which we settle during scoping." },
      { q: "What about computer vision?", a: "We have built image and video analysis, including DeepTrace, which detects machine-made content across text, images and video." },
    ],
    related: ["deep-trace"],
    order: ["capabilities", "applications", "project", "approach", "problems", "faq"],
    heroLayout: "bleed",
    cta: "Tell us what your data should answer",
    metaTitle: "Machine Learning and NLP Development",
    metaDescription:
      "Text classification, semantic search, scoring and recommendation models, delivered inside your product with data pipelines and monitoring.",
  },

  /* -------------------------------------------------------- Blockchain */
  {
    discipline: "blockchain",
    slug: "token",
    name: "Token development",
    menu: "Tokens, supply rules and DAO voting",
    headline: "Launch a token, and the community that governs it.",
    intro:
      "Token design, smart contracts and DAO voting, built and tested as one system.",
    bestFor: "Founders launching a token or a community-owned project.",
    included: [
      "Token design and supply rules",
      "Smart contracts for the token and treasury",
      "DAO voting and proposals",
      "Launch support",
    ],
    applications: [
      { title: "Asset-backed tokens", text: "Tokens tied to a real reserve, with live pricing and a clear mint and redeem process." },
      { title: "Governance tokens", text: "Voting rights, proposals and treasury decisions made by holders." },
      { title: "Utility tokens", text: "Access, rewards or payment inside a product people already use." },
      { title: "NFTs and memberships", text: "Unique assets for ownership, tickets or community access." },
    ],
    problems: [
      { before: "Supply rules written in a slide deck", after: "Rules enforced by a tested contract" },
      { before: "A team wallet that holders must simply trust", after: "Vesting and treasury limits anyone can verify" },
      { before: "A vote with no effect", after: "Proposals that execute what holders decide" },
    ],
    capabilities: [
      { title: "Token", items: ["Supply and allocation", "Vesting schedules", "Mint and burn rules"] },
      { title: "Governance", items: ["Proposals", "Voting", "Treasury control"] },
      { title: "Launch", items: ["Deployment scripts", "Holder interface", "Contract verification"] },
    ],
    approach: [
      { title: "Model the supply", text: "Who holds what, and when it unlocks, is worked out on paper first." },
      { title: "Write the contracts", text: "Token, vesting and treasury are built together so the rules agree." },
      { title: "Test the edges", text: "Automated tests cover the cases that cause losses, not only the normal path." },
      { title: "Launch in the open", text: "Contracts are verified on the explorer so holders can read them." },
    ],
    faqs: [
      { q: "Which blockchain should we use?", a: "It depends on fees, your users' wallets and the tools you need. We compare the options for your case during scoping. Ethereum and compatible chains are the most common start." },
      { q: "Do you handle legal and regulatory questions?", a: "No. We build the technology and can work with your legal adviser. Get advice in the countries where you plan to launch." },
      { q: "Will the contracts be audited?", a: "We write automated tests and prepare the code for an independent audit. The audit itself should come from a separate firm." },
      { q: "Can we change the rules after launch?", a: "Only if the contract is designed for it. We explain the trade-off between flexibility and trust, and you decide which rules are permanent." },
    ],
    related: ["agua-coin"],
    order: ["applications", "project", "problems", "capabilities", "approach", "faq"],
    heroLayout: "beside",
    cta: "Tell us what the token is for",
    metaTitle: "Token Development and DAO Governance",
    metaDescription:
      "Token design, smart contracts, vesting, treasury and DAO voting built and tested as one system. See AGUA, a precious-metal token platform we built.",
  },
  {
    discipline: "blockchain",
    slug: "defi",
    name: "DeFi development",
    menu: "Staking, swaps and dashboards",
    headline: "DeFi with a front end people can follow.",
    intro:
      "Staking, yield and swap platforms, with the dashboards your users need to trust them.",
    bestFor: "Teams building financial products on-chain.",
    included: [
      "Staking and reward contracts",
      "Swap and liquidity interfaces",
      "User and admin dashboards",
      "Testing before launch",
    ],
    applications: [
      { title: "Staking platforms", text: "Lock periods, reward rules and a clear view of what each user has earned." },
      { title: "Swap interfaces", text: "Exchange tokens with price, fee and slippage shown before signing." },
      { title: "Liquidity tools", text: "Deposits, shares and withdrawals explained in plain numbers." },
      { title: "Protocol dashboards", text: "Balances, activity and controls for the people running it." },
    ],
    problems: [
      { before: "Users sign a transaction they do not understand", after: "Amounts, fees and outcomes shown first" },
      { before: "Reward maths nobody can check", after: "Formulas in the contract, repeated in the interface" },
      { before: "The team learns about trouble from users", after: "Admin views and monitoring from day one" },
    ],
    capabilities: [
      { title: "Contracts", items: ["Staking pools", "Reward distribution", "Emergency controls"] },
      { title: "Interface", items: ["Wallet connection", "Transaction previews", "Position tracking"] },
      { title: "Operations", items: ["Admin dashboard", "Event indexing", "Monitoring"] },
    ],
    approach: [
      { title: "Define the economics", text: "Rewards have to come from somewhere. We work through the numbers with you first." },
      { title: "Build contract and interface together", text: "Each function gets a screen that explains it." },
      { title: "Simulate", text: "Deposits, withdrawals and stress cases run on a test network." },
      { title: "Launch with limits", text: "Caps and controls stay in place while real usage grows." },
    ],
    faqs: [
      { q: "Can you build on an existing protocol?", a: "Yes. Integrating a proven protocol is often safer and quicker than writing your own. We recommend it when it fits." },
      { q: "How do you reduce the risk of a contract failure?", a: "Tested code, peer review, launch limits, emergency controls and preparation for an independent audit. No team can remove the risk completely." },
      { q: "Do you help set reward rates?", a: "We model how your rules behave over time so you can see the effect. The financial decisions stay with you and your advisers." },
      { q: "Can users see their history?", a: "Yes. We index contract events so positions, rewards and transactions load quickly in the dashboard." },
    ],
    related: ["sigmantarian"],
    order: ["problems", "capabilities", "applications", "project", "approach", "faq"],
    heroLayout: "beside",
    cta: "Walk us through your protocol",
    metaTitle: "DeFi and Staking Platform Development",
    metaDescription:
      "Staking, swap and liquidity platforms with clear transaction previews, user dashboards and admin controls. Tested before launch and prepared for audit.",
  },
  {
    discipline: "blockchain",
    slug: "wallet",
    name: "Wallets and payments",
    menu: "Transfers, settlement and payment APIs",
    headline: "Payments that settle on-chain and make sense on screen.",
    intro:
      "Wallet features, transfers and settlement flows, connected to the rest of your product.",
    bestFor: "Fintech and remittance founders.",
    included: [
      "Wallet creation and connection",
      "Transfers and payment flows",
      "Settlement and reconciliation views",
      "Payments API for your app",
    ],
    applications: [
      { title: "In-app wallets", text: "Give users a wallet without asking them to become blockchain experts." },
      { title: "Cross-border transfers", text: "Send value between countries with status the customer can follow." },
      { title: "Merchant payments", text: "Accept digital assets and see each payment matched to an order." },
      { title: "Treasury tools", text: "Shared control over company funds, with approvals and limits." },
    ],
    problems: [
      { before: "“Where is my money?” in the support inbox", after: "A status for each step of the transfer" },
      { before: "Matching payments by hand", after: "Reconciliation that links each transaction to a record" },
      { before: "One lost key, one lost account", after: "Recovery options chosen to fit your users" },
    ],
    capabilities: [
      { title: "Wallet", items: ["Creation and connection", "Multi-signature", "Recovery options"] },
      { title: "Payments", items: ["Transfer states", "Fee estimates", "Retries"] },
      { title: "Finance", items: ["Settlement views", "Reconciliation", "Exports"] },
    ],
    approach: [
      { title: "Trace the money", text: "We map each step a payment takes, including the ones that can fail." },
      { title: "Choose the custody model", text: "Who holds the keys shapes everything else. We explain the options in plain terms." },
      { title: "Build the unhappy path", text: "Delays, retries and partial failures are designed, not discovered." },
      { title: "Reconcile", text: "Your finance team gets a view that matches the chain." },
    ],
    faqs: [
      { q: "Should our wallet be custodial or non-custodial?", a: "Custodial is easier for users and brings more responsibility for you. Non-custodial gives users control and asks more of them. We help you choose based on your customers and obligations." },
      { q: "Can we connect this to our existing app?", a: "Yes. We can provide a payments API that your current product calls." },
      { q: "Do users need cryptocurrency to pay network fees?", a: "Not always. Some designs let your product cover or hide those fees. We check what your chosen network supports." },
      { q: "Do you cover licensing?", a: "No. Payments are regulated in most countries, so work with a legal adviser. We build to the requirements they give you." },
    ],
    related: ["agua-coin"],
    order: ["approach", "applications", "problems", "capabilities", "project", "faq"],
    heroLayout: "below",
    cta: "Show us how the money should move",
    metaTitle: "Crypto Wallet and Payment Development",
    metaDescription:
      "Wallets, transfers, settlement and reconciliation for fintech and remittance products, with a payments API for your existing app.",
  },
  {
    discipline: "blockchain",
    slug: "contracts",
    name: "Smart contracts",
    menu: "Written, tested and ready for audit",
    headline: "Smart contracts written, tested and ready for audit.",
    intro:
      "Contracts built with automated tests and a deployment plan, prepared for an independent audit.",
    bestFor: "Any project that puts logic or funds on-chain.",
    included: [
      "Contract development",
      "Automated testing",
      "Deployment scripts",
      "Audit preparation",
    ],
    applications: [
      { title: "Escrow and agreements", text: "Release funds when agreed conditions are met, without a middleman." },
      { title: "Token and treasury logic", text: "Supply, vesting and spending rules that cannot be quietly changed." },
      { title: "Marketplaces", text: "Listings, sales and royalties settled in one transaction." },
      { title: "Existing contract review", text: "A second pair of eyes on code you already have, before an audit." },
    ],
    problems: [
      { before: "Code that works in the demo", after: "Tests for the cases an attacker would try" },
      { before: "A deployment nobody can repeat", after: "Scripts that produce the same result each time" },
      { before: "An audit that starts with confusion", after: "Documented code an auditor can follow" },
    ],
    capabilities: [
      { title: "Development", items: ["Solidity", "Access control", "Upgrade planning"] },
      { title: "Testing", items: ["Unit tests", "Edge cases", "Test network trials"] },
      { title: "Release", items: ["Deployment scripts", "Explorer verification", "Documentation"] },
    ],
    approach: [
      { title: "Write the rules in plain words", text: "If a rule cannot be stated clearly, it should not be in a contract." },
      { title: "Keep it small", text: "Less code on-chain means less to attack and less to audit." },
      { title: "Test like an adversary", text: "We write tests for misuse as well as for use." },
      { title: "Prepare the handover", text: "Documentation, coverage and known limits go to your auditor." },
    ],
    faqs: [
      { q: "Do you audit your own contracts?", a: "We review and test them, but an audit should be independent. We prepare the code and answer the auditor's questions." },
      { q: "Can a contract be fixed after deployment?", a: "Only if it was designed to be upgradeable. That adds risk of its own, so we decide with you which parts, if any, should change." },
      { q: "Can you take over contracts someone else wrote?", a: "Yes. We begin with a review and tell you what we would keep, change or rewrite." },
      { q: "Which standards do you work with?", a: "Common Ethereum token standards and the patterns around them. We prefer established, widely reviewed building blocks over custom code." },
    ],
    related: ["agua-coin", "sigmantarian"],
    order: ["capabilities", "problems", "approach", "applications", "project", "faq"],
    heroLayout: "bleed",
    cta: "Tell us the rules your contract must keep",
    metaTitle: "Smart Contract Development and Testing",
    metaDescription:
      "Solidity smart contracts with automated tests, deployment scripts and documentation, prepared for an independent audit.",
  },

  /* -------------------------------------------------------------- SaaS */
  {
    discipline: "saas",
    slug: "mvp",
    name: "SaaS MVP development",
    menu: "The smallest product that proves the idea",
    headline: "The smallest product that proves your idea.",
    intro:
      "We build the core of your SaaS: sign-in, the main feature, billing and an admin view. Then you find your first users.",
    bestFor: "Founders validating a SaaS idea.",
    included: [
      "Scope cut to the essentials",
      "Sign-in, roles and billing",
      "Admin panel",
      "Launch and first-user support",
    ],
    applications: [
      { title: "First version of a new product", text: "One feature done properly, with everything needed to sell it." },
      { title: "Investor-ready product", text: "Something people can use, in place of slides that describe it." },
      { title: "Spin-off from a service business", text: "Turn a process you run for clients into software they pay for." },
      { title: "Rebuild of a prototype", text: "Replace a no-code or AI-generated draft with a codebase you can grow." },
    ],
    problems: [
      { before: "A feature list that keeps growing", after: "One clear release, and a list for later" },
      { before: "Hourly billing with no end in sight", after: "Scope, timeline and price agreed first" },
      { before: "Six quiet months before you see anything", after: "A working demo each week" },
    ],
    capabilities: [
      { title: "Core", items: ["The main feature", "Accounts and roles", "Email and notifications"] },
      { title: "Business", items: ["Subscriptions", "Admin panel", "Usage analytics"] },
      { title: "Foundations", items: ["Cloud hosting", "Automated deployment", "Backups"] },
    ],
    approach: [
      { title: "Cut the scope", text: "We keep what proves the idea and move the rest to a later list." },
      { title: "Fix the price", text: "You receive a written scope, a timeline and one number." },
      { title: "Build in the open", text: "Weekly demos mean you steer while it is still cheap to turn." },
      { title: "Launch and learn", text: "We stay for the first users, when you learn the most." },
    ],
    faqs: [
      { q: "How long does an MVP take?", a: "It depends on the scope, so we give you a timeline with the quote and not before. Cutting scope is the most reliable way to launch sooner." },
      { q: "How much does it cost?", a: "You get a fixed quote after a free call and scoping. If your budget is limited, tell us, and we will suggest what to build first." },
      { q: "Who owns the code?", a: "You do. Ownership of code and data is set out clearly in the agreement." },
      { q: "What happens after launch?", a: "We offer ongoing support and development. If you hire your own team, we hand over a codebase they can work with." },
    ],
    related: ["hashfor"],
    order: ["problems", "approach", "applications", "capabilities", "project", "faq"],
    heroLayout: "beside",
    cta: "Tell us the one thing it must do",
    metaTitle: "SaaS MVP Development on a Fixed Quote",
    metaDescription:
      "SaaS MVPs with sign-in, billing, an admin panel and one feature done properly. Written scope, fixed quote and weekly demos.",
  },
  {
    discipline: "saas",
    slug: "web",
    name: "Web applications",
    menu: "Full-stack apps that grow with you",
    headline: "Web applications built to grow with you.",
    intro:
      "Full-stack web applications with a clean API, a responsive interface and room to scale.",
    bestFor: "Businesses that need a custom web product.",
    included: [
      "Front end and back end",
      "APIs and integrations",
      "Responsive on every screen",
      "Hosting and deployment",
    ],
    applications: [
      { title: "Customer portals", text: "Accounts, orders and documents in one place, so customers can help themselves." },
      { title: "Booking and operations", text: "Replace shared calendars and message threads with a system that knows the rules." },
      { title: "Education platforms", text: "Admissions, lessons and progress for schools and training providers." },
      { title: "Legacy modernisation", text: "Move an ageing system to a modern stack in stages, while it keeps running." },
    ],
    problems: [
      { before: "Software your process has to bend around", after: "An application shaped to how you work" },
      { before: "Pages that slow down as you grow", after: "Architecture planned for the next stage" },
      { before: "Tools that do not talk to each other", after: "Integrations that keep data in step" },
    ],
    capabilities: [
      { title: "Front end", items: ["Next.js and React", "Accessible interfaces", "Performance"] },
      { title: "Back end", items: ["APIs", "Databases", "Background jobs"] },
      { title: "Delivery", items: ["Automated deployment", "Monitoring", "WordPress and Shopify"] },
    ],
    approach: [
      { title: "Map the process", text: "We learn how the work happens today, including the workarounds." },
      { title: "Design the screens", text: "You click through the main flows before we build them." },
      { title: "Build in slices", text: "Each release is a complete piece you can use, not half of everything." },
      { title: "Deploy and maintain", text: "Hosting, monitoring and updates are handled with you." },
    ],
    faqs: [
      { q: "Can you work with our existing system?", a: "Yes. We can extend it, connect to it, or replace it in stages. We start by assessing what is worth keeping." },
      { q: "Do you build WordPress and online stores too?", a: "Yes. When WordPress or Shopify fits the job, it is usually quicker and cheaper than custom software, and we will say so." },
      { q: "Can you join our in-house team?", a: "Yes. We work as a fixed project, a dedicated team or a white-label partner." },
      { q: "Where will it be hosted?", a: "Wherever suits you. We set up hosting in accounts you own, so you are never locked in." },
    ],
    related: ["al-madinah-online", "fgrf-foundation"],
    order: ["applications", "capabilities", "problems", "project", "approach", "faq"],
    heroLayout: "below",
    cta: "Tell us what the application should replace",
    metaTitle: "Custom Web Application Development",
    metaDescription:
      "Full-stack web applications, portals and platforms built with Next.js and Node.js, connected to your tools and ready to scale.",
  },
  {
    discipline: "saas",
    slug: "mobile",
    name: "Mobile applications",
    menu: "iOS and Android from one codebase",
    headline: "Mobile apps for iOS and Android.",
    intro:
      "Apps for both stores from one codebase where it fits, connected to your back end.",
    bestFor: "Founders who need a mobile product.",
    included: [
      "iOS and Android from one codebase where it fits",
      "Push notifications",
      "Back end and API",
      "App store submission",
    ],
    applications: [
      { title: "Consumer apps", text: "Fast to open, clear to use and ready for the stores." },
      { title: "Companion apps", text: "The part of your web product people need in their pocket." },
      { title: "Field tools", text: "Forms, photos and checklists that keep working without a signal." },
      { title: "Member apps", text: "Content, bookings and notifications for a community or school." },
    ],
    problems: [
      { before: "Two codebases, two budgets", after: "One shared codebase wherever it makes sense" },
      { before: "An app that is useless without a signal", after: "Offline states designed from the start" },
      { before: "Rejected at store review", after: "Submission handled, guidelines checked early" },
    ],
    capabilities: [
      { title: "App", items: ["iOS and Android", "Native feel", "Offline support"] },
      { title: "Services", items: ["Push notifications", "Accounts", "Payments"] },
      { title: "Release", items: ["Test builds", "Store submission", "Updates"] },
    ],
    approach: [
      { title: "Decide if it should be an app", text: "Sometimes a good mobile website is enough. We say so when it is." },
      { title: "Prototype on a phone", text: "You try the main flow on your own device before the full build." },
      { title: "Build and share test versions", text: "Installable builds arrive through the project." },
      { title: "Submit and support", text: "We prepare the store listings and handle review feedback." },
    ],
    faqs: [
      { q: "One codebase or two native apps?", a: "One shared codebase suits most products and costs less to maintain. Apps that depend heavily on device hardware may need native work. We recommend one after hearing what yours does." },
      { q: "Do you handle App Store and Google Play submission?", a: "Yes. The apps are published under your own developer accounts, so you own the listing." },
      { q: "Can the app share a back end with our website?", a: "Yes, and it usually should. We build or extend one API that serves both." },
      { q: "What about updates after launch?", a: "Both platforms change every year. We offer ongoing support to keep the app current." },
    ],
    related: ["holovox"],
    order: ["approach", "applications", "capabilities", "problems", "faq"],
    heroLayout: "beside",
    cta: "Tell us what it does in one tap",
    metaTitle: "iOS and Android App Development",
    metaDescription:
      "Mobile apps for iOS and Android from one codebase where it fits, with push notifications, offline support, back end and store submission.",
  },
  {
    discipline: "saas",
    slug: "dashboard",
    name: "Dashboards and admin panels",
    menu: "Clear views and the controls to act",
    headline: "Dashboards your team will open every day.",
    intro:
      "Clear views of your data, with the controls your team needs to run the product.",
    bestFor: "Teams that run on spreadsheets today.",
    included: [
      "Charts and reports",
      "Roles and permissions",
      "Search, filters and exports",
      "Connections to your data sources",
    ],
    applications: [
      { title: "Operations dashboards", text: "What needs attention now, and a way to act on it from the same screen." },
      { title: "Admin panels", text: "Manage users, content and settings without asking a developer." },
      { title: "Client reporting", text: "Give customers their own view in place of a monthly PDF." },
      { title: "Finance views", text: "Balances, payouts and exceptions, with exports your accountant accepts." },
    ],
    problems: [
      { before: "Fourteen spreadsheets, three versions of the truth", after: "One source, updated automatically" },
      { before: "Charts that look good and change nothing", after: "Views built around the decisions you make" },
      { before: "Everyone can see and edit everything", after: "Roles that match how your team works" },
    ],
    capabilities: [
      { title: "See", items: ["Charts and tables", "Alerts", "Scheduled reports"] },
      { title: "Act", items: ["Bulk actions", "Approvals", "Exports"] },
      { title: "Control", items: ["Roles and permissions", "Audit history", "Data connections"] },
    ],
    approach: [
      { title: "Start with the decision", text: "We ask what you will do differently once you can see the number." },
      { title: "Connect the sources", text: "Data is cleaned once, at the source, not in each chart." },
      { title: "Design for the daily user", text: "The person who opens it each morning shapes the layout." },
      { title: "Add roles and polish", text: "Permissions, exports and speed come before extra charts." },
    ],
    faqs: [
      { q: "Can you connect to the tools we already use?", a: "If the tool has an API or an export, usually yes. We confirm each source during scoping." },
      { q: "Why not use an off-the-shelf reporting tool?", a: "If you only need charts, that may be the better choice. Custom makes sense when people also need to act on the data, or when customers will see it." },
      { q: "Is the data live?", a: "It can be. Some figures need to be instant and others are fine once an hour. We set that per view to keep things fast and affordable." },
      { q: "Can we control who sees what?", a: "Yes. Roles and permissions are part of every admin panel we build." },
    ],
    related: ["hashfor"],
    order: ["problems", "applications", "project", "capabilities", "approach", "faq"],
    heroLayout: "bleed",
    cta: "Tell us which spreadsheet to replace first",
    metaTitle: "Custom Dashboard and Admin Panel Development",
    metaDescription:
      "Dashboards and admin panels with charts, roles, exports and live data connections, built for teams that have outgrown spreadsheets.",
  },
];

export function servicePath(service: Pick<Service, "discipline" | "slug">) {
  return `/services/${service.discipline}/${service.slug}`;
}

export function servicesIn(discipline: DisciplineId) {
  return services.filter((service) => service.discipline === discipline);
}

export function getService(discipline: DisciplineId, slug: string) {
  return services.find((service) => service.discipline === discipline && service.slug === slug);
}

export function getDiscipline(id: DisciplineId) {
  return disciplines.find((discipline) => discipline.id === id)!;
}
