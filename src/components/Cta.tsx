import Image from "next/image";
import { site, waLink } from "@/content/site";
import { Reveal } from "./Reveal";
import { Arrow } from "./icons";

export function Cta() {
  return (
    <section className="wrap">
      <Reveal className="cta">
        <div className="cta-text">
          <span className="eyebrow" style={{ color: "rgba(255,255,255,.8)" }}>
            Custom orders open
          </span>
          <h2 className="display h2">Got an occasion? Let&apos;s dress you.</h2>
          <p>Send us your style, your date and your measurements. We&apos;ll reply on WhatsApp with fabric options and a quote.</p>
          <div className="hero-actions">
            <a className="btn light" href={waLink("Hi Big Joe Stitches! I have an occasion coming up and I'd like a custom outfit.")} target="_blank" rel="noreferrer">
              Start on WhatsApp
              <span className="ico">
                <Arrow size={14} />
              </span>
            </a>
            <a className="btn ghost" style={{ color: "#fff", borderColor: "rgba(255,255,255,.4)" }} href={site.phoneHref}>
              Call {site.phone}
            </a>
          </div>
        </div>
        <div className="frame cta-media">
          <Image src="/images/reel-1.webp" alt="The Executive look with a Big Joe Stitches shopping bag" fill sizes="(max-width: 860px) 100vw, 40vw" />
        </div>
      </Reveal>
    </section>
  );
}
