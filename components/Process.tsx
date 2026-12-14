"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  { title: "Discover", when: "Days 1–3",
    text: "A first conversation about your brand, your customers and what success should look like.",
    get: "A clear brief and goals" },
  { title: "Match", when: "Week 1",
    text: "We shortlist creators for audience fit, engagement quality and genuine affinity with your brand.",
    get: "A curated creator shortlist" },
  { title: "Create", when: "Weeks 2–3",
    text: "Briefs, shoots, approvals and posting, handled end to end, on schedule and on brand.",
    get: "Approved, published content" },
  { title: "Measure", when: "Week 4",
    text: "A plain-language read on reach, engagement and sales, and what we would do next.",
    get: "A performance report" },
];

/** Four calm columns; a single line above them fills in as you scroll. */
export default function Process() {
  const root = useRef<HTMLOListElement>(null);
  const [reached, setReached] = useState(-1);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const box = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - box.top) / (vh * 0.5)));
      el.style.setProperty("--p", p.toFixed(3));
      setReached(p <= 0 ? -1 : Math.min(3, Math.floor(p * 4 - 0.001)));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <ol className="steps" ref={root}>
      {steps.map((s, i) => (
        <li key={s.title} className={`step reveal${i <= reached ? " lit" : ""}`}>
          <span className="step-dot" aria-hidden="true" />
          <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
          <h3>{s.title}</h3>
          <p className="step-text">{s.text}</p>
          <div className="step-get">
            <span>You receive</span>
            <p>{s.get}</p>
          </div>
          <span className="step-when">{s.when}</span>
        </li>
      ))}
    </ol>
  );
}
