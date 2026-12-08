import Image from "next/image";
import Link from "next/link";
import { categoryLabel, formatPrice, type Product } from "@/content/products";

export function ProductCard({ p, sizes = "(max-width: 760px) 50vw, (max-width: 1100px) 33vw, 25vw" }: { p: Product; sizes?: string }) {
  const [main, alt] = p.images;
  return (
    <Link href={`/shop/${p.slug}`} className="card">
      <div className="frame">
        <span className="tag">{categoryLabel(p.category)}</span>
        <Image src={main.src} alt={main.alt} fill sizes={sizes} quality={75} />
        {alt && <Image className="alt" src={alt.src} alt="" fill sizes={sizes} quality={75} />}
        <span className="quick">View piece</span>
      </div>
      <div className="card-meta">
        <h3>{p.name}</h3>
        <span>{formatPrice(p.price)}</span>
      </div>
    </Link>
  );
}
