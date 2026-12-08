import type { Metadata } from "next";
import { site, waLink } from "@/content/site";
import { Reveal } from "@/components/Reveal";
import { Arrow } from "@/components/icons";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a fitting or order a custom outfit from Big Joe Stitches in Sagamu — WhatsApp, call, Instagram or TikTok.",
};

const channels = [
  { label: "WhatsApp", value: site.phone, href: waLink("Hi Big Joe Stitches! I'd like to make an enquiry."), note: "Fastest reply — orders, quotes, fittings" },
  { label: "Call", value: site.phone, href: site.phoneHref, note: "Mon – Sat, 9am – 7pm" },
  { label: "Instagram", value: site.instagramHandle, href: site.instagram, note: "New pieces and client fits" },
  { label: "TikTok", value: site.tiktokHandle, href: site.tiktok, note: "Behind the scenes at the studio" },
];

export default function ContactPage() {
  return (
    <>
      <div className="wrap page-head">
        <span className="eyebrow">{site.location}</span>
        <h1 className="display">Let&apos;s talk</h1>
        <p className="lead">Tell us the occasion and the date. We&apos;ll come back with styles, fabric options and a quote — usually the same day.</p>
      </div>
      <div className="wrap contact-grid" style={{ paddingBottom: "clamp(72px, 10vw, 150px)" }}>
        {channels.map((c, i) => (
          <Reveal key={c.label} delay={i * 70}>
            <a className="contact-card" href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
              <span className="eyebrow">{c.label}</span>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16 }}>
                <div>
                  <strong>{c.value}</strong>
                  <p style={{ opacity: 0.6, marginTop: 6, fontSize: 15 }}>{c.note}</p>
                </div>
                <Arrow size={22} />
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </>
  );
}
