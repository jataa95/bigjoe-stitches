"use client";

import { useState } from "react";
import { site, waLink } from "@/content/site";
import { Arrow } from "./icons";

const SIZES = ["S", "M", "L", "XL", "XXL", "Custom"];

export function OrderPanel({ name }: { name: string }) {
  const [size, setSize] = useState("Custom");
  const message =
    size === "Custom"
      ? `Hi Big Joe Stitches! I'd like to order the "${name}" made to my measurements.`
      : `Hi Big Joe Stitches! I'd like to order the "${name}" in size ${size}.`;

  return (
    <div style={{ display: "grid", gap: 22 }}>
      <div>
        <div className="field-label">
          Size <span>Every piece is made to order</span>
        </div>
        <div className="sizes">
          {SIZES.map((s) => (
            <button key={s} className="size" aria-pressed={size === s} onClick={() => setSize(s)}>
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="pdp-actions">
        <a className="btn" href={waLink(message)} target="_blank" rel="noreferrer">
          Order on WhatsApp
          <span className="ico">
            <Arrow size={14} />
          </span>
        </a>
        <a className="btn ghost" href={site.instagram} target="_blank" rel="noreferrer">
          DM on Instagram
        </a>
      </div>
    </div>
  );
}
