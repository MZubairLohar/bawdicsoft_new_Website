import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ConditionalAgent from "@/components/ConditionalAgent";
import { SITE_URL, company } from "@/content/company";
import { shareImage } from "@/lib/seo";

// Used by the admin and employee apps. The public site loads its own typeface.
const inter = Inter({ subsets: ["latin"], preload: false });

const title = "BawdicSoft | AI, blockchain and SaaS product engineering";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | BawdicSoft" },
  description: company.description,
  openGraph: {
    title,
    description: company.description,
    url: SITE_URL,
    siteName: company.name,
    locale: "en_US",
    type: "website",
    images: [shareImage],
  },
  twitter: { card: "summary_large_image", title, description: company.description, images: [shareImage] },
  icons: { icon: "/images/logo.png", apple: "/images/logo.png" },
};

export const viewport: Viewport = { themeColor: "#0E1013" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={inter.className}>
        {/* Lets reveal animations apply only when JavaScript is running. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {children}
        <ConditionalAgent />
      </body>
    </html>
  );
}
