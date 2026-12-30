"use client";

import dynamic from "next/dynamic";

/* Each demonstration is loaded only on the page that uses it. */
const loading = () => <div className="h-[28rem]" />;
const ai = () => import("@/components/visuals/ai");
const chain = () => import("@/components/visuals/blockchain");
const saas = () => import("@/components/visuals/saas");

const visuals: Record<string, React.ComponentType> = {
  custom: dynamic(() => ai().then((m) => m.SourcesDemo), { loading }),
  agents: dynamic(() => ai().then((m) => m.AgentRunDemo), { loading }),
  chat: dynamic(() => ai().then((m) => m.VoiceDemo), { loading }),
  "ml-nlp": dynamic(() => ai().then((m) => m.ClassifierDemo), { loading }),
  token: dynamic(() => chain().then((m) => m.SupplyDemo), { loading }),
  defi: dynamic(() => chain().then((m) => m.StakeDemo), { loading }),
  wallet: dynamic(() => chain().then((m) => m.TransferDemo), { loading }),
  contracts: dynamic(() => chain().then((m) => m.ContractDemo), { loading }),
  mvp: dynamic(() => saas().then((m) => m.ScopeDemo), { loading }),
  web: dynamic(() => saas().then((m) => m.ResponsiveDemo), { loading }),
  mobile: dynamic(() => saas().then((m) => m.PhonesDemo), { loading }),
  dashboard: dynamic(() => saas().then((m) => m.DashboardDemo), { loading }),
};

export default function ServiceVisual({ slug }: { slug: string }) {
  const Visual = visuals[slug];
  return Visual ? <Visual /> : null;
}
