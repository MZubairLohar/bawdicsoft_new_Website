"use client";

import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { services, type Service } from "@/content/services";
import { matchServices } from "@/lib/matchServices";

export const IDEA_KEY = "bawdic_idea";

/** What the visitor wants to build, and what it would take. */
function useIdeaState() {
  const router = useRouter();
  const [idea, setIdea] = useState("");
  const [demo, setDemo] = useState<string | null>(null);

  const matches = useMemo(() => matchServices(idea).map((slug) => services.find((service) => service.slug === slug) as Service), [idea]);

  /** The block field's shape: a matched service, or a skyline grown from the words. */
  const shape = matches[0]?.slug ?? (idea.trim().length > 2 ? idea.trim().toLowerCase() : null);

  const start = useCallback(() => {
    try {
      if (idea.trim()) sessionStorage.setItem(IDEA_KEY, idea.trim());
    } catch {
      /* Without storage the visitor simply starts with an empty form. */
    }
    router.push("/contact-us");
  }, [idea, router]);

  /** Opens a service's demo on the homepage and brings it into view. */
  const tryDemo = useCallback((slug: string) => {
    setDemo(slug);
    document.getElementById("demos")?.scrollIntoView();
  }, []);

  return { idea, setIdea, matches, shape, start, demo, setDemo, tryDemo };
}

type IdeaState = ReturnType<typeof useIdeaState> & { shared?: boolean };
const IdeaContext = createContext<IdeaState | null>(null);

/** Shares one idea across the homepage. */
export function IdeaProvider({ children }: { children: ReactNode }) {
  const state = useIdeaState();
  return <IdeaContext.Provider value={{ ...state, shared: true }}>{children}</IdeaContext.Provider>;
}

/** The shared idea on the homepage, or a private one anywhere else. */
export function useIdea(): IdeaState {
  const own = useIdeaState();
  const page = useContext(IdeaContext);
  return page ?? own;
}
