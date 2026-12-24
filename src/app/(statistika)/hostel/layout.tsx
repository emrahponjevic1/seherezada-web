import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { headers } from "next/headers";
import { SITE_URL } from "@/data/site";
import { jezikGosta } from "@/app/(statistika)/_linkovi/tekst";
import { IME_HOSTELA } from "@/app/(statistika)/_vodic/tekst";
import "../../globals.css";

// ---------------------------------------------------------------------------
// LASTNA KORENSKA POSTAVITEV ZA /hostel — VODNIK ZA GOSTE HOSTLA
//
// Kot /links: brez navigacije, piškotne pasice in next-intl.
//
// noindex je tu posebej pomemben: Google že meša hostel in restavracijo na
// istem naslovu. Ta stran mu ne sme dati še enega razloga.
// ---------------------------------------------------------------------------

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${IME_HOSTELA} · Ljubljana`,
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  icons: { icon: "/favicon-32x32.png", apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fffcf8",
};

export default async function HostelLayout({ children }: { children: React.ReactNode }) {
  const jezik = jezikGosta((await headers()).get("accept-language"), null, "en");
  return (
    <html lang={jezik} className={plusJakartaSans.variable}>
      <body>{children}</body>
    </html>
  );
}
