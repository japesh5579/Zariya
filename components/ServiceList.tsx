"use client";

import { useState } from "react";
import PhoneReel from "@/components/PhoneReel";

import beauty from "@/public/img/beauty.jpg";
import cafe from "@/public/img/cafe.jpg";
import camera from "@/public/img/camera.jpg";
import creator from "@/public/img/creator.jpg";
import fashion from "@/public/img/fashion.jpg";

const services = [
  {
    title: "Creator campaigns",
    img: beauty,
    cap: "Bridal glow in 10 minutes ✨ full routine below", chip: "4 creators · 1 launch week",
    text: "From a single launch post to a season-long programme, we plan, cast and run campaigns with creators your audience already follows.",
    tags: ["Strategy", "Creator casting", "Briefs & approvals"],
  },
  {
    title: "Launches & experiences",
    img: cafe,
    cap: "Inside the new café everyone's talking about ☕", chip: "Opening night · 12 creators invited",
    text: "Openings, tastings and creator evenings, designed to be filmed, shared and remembered long after the night ends.",
    tags: ["Event concept", "Guest curation", "On-site content"],
  },
  {
    title: "Content production",
    img: camera,
    cap: "Behind the shoot 📸 your next ad, made by creators", chip: "8 Reels · ready for ads",
    text: "Reels, UGC and product stories shot by creators and our own crew, delivered ready for your feed and your ads.",
    tags: ["Reels", "UGC", "Photography"],
  },
  {
    title: "Creator management",
    img: creator,
    cap: "New collab coming soon 🤍 can you guess the brand?", chip: "Rates agreed · paid on time",
    text: "Representation for a small circle of creators: brand partnerships, fair rates and a clear path to growth.",
    tags: ["Partnerships", "Negotiation", "Growth planning"],
  },
  {
    title: "Strategy & reporting",
    img: fashion,
    cap: "3 ways to wear one kurta set 🤍 which is your fave?", chip: "Monthly report · what to do next",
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
            <div key={s.title} className={`svc-phone${i === active ? " on" : ""}`}>
              <PhoneReel img={s.img} alt="" handle="@yourcreator" likes={["9.1K", "14.2K", "6.3K", "11.7K", "7.8K"][i]} comments={["246", "402", "157", "330", "189"][i]} caption={s.cap} sizes="240px" eager />
            </div>
          ))}
          <p className="svc-chip" key={active}>{services[active].chip}</p>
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
