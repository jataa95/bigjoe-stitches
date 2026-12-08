import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categoryLabel, formatPrice, getProduct, products } from "@/content/products";
import { ProductCard } from "@/components/ProductCard";
import { OrderPanel } from "@/components/OrderPanel";
import { Reveal } from "@/components/Reveal";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return { title: p.name, description: p.description, openGraph: { images: [p.images[0].src] } };
}

export default async function ProductPage({ params }: PageProps<"/shop/[slug]">) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const related = products.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 4);

  return (
    <>
      <div className="wrap pdp">
        <div className="pdp-gallery">
          {p.images.map((img, i) => (
            <div className="frame" key={img.src}>
              <Image src={img.src} alt={img.alt} fill preload={i === 0} sizes={i === 0 ? "(max-width: 900px) 100vw, 56vw" : "(max-width: 900px) 50vw, 28vw"} quality={85} />
            </div>
          ))}
        </div>
        <div className="pdp-info">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/shop">Shop</Link>/<Link href={`/shop?c=${p.category}`}>{categoryLabel(p.category)}</Link>
          </nav>
          <h1 className="display">{p.name}</h1>
          <p className="price">{formatPrice(p.price)}</p>
          <p className="lead" style={{ maxWidth: "none" }}>
            {p.description}
          </p>
          <OrderPanel name={p.name} />
          <ul className="details">
            {p.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section wrap">
          <div className="section-head">
            <Reveal>
              <span className="eyebrow">More like this</span>
              <h2 className="display h2">You may also like</h2>
            </Reveal>
          </div>
          <div className="grid-products">
            {related.map((r) => (
              <ProductCard key={r.slug} p={r} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
