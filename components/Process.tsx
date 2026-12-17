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

/** The thing each step hands over, drawn as a piece of paper. */
function Paper({ i }: { i: number }) {
  if (i === 0)
    return (
      <div className="paper">
        <p className="paper-title">Campaign brief</p>
        <dl className="paper-rows">
          <div><dt>Goal</dt><dd>More weekend visits</dd></div>
          <div><dt>Audience</dt><dd>22–35, local</dd></div>
          <div><dt>Tone</dt><dd>Warm, honest, local</dd></div>
          <div><dt>Budget</dt><dd>Agreed upfront</dd></div>
        </dl>
        <p className="hand paper-hand">signed off ✓</p>
      </div>
    );
  if (i === 1)
    return (
      <div className="paper">
        <p className="paper-title">Creator shortlist</p>
        <ul className="paper-list">
          {[["A", "Food & cafés", "great fit"], ["N", "Lifestyle", ""], ["R", "Food & cafés", ""]].map(([a, n, f], k) => (
            <li key={k}>
              <span className="paper-av">{a}</span>
              <span>@creator · {n}</span>
              {f && (
                <span className="hand paper-circle">
                  {f}
                  <svg viewBox="0 0 120 50" preserveAspectRatio="none"><path d="M10 28C10 8 104 4 112 22C120 42 30 50 8 34" pathLength={1} /></svg>
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    );
  if (i === 2)
    return (
      <div className="paper">
        <p className="paper-title">Posting plan</p>
        <div className="paper-week">
          {["M", "T", "W", "T", "F", "S", "S"].map((d, k) => <span key={k} className="pw-day">{d}</span>)}
          {["Reel", "", "Story", "", "Reel", "Post", ""].map((t, k) => (
            <span key={k} className={`pw-cell${t ? " on" : ""}`}>{t}</span>
          ))}
        </div>
        <p className="hand paper-hand">all approved by you</p>
      </div>
    );
  return (
    <div className="paper">
      <p className="paper-title">Campaign report</p>
      <svg className="paper-chart" viewBox="0 0 200 70" preserveAspectRatio="none">
        <path className="pc-grid" d="M0 69H200M0 46H200M0 23H200" />
        <path className="pc-line" d="M2 62C30 58 45 50 70 44S110 30 130 24 170 10 198 6" pathLength={1} />
      </svg>
      <p className="paper-legend"><span>Reach</span><span>Saves</span><span>Sales</span></p>
      <p className="hand paper-hand">+ what we&apos;d do next</p>
    </div>
  );
}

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
            <Paper i={i} />
            <span>You receive</span>
            <p>{s.get}</p>
          </div>
          <span className="step-when">{s.when}</span>
        </li>
      ))}
    </ol>
  );
}
