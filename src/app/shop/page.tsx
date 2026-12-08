import type { Metadata } from "next";
import { Suspense } from "react";
import { products } from "@/content/products";
import { ShopGrid } from "@/components/ShopGrid";
import { Cta } from "@/components/Cta";

export const metadata: Metadata = {
  title: "Shop",
  description: "Agbada, kaftans, senators and formal pieces by Big Joe Stitches — every piece made to your measurements.",
};

export default function ShopPage() {
  return (
    <>
      <div className="wrap page-head">
        <span className="eyebrow">{products.length} pieces · made to measure</span>
        <h1 className="display">The collection</h1>
        <p className="lead">Every piece below is made to order in your size. Pick a style, choose your size or send your measurements, and we&apos;ll confirm fabric and price on WhatsApp.</p>
      </div>
      <div className="wrap" style={{ paddingBottom: "clamp(72px, 10vw, 150px)" }}>
        <Suspense>
          <ShopGrid />
        </Suspense>
      </div>
      <Cta />
    </>
  );
}
