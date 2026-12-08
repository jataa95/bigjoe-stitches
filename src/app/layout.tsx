import type { Metadata, Viewport } from "next";
import { Archivo, Inter_Tight } from "next/font/google";
import { site } from "@/content/site";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import "lenis/dist/lenis.css";
import "./globals.css";

const display = Archivo({ variable: "--font-display", subsets: ["latin"], axes: ["wdth"], display: "swap" });
const sans = Inter_Tight({ variable: "--font-sans", subsets: ["latin"], display: "swap" });

const title = `${site.name} — Made-to-measure native & formal wear, Sagamu`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s — ${site.name}` },
  description: site.description,
  keywords: ["Big Joe Stitches", "tailor Sagamu", "agbada", "kaftan", "senator wear", "native wear Nigeria", "bespoke tailoring Ogun"],
  openGraph: { title, description: site.description, url: site.url, siteName: site.name, type: "website", locale: "en_NG", images: ["/images/og.jpg"] },
  twitter: { card: "summary_large_image", title, description: site.description, images: ["/images/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#efede8" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ClothingStore",
  name: site.name,
  url: site.url,
  telephone: site.phone,
  description: site.description,
  address: { "@type": "PostalAddress", addressLocality: "Sagamu", addressRegion: "Ogun", addressCountry: "NG" },
  sameAs: [site.instagram, site.tiktok],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SmoothScroll />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
