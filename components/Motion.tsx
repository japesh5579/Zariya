"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Site-wide motion:
 *  - Lenis smooth scrolling (respects reduced-motion)
 *  - `.reveal` and `.mask` elements animate in when they enter the viewport
 *  - `[data-parallax]` elements drift gently against the scroll
 */
export default function Motion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.085,
      anchors: { offset: -60 },
      respectReducedMotion: true,
    });

    // Reveal on scroll. A fully clipped `.mask` counts as invisible to the
    // observer, so masks are triggered by watching their parent instead.
    const targets = new Map<Element, HTMLElement[]>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (targets.get(e.target) ?? []).forEach((el) => el.classList.add("in"));
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    const watch = (trigger: Element, el: HTMLElement) => {
      const list = targets.get(trigger);
      if (list) list.push(el);
      else { targets.set(trigger, [el]); io.observe(trigger); }
    };
    document.querySelectorAll<HTMLElement>(".reveal").forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 80}ms`;
      watch(el, el);
    });
    document.querySelectorAll<HTMLElement>(".mask").forEach((el) => watch(el.parentElement ?? el, el));

    // Parallax
    const layers = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      for (const el of layers) {
        const box = (el.parentElement ?? el).getBoundingClientRect();
        if (box.bottom < -100 || box.top > vh + 100) continue;
        const speed = parseFloat(el.dataset.parallax || "0.1");
        const offset = (box.top + box.height / 2 - vh / 2) * -speed;
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      }
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    if (!reduced && layers.length) {
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    }

    return () => {
      lenis.destroy();
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
