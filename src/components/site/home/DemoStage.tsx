"use client";

import { useEffect, useState, type ComponentType } from "react";
import { AgentRunDemo } from "@/components/visuals/ai";

const ai = () => import("@/components/visuals/ai");
const chain = () => import("@/components/visuals/blockchain");
const saas = () => import("@/components/visuals/saas");

const loaders: Record<string, () => Promise<ComponentType>> = {
  custom: () => ai().then((m) => m.SourcesDemo),
  agents: () => ai().then((m) => m.AgentRunDemo),
  chat: () => ai().then((m) => m.VoiceDemo),
  "ml-nlp": () => ai().then((m) => m.ClassifierDemo),
  token: () => chain().then((m) => m.SupplyDemo),
  defi: () => chain().then((m) => m.StakeDemo),
  wallet: () => chain().then((m) => m.TransferDemo),
  contracts: () => chain().then((m) => m.ContractDemo),
  mvp: () => saas().then((m) => m.ScopeDemo),
  web: () => saas().then((m) => m.ResponsiveDemo),
  mobile: () => saas().then((m) => m.PhonesDemo),
  dashboard: () => saas().then((m) => m.DashboardDemo),
};

export function preloadDemo(slug: string) {
  void loaders[slug]?.().catch(() => undefined);
}

/**
 * Shows one demo at a time. The current demo stays until the next has loaded.
 * React.lazy is avoided on purpose: revealing a late component starts a
 * page-wide view transition, which blocks clicks while it runs.
 */
export default function DemoStage({ slug }: { slug: string }) {
  const [shown, setShown] = useState<{ slug: string; Demo: ComponentType }>({ slug: "agents", Demo: AgentRunDemo });

  useEffect(() => {
    let latest = true;
    loaders[slug]()
      .then((Demo) => latest && setShown({ slug, Demo }))
      .catch(() => undefined);
    return () => {
      latest = false;
    };
  }, [slug]);

  return (
    <div key={shown.slug} className="swap-in min-w-0 lg:min-h-[32rem]">
      <shown.Demo />
    </div>
  );
}
