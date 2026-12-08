"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { categories, products, type CategoryId } from "@/content/products";
import { ProductCard } from "./ProductCard";

export function ShopGrid() {
  const params = useSearchParams();
  const router = useRouter();
  const raw = params.get("c");
  const active = categories.some((c) => c.id === raw) ? (raw as CategoryId) : null;
  const list = active ? products.filter((p) => p.category === active) : products;

  const select = (id: CategoryId | null) => router.replace(id ? `/shop?c=${id}` : "/shop", { scroll: false });

  return (
    <>
      <div className="filters" role="toolbar" aria-label="Filter by category">
        <button className="chip" aria-pressed={!active} onClick={() => select(null)}>
          All<small>{products.length}</small>
        </button>
        {categories.map((c) => (
          <button key={c.id} className="chip" aria-pressed={active === c.id} onClick={() => select(c.id)}>
            {c.label}
            <small>{products.filter((p) => p.category === c.id).length}</small>
          </button>
        ))}
      </div>
      <div className="grid-products">
        {list.map((p) => (
          <ProductCard key={p.slug} p={p} />
        ))}
      </div>
    </>
  );
}
