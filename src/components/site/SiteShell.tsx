import { Archivo } from "next/font/google";
import { ViewTransition } from "react";
import "@/styles/site.css";
import { BookingProvider } from "./Booking";
import CookieConsent from "./CookieConsent";
import Footer from "./Footer";
import Header from "./Header";
import Polish from "./Polish";
import VisitTracking from "./VisitTracking";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className={`site ${archivo.variable}`}>
      <a
        href="#content"
        className="fixed left-4 top-0 z-[80] -translate-y-full rounded-b bg-volt px-4 py-3 font-semibold text-white focus:translate-y-0"
      >
        Skip to content
      </a>
      <BookingProvider>
        <Header />
        <main id="content" tabIndex={-1} className="outline-none">
          <ViewTransition>{children}</ViewTransition>
        </main>
        <Footer />
      </BookingProvider>
      <CookieConsent />
      <Polish />
      <VisitTracking />
    </div>
  );
}
