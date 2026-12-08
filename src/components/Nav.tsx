"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site, waLink } from "@/content/site";
import { Arrow, Mark } from "./icons";

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const onDark = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
  }, [open]);

  // Close the menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  return (
    <>
      <header className={`nav ${onDark ? "on-dark" : ""} ${scrolled ? "scrolled" : ""}`}>
        <div className="wrap nav-inner">
          <nav className="nav-links" aria-label="Main">
            {nav.map((l) => (
              <Link key={l.href} href={l.href} aria-current={pathname === l.href ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
          </nav>
          <Link href="/" className="logo" aria-label={`${site.name} — home`}>
            <Mark />
            Big Joe Stitches
          </Link>
          <div className="nav-cta">
            <a className="btn" href={waLink("Hi Big Joe Stitches! I'd like to book a fitting.")} target="_blank" rel="noreferrer">
              Book a fitting
              <span className="ico">
                <Arrow size={14} />
              </span>
            </a>
            <button className="burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu ${open ? "open" : ""}`} aria-hidden={!open} inert={!open}>
        <div className="top">
          <span className="logo" style={{ "--mark-fg": "#121212" } as React.CSSProperties}>
            <Mark />
            BJS
          </span>
          <button className="burger" style={{ display: "grid" }} aria-label="Close menu" onClick={() => setOpen(false)}>
            ✕
          </button>
        </div>
        <nav aria-label="Mobile">
          <Link href="/">Home</Link>
          {nav.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="foot">
          <span>{site.location}</span>
          <a href={site.phoneHref}>{site.phone}</a>
        </div>
      </div>
    </>
  );
}
