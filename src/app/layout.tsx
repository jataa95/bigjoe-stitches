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

// Turns on scroll fade-ins only when the browser can run them, and turns them off again
// if the app hasn't started after 2.5s (old iOS, blocked or failed JS), so content never stays hidden.
const revealGuard = `(function(){try{var d=document.documentElement;if(!("IntersectionObserver" in window))return;d.classList.add("reveal-on");setTimeout(function(){if(!window.__bjsReady)d.classList.remove("reveal-on")},2500)}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: revealGuard }} />
      </head>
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
