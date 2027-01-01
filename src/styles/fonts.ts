import { Archivo } from "next/font/google";

/** The public site's typeface. Shared with the chat widget, which renders outside `.site`. */
export const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});
