import type { Metadata } from "next";
import Image from "next/image";
import { process, site } from "@/content/site";
import { media } from "@/content/media";
import { Reveal } from "@/components/Reveal";
import { Marquee } from "@/components/Marquee";
import { Cta } from "@/components/Cta";

export const metadata: Metadata = {
  title: "About",
  description: "The story behind Big Joe Stitches — a made-to-measure fashion studio in Sagamu, Ogun State.",
};

export default function AboutPage() {
  return (
    <>
      <div className="wrap page-head">
        <span className="eyebrow">About the studio</span>
        <h1 className="display">Every stitch, on purpose</h1>
      </div>

      <div className="wrap about-row">
        {media.about.map((img, i) => (
          <Reveal className="frame" key={img.src} delay={i * 90}>
            <Image src={img.src} alt={img.alt} fill preload={i === 0} sizes="(max-width: 760px) 100vw, 33vw" />
          </Reveal>
        ))}
      </div>

      <section className="section wrap split">
        <Reveal className="split-text">
          <span className="eyebrow">The designer</span>
          <h2 className="display h2">Big Joe, the hands behind it</h2>
        </Reveal>
        <Reveal className="split-text" delay={120}>
          <p className="lead" style={{ color: "var(--ink)" }}>
            Big Joe Stitches is a fashion house run out of Sagamu by a designer who learned the craft one seam at a time — and
            shared the whole journey online with a community that&apos;s now tens of thousands strong.
          </p>
          <p className="lead">
            We cut native wear the way it deserves to be cut: agbada with real volume and drape, kaftans that sit clean on the
            shoulder, senators with sharp lines and detail you notice up close. Alongside that, we make suits and statement
            pieces for weddings, birthdays, owambes and everyday flex.
          </p>
          <div className="stats">
            {site.stats.map((s) => (
              <div key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <Marquee items={["Measured", "Cut", "Stitched", "Fitted", "Delivered"]} />

      <section className="section wrap">
        <div className="split" style={{ alignItems: "start" }}>
          <Reveal className="frame">
            <Image src={media.workshop.src} alt={media.workshop.alt} fill sizes="(max-width: 860px) 100vw, 50vw" />
          </Reveal>
          <div className="steps-list">
            <Reveal>
              <span className="eyebrow">Process</span>
              <h2 className="display h2" style={{ marginTop: 18 }}>
                How we work
              </h2>
            </Reveal>
            {process.map((s, i) => (
              <Reveal key={s.n} delay={i * 80} className="step">
                <span className="n">{s.n}</span>
                <h3 className="display h3">{s.title}</h3>
                <p>{s.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
