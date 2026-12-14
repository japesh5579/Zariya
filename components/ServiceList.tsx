"use client";

import Image from "next/image";
import { useState } from "react";

import editorial from "@/public/img/editorial.jpg";
import cafe from "@/public/img/cafe.jpg";
import camera from "@/public/img/camera.jpg";
import creator from "@/public/img/creator.jpg";
import fashion from "@/public/img/fashion.jpg";

const services = [
  {
    title: "Creator campaigns",
    img: editorial,
    text: "From a single launch post to a season-long programme, we plan, cast and run campaigns with creators your audience already follows.",
    tags: ["Strategy", "Creator casting", "Briefs & approvals"],
  },
  {
    title: "Launches & experiences",
    img: cafe,
    text: "Openings, tastings and creator evenings, designed to be filmed, shared and remembered long after the night ends.",
    tags: ["Event concept", "Guest curation", "On-site content"],
  },
  {
    title: "Content production",
    img: camera,
    text: "Reels, UGC and product stories shot by creators and our own crew, delivered ready for your feed and your ads.",
    tags: ["Reels", "UGC", "Photography"],
  },
  {
    title: "Creator management",
    img: creator,
    text: "Representation for a small circle of creators: brand partnerships, fair rates and a clear path to growth.",
    tags: ["Partnerships", "Negotiation", "Growth planning"],
  },
  {
    title: "Strategy & reporting",
    img: fashion,
    text: "Always-on creator programmes with monthly reviews, so every rupee is accounted for and every month is sharper than the last.",
    tags: ["Planning", "Analytics", "Monthly reviews"],
  },
];

export default function ServiceList() {
  const [active, setActive] = useState(0);

  return (
    <div className="svc">
      <aside className="svc-aside">
        <div className="label reveal"><span className="num">02</span> Services</div>
        <h2 className="reveal">What we make <em>together</em></h2>
        <p className="svc-intro reveal">
          Five disciplines, one small team. Engage us for a single campaign or a year-long partnership.
        </p>
        <div className="svc-visual reveal" aria-hidden="true">
          {services.map((s, i) => (
            <Image
              key={s.title}
              src={s.img}
              alt=""
              placeholder="blur"
              sizes="(max-width: 980px) 0px, 34vw"
              className={i === active ? "on" : ""}
            />
          ))}
          <span className="svc-count">
            {String(active + 1).padStart(2, "0")} <i>/</i> {String(services.length).padStart(2, "0")}
          </span>
        </div>
      </aside>

      <ol className="svc-list">
        {services.map((s, i) => (
          <li
            key={s.title}
            className={`svc-item reveal${i === active ? " active" : ""}`}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            tabIndex={0}
          >
            <span className="svc-num">{String(i + 1).padStart(2, "0")}</span>
            <div className="svc-body">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul className="svc-tags">
                {s.tags.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
