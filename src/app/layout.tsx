import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import { INDEXABLE, SITE_URL } from "@/lib/seo";

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["800"],
  display: "swap",
});

const TITLE = "Septic Repair & Installation in Greenville & the Upstate SC | CS Septic & Services";
const DESCRIPTION =
  "Septic repair, new systems, drain fields, aerobic systems, pumps and risers for homeowners in Greenville, Spartanburg, Anderson and the Upstate. Licensed, insured and local. Call for a free estimate.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  // PLACEHOLDER domain: set NEXT_PUBLIC_SITE_URL (lib/seo.ts) so this points at the live site.
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "CS Septic & Services",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
    images: [{ url: "/photos/hero-truck.webp", width: 1536, height: 1024, alt: "CS Septic & Services pump truck at a South Carolina home" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/photos/hero-truck.webp"] },
  formatDetection: { telephone: true },
  // A preview for now: kept out of search results until NEXT_PUBLIC_SITE_INDEX=true (lib/seo.ts).
  robots: INDEXABLE
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
};

export const viewport: Viewport = {
  themeColor: "#123227",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${barlow.variable} ${barlowCondensed.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
