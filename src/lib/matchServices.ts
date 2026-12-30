import type { DisciplineId } from "../content/services";

/* Suggests services from the words in an idea. It runs in the browser on a
   short word list: nothing is sent anywhere, and no model is involved. */
const words: Record<string, RegExp> = {
  agents: /\b(agents?|automat\w*|repetitive|leads?|qualif\w*|follow[- ]?ups?|workflows?|inbox|enquir\w*|inquir\w*)\b/g,
  chat: /\b(chat\w*|bots?|whatsapp|voice|calls?|conversations?|talks?|support|customer service)\b/g,
  custom: /\b(ai|gpt|llm|copilots?|documents?|contracts? review|summar\w*|generat\w*)\b/g,
  "ml-nlp": /\b(predict\w*|classif\w*|recommend\w*|scor(?:e|es|ing)|detect\w*|machine learning|forecast\w*|analy[sz]e\w*)\b/g,
  token: /\b(tokens?|coins?|dao|nfts?|governance|gold|silver|crypto)\b/g,
  defi: /\b(defi|stak(?:e|es|ing)|swaps?|yield|liquidity|lend\w*)\b/g,
  wallet: /\b(wallets?|payments?|pay|transfers?|remit\w*|settle\w*|send money)\b/g,
  contracts: /\b(smart contracts?|escrow|solidity|on[- ]chain|blockchain)\b/g,
  mvp: /\b(mvp|saas|startups?|subscriptions?|prototypes?|first version|validate)\b/g,
  web: /\b(web\w*|portals?|book(?:ing|ings)?|platforms?|marketplaces?|shops?|stores?|schools?|clinics?|vets?|e-?commerce)\b/g,
  mobile: /\b(mobile|apps?|ios|android|iphone|phones?)\b/g,
  dashboard: /\b(dashboards?|admin|reports?|reporting|spreadsheets?|excel|analytics|charts?|track(?:s|ing)?|inventory|stock)\b/g,
};

export function matchServices(idea: string, limit = 3): string[] {
  const text = idea.toLowerCase();
  return Object.entries(words)
    .map(([slug, pattern]) => ({ slug, hits: text.match(pattern)?.length ?? 0 }))
    .filter((item) => item.hits)
    .sort((a, b) => b.hits - a.hits)
    .slice(0, limit)
    .map((item) => item.slug);
}

/** The enquiry form's first question, answered from the idea when it is clear. */
export function matchKind(idea: string): string {
  const [slug] = matchServices(idea, 1);
  const kinds: Record<string, string> = { mvp: "SaaS or MVP", web: "Web application", dashboard: "Web application", mobile: "Mobile app" };
  const groups: Record<DisciplineId, string[]> = {
    ai: ["agents", "chat", "custom", "ml-nlp"],
    blockchain: ["token", "defi", "wallet", "contracts"],
    saas: [],
  };
  if (!slug) return "";
  if (groups.ai.includes(slug)) return "AI or automation";
  if (groups.blockchain.includes(slug)) return "Blockchain or Web3";
  return kinds[slug] ?? "";
}
