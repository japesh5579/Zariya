"use client";

import { useState } from "react";

/** Campaign goals a brand can pick; each shows how we would approach it. */
const goals = [
  { name: "Launch something new", idea: "A small wave of creators posting in the same week, so the launch feels everywhere at once." },
  { name: "Fill tables this weekend", idea: "Local food creators visit, post on Thursday, and share an offer that is only good till Sunday." },
  { name: "Sell out a festive drop", idea: "Styling reels two weeks before the festival, then a creator code for the final push." },
  { name: "Bring people to the store", idea: "Walk-through reels that show exactly where you are and what is waiting inside." },
  { name: "Build trust before people buy", idea: "Honest try-on and review videos from creators whose followers trust their opinion." },
  { name: "Fresh content for ads", idea: "Creator videos made to be reused, with the rights agreed upfront for your ads and website." },
  { name: "Grow our Instagram", idea: "Collab posts that appear on both feeds, so the creator's followers find your page." },
];

function summary(n: number) {
  if (n === 0) return "Pick one or more.";
  if (n === 1) return "A good place to start.";
  if (n === 2) return "These work well together.";
  return "That sounds like a full campaign.";
}

export default function Goals() {
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (g: string) =>
    setPicked((p) => (p.includes(g) ? p.filter((x) => x !== g) : [...p, g]));

  const chosen = goals.filter((g) => picked.includes(g.name));

  // Carry the picked goals into the contact form's message box.
  const plan = () => {
    const box = document.getElementById("f-msg") as HTMLTextAreaElement | null;
    if (box && !box.value.trim()) box.value = `We'd like to: ${picked.join(", ").toLowerCase()}.`;
  };

  return (
    <div className="goals">
      <div className="goal-chips reveal" role="group" aria-label="Campaign goals">
        {goals.map((g) => {
          const on = picked.includes(g.name);
          return (
            <button key={g.name} type="button" className="goal-chip" aria-pressed={on} onClick={() => toggle(g.name)}>
              {g.name}
              <span aria-hidden="true">{on ? "✓" : "+"}</span>
            </button>
          );
        })}
      </div>

      <div className="goal-result" aria-live="polite">
        <p className="hand goal-summary">{summary(picked.length)}</p>
        {chosen.length > 0 && (
          <>
            <ol className="goal-ideas">
              {chosen.map((g, i) => (
                <li key={g.name} style={{ "--i": i } as React.CSSProperties}>
                  <span className="goal-n">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{g.name}</h3>
                    <p>{g.idea}</p>
                  </div>
                </li>
              ))}
            </ol>
            <a href="#contact" className="btn" onClick={plan}>Plan this with us</a>
          </>
        )}
      </div>
    </div>
  );
}
