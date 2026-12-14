"use client";

import { useEffect, useRef } from "react";

const MOVE_AT = 1400; // ms: after the letters have settled
const MOVE_FOR = 1200;
const EASE = "cubic-bezier(.76, 0, .24, 1)";

/**
 * Splash: ZARIYA appears centre-screen, then glides into the navbar
 * wordmark while the cream background fades to reveal the photo.
 */
export default function Intro() {
  const word = useRef<HTMLParagraphElement>(null);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = word.current;
    const mark = document.querySelector<HTMLElement>(".site-header .wordmark");
    if (!el || !mark || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Scripts are running: take over from the CSS-only fallback.
    const bg = root.current?.querySelector<HTMLElement>(".intro-bg");
    el.style.animation = "none";
    if (bg) bg.style.animation = "none";
    mark.style.animation = "none";
    mark.style.opacity = "0";

    let anim: Animation | undefined;
    let bgAnim: Animation | undefined;
    const timer = window.setTimeout(() => {
      const from = el.getBoundingClientRect();
      const to = mark.getBoundingClientRect();
      const dx = to.left + to.width / 2 - (from.left + from.width / 2);
      const dy = to.top + to.height / 2 - (from.top + from.height / 2);
      const base = "translate(-50%, -50%)";
      const scale = getComputedStyle(el).getPropertyValue("--s").trim() || "2";

      anim = el.animate(
        [
          { transform: `translate(0, 0) ${base} scale(${scale})`, color: getComputedStyle(el).color },
          { transform: `translate(${dx}px, ${dy}px) ${base} scale(1)`, color: getComputedStyle(mark).color },
        ],
        { duration: MOVE_FOR, easing: EASE, fill: "forwards" }
      );
      // The cream fades away to reveal the photo; no wipe.
      bgAnim = bg?.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: MOVE_FOR * 0.85, easing: "ease-in-out", fill: "forwards",
      });
      anim.onfinish = () => {
        mark.style.opacity = ""; // hand over to the real wordmark
        if (root.current) root.current.style.display = "none";
      };
    }, Math.max(0, MOVE_AT - performance.now()));

    return () => {
      window.clearTimeout(timer);
      anim?.cancel();
      bgAnim?.cancel();
      mark.style.opacity = "";
    };
  }, []);

  return (
    <div className="intro" ref={root} aria-hidden="true">
      <div className="intro-bg" />
      <p className="intro-word" ref={word}>
        {"ZARIYA".split("").map((c, i) => (
          <span key={i} style={{ "--i": i } as React.CSSProperties}>{c}</span>
        ))}
      </p>
    </div>
  );
}
