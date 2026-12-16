"use client";

import { useEffect, useState } from "react";

const left = [
  { href: "#studio", label: "Studio" },
  { href: "#services", label: "Services" },
  { href: "#goals", label: "Campaigns" },
  { href: "#why", label: "Why us" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const close = () => setOpen(false);
  const cls = ["site-header", scrolled && "scrolled", open && "open"].filter(Boolean).join(" ");

  return (
    <header className={cls}>
      <div className="header-inner">
        <nav className="nav nav-left" aria-label="Primary">
          {left.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>

        <a href="#top" className="wordmark" aria-label="Zariya, back to top">Zariya</a>

        <nav className="nav nav-right" aria-label="Secondary">
          <a href="#creators">Creators</a>
          <a href="#contact" className="nav-cta">Start a project</a>
        </nav>

        <button
          className="menu-btn"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span />
        </button>
      </div>

      <div className="mobile-menu" aria-hidden={!open}>
        {[...left, { href: "#creators", label: "Creators" }, { href: "#faq", label: "FAQ" }, { href: "#contact", label: "Start a project" }].map((l) => (
          <a key={l.href} href={l.href} onClick={close} tabIndex={open ? 0 : -1}>{l.label}</a>
        ))}
        <p>Influencer marketing studio</p>
      </div>
    </header>
  );
}
