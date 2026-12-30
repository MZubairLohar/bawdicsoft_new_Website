import type { Metadata } from "next";
import { SITE_URL, company } from "@/content/company";
import { JsonLd, organization } from "@/lib/seo";
import FinalCta from "@/components/site/FinalCta";
import Process from "@/components/site/Process";
import { IdeaProvider } from "@/components/site/idea";
import Capabilities from "@/components/site/home/Capabilities";
import Clients from "@/components/site/home/Clients";
import Hero from "@/components/site/home/Hero";
import Showcase from "@/components/site/home/Showcase";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@graph": [
            organization,
            { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: company.name, url: SITE_URL, publisher: { "@id": `${SITE_URL}/#organization` } },
          ],
        }}
      />
      <IdeaProvider>
      <Hero />
      <Capabilities />
      <Showcase />
      <Clients />
      <Process />
      <FinalCta />
      </IdeaProvider>
    </>
  );
}
