import type { Metadata } from "next";
import NotFoundContent from "@/components/site/NotFoundContent";
import SiteShell from "@/components/site/SiteShell";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <SiteShell>
      <NotFoundContent />
    </SiteShell>
  );
}
