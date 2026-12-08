import Link from "next/link";
import { nav, site, waLink } from "@/content/site";
import { categories } from "@/content/products";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div style={{ display: "grid", gap: 16, alignContent: "start" }}>
            <p className="lead" style={{ color: "var(--ink)" }}>
              Made-to-measure native wear and formal pieces, cut and stitched in Sagamu.
            </p>
            <div>
              <a className="link-u" href={waLink("Hi Big Joe Stitches!")} target="_blank" rel="noreferrer">
                Chat on WhatsApp
              </a>
            </div>
          </div>
          <div>
            <h4>Shop</h4>
            <ul>
              {categories.map((c) => (
                <li key={c.id}>
                  <Link href={`/shop?c=${c.id}`}>{c.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Studio</h4>
            <ul>
              {nav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Follow</h4>
            <ul>
              <li>
                <a href={site.instagram} target="_blank" rel="noreferrer">
                  Instagram
                </a>
              </li>
              <li>
                <a href={site.tiktok} target="_blank" rel="noreferrer">
                  TikTok
                </a>
              </li>
              <li>
                <a href={site.phoneHref}>{site.phone}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="display footer-word" aria-hidden>
        Big Joe Stitches
      </div>
      <div className="wrap footer-bar">
        <span>
          © {new Date().getFullYear()} {site.name}. {site.location}.
        </span>
        <span>Every stitch, on purpose.</span>
      </div>
    </footer>
  );
}
