import Image from "next/image";
import Link from "next/link";
import { faqs, process, site, waLink } from "@/content/site";
import { categories, products } from "@/content/products";
import { media } from "@/content/media";
import { Marquee } from "@/components/Marquee";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { Arrow } from "@/components/icons";
import { Cta } from "@/components/Cta";

export default function Home() {
  const featured = products.filter((p) => p.featured).slice(0, 8);

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-media">
          {media.hero.map((img, i) => (
            <div key={img.src}>
              <Image src={img.src} alt={img.alt} fill preload={i === 0} sizes="(max-width: 760px) 100vw, 34vw" quality={85} />
            </div>
          ))}
        </div>
        <div className="wrap hero-content">
          <div className="hero-row">
            <p>{site.description}</p>
            <div className="hero-actions">
              <Link className="btn light" href="/shop">
                Shop the collection
                <span className="ico">
                  <Arrow size={14} />
                </span>
              </Link>
              <a className="btn ghost" href={waLink("Hi Big Joe Stitches! I'd like a custom piece.")} target="_blank" rel="noreferrer">
                Order custom
              </a>
            </div>
          </div>
          <h1 className="display wordmark" aria-label={site.name}>
            {["Big", "Joe", "Stitches"].map((w, i) => (
              <span className="wordmark-mask" key={w}>
                <span style={{ "--i": i } as React.CSSProperties}>{w}</span>
              </span>
            ))}
          </h1>
        </div>
      </section>

      <Marquee items={["Agbada", "Kaftan", "Senator", "Bespoke suits", "Made to measure", "Sagamu"]} />

      {/* New in */}
      <section className="section wrap">
        <div className="section-head">
          <Reveal>
            <span className="eyebrow">New in</span>
            <h2 className="display h2">Fresh off the table</h2>
          </Reveal>
          <Reveal delay={120}>
            <Link className="btn ghost" href="/shop">
              View all pieces
            </Link>
          </Reveal>
        </div>
        <div className="grid-products">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 4) * 80}>
              <ProductCard p={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="wrap" style={{ paddingBottom: "clamp(72px, 10vw, 150px)" }}>
        <div className="cats">
          {categories.map((c, i) => (
            <Reveal key={c.id} delay={i * 90}>
              <Link href={`/shop?c=${c.id}`} className="cat" style={{ display: "block" }}>
                <div className="frame">
                  <Image src={c.image.src} alt={c.image.alt} fill sizes="(max-width: 860px) 100vw, 33vw" style={{ objectPosition: c.image.position }} />
                </div>
                <div className="cat-body">
                  <div>
                    <h3 className="display">{c.label}</h3>
                    <small>{c.blurb}</small>
                  </div>
                  <span className="cat-arrow">
                    <Arrow />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="section dark">
        <div className="wrap split">
          <Reveal className="frame">
            <Image src={media.story.src} alt={media.story.alt} fill sizes="(max-width: 860px) 100vw, 50vw" />
          </Reveal>
          <Reveal className="split-text" delay={120}>
            <span className="eyebrow">The studio</span>
            <h2 className="display h2">Cut for you. Not for a rack.</h2>
            <p className="lead">
              Big Joe Stitches started with one machine and a lot of conviction. Today the studio in Sagamu cuts agbada, kaftans,
              senators and suits for grooms, celebrants and men who just like to look right — every piece measured, cut and
              finished for one person.
            </p>
            <div className="stats">
              {site.stats.map((s) => (
                <div key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
            <div>
              <Link className="btn light" href="/about">
                Our story
                <span className="ico">
                  <Arrow size={14} />
                </span>
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Reels */}
        <div className="wrap" style={{ marginTop: "clamp(90px, 11vw, 170px)" }}>
          <div className="section-head">
            <Reveal>
              <span className="eyebrow">In motion</span>
              <h2 className="display h2">From the table to the street</h2>
            </Reveal>
            <Reveal delay={120}>
              <a className="btn light" href={site.tiktok} target="_blank" rel="noreferrer">
                Watch on TikTok
                <span className="ico">
                  <Arrow size={14} />
                </span>
              </a>
            </Reveal>
          </div>
          <div className="reels" style={{ paddingBottom: "clamp(24px, 6vw, 90px)" }}>
            {media.reels.map((r) => (
              <div className="frame" key={r.src}>
                {r.kind === "video" ? (
                  <video src={r.src} poster={r.poster} autoPlay muted loop playsInline preload="metadata" aria-label={r.label} />
                ) : (
                  <Image src={r.src} alt={r.label} fill sizes="(max-width: 760px) 50vw, 33vw" />
                )}
                <span className="reel-label">{r.kind === "video" ? "▶ " : ""}{r.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section wrap">
        <div className="section-head">
          <Reveal>
            <span className="eyebrow">How it works</span>
            <h2 className="display h2">Four steps to a perfect fit</h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="lead">No guesswork. You tell us the occasion, we handle the rest — from measurements to delivery.</p>
          </Reveal>
        </div>
        <div className="steps">
          {process.map((s, i) => (
            <Reveal className="step" key={s.n} delay={i * 90}>
              <span className="n">{s.n}</span>
              <h3 className="display">{s.title}</h3>
              <p>{s.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Lookbook */}
      <section className="wrap" id="lookbook" style={{ scrollMarginTop: 80, paddingBottom: "clamp(72px, 10vw, 150px)" }}>
        <div className="section-head">
          <Reveal>
            <span className="eyebrow">Lookbook</span>
            <h2 className="display h2">Worn by our people</h2>
          </Reveal>
          <Reveal delay={120}>
            <a className="btn ghost" href={site.instagram} target="_blank" rel="noreferrer">
              {site.instagramHandle}
            </a>
          </Reveal>
        </div>
        <div className="lookbook">
          {media.lookbook.map((img, i) => (
            <Reveal as="figure" key={img.src} delay={(i % 4) * 70}>
              <div className="frame">
                <Image src={img.src} alt={img.alt} width={img.w} height={img.h} sizes="(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 25vw" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="wrap" style={{ paddingBottom: "clamp(72px, 10vw, 150px)" }}>
        <div className="faq">
          <Reveal>
            <span className="eyebrow">Good to know</span>
            <h2 className="display h2" style={{ marginTop: 18 }}>
              Questions
            </h2>
          </Reveal>
          <Reveal delay={120}>
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>
                  {f.q}
                  <i aria-hidden />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      <Cta />
    </>
  );
}
