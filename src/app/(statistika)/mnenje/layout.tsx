import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { headers } from "next/headers";
import { jezikGosta } from "@/app/(statistika)/_linkovi/tekst";
import "../../globals.css";

// ---------------------------------------------------------------------------
// LASTNA KORENSKA POSTAVITEV ZA /mnenje
//
// Sem pripelje gumb "Nekaj ni bilo v redu?" s strani s povezavami. Kot /links
// ni del večjezičnega spletišča: brez navigacije, piškotne pasice in Google
// Analytics, zato ne teče skozi next-intl.
// ---------------------------------------------------------------------------

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  icons: { icon: "/favicon-32x32.png", apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fffcf8",
};

export default async function MnenjeLayout({ children }: { children: React.ReactNode }) {
  // Jezik telefona; izrecno izbiro (?jezik=) stran postavi na <main lang>.
  const jezik = jezikGosta((await headers()).get("accept-language"));

  return (
    <html lang={jezik} className={plusJakartaSans.variable}>
      <body>{children}</body>
    </html>
  );
}
