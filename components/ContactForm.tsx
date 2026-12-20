"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";

type Kind = "Brand" | "Creator";

export default function ContactForm() {
  const [kind, setKind] = useState<Kind>("Brand");
  const [note, setNote] = useState("");
  const [invalid, setInvalid] = useState<string[]>([]);

  // "Apply as a creator" buttons elsewhere on the page switch the form to Creator.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest('[data-enquiry="creator"]')) setKind("Creator");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const isCreator = kind === "Creator";

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const missing = ["name", "contact"].filter((k) => !d[k]?.trim());
    setInvalid(missing);
    if (missing.length) {
      setNote("Please add your name and a way to reach you.");
      return;
    }

    const body = [
      `New ${kind.toLowerCase()} enquiry — Zariya`,
      `Name: ${d.name}`,
      `${isCreator ? "Instagram" : "Brand"}: ${d.org || "-"}`,
      `Contact: ${d.contact}`,
      !isCreator ? `Looking for: ${d.need}` : null,
      d.message ? `Message: ${d.message}` : null,
    ].filter(Boolean).join("\n");

    if (SITE.whatsapp) {
      window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(body)}`, "_blank", "noopener");
    } else {
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`${kind} enquiry — ${d.name}`)}&body=${encodeURIComponent(body)}`;
    }
    setNote(SITE.whatsapp ? "WhatsApp is opening with your message. Just press send." : "Thank you. Your message is ready to send.");
  };

  const field = (name: string) => `field${invalid.includes(name) ? " invalid" : ""}`;

  return (
    <form className="contact-form reveal" onSubmit={submit} noValidate>
      <fieldset className="toggle">
        <legend className="sr-only">I am a</legend>
        {(["Brand", "Creator"] as Kind[]).map((k) => (
          <label key={k}>
            <input type="radio" name="type" value={k} checked={kind === k} onChange={() => setKind(k)} />
            <span>I&apos;m a {k.toLowerCase()}</span>
          </label>
        ))}
      </fieldset>

      <div className={field("name")}>
        <label htmlFor="f-name">Your name</label>
        <input id="f-name" name="name" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="f-org">{isCreator ? "Instagram handle" : "Brand or business"}</label>
        <input id="f-org" name="org" />
      </div>
      <div className={field("contact")}>
        <label htmlFor="f-contact">Phone or email</label>
        <input id="f-contact" name="contact" required />
      </div>
      {!isCreator && (
        <div className="field">
          <label htmlFor="f-need">What are you looking for?</label>
          <select id="f-need" name="need" defaultValue="Creator campaign">
            <option>Creator campaign</option>
            <option>Launch or event</option>
            <option>Content production</option>
            <option>Ongoing programme</option>
            <option>Not sure yet</option>
          </select>
        </div>
      )}
      <div className="field">
        <label htmlFor="f-msg">A few words</label>
        <textarea id="f-msg" name="message" rows={3} />
      </div>
      <button type="submit" className="btn">Send on WhatsApp</button>
      <p className="form-note" role="status" aria-live="polite">{note}</p>
    </form>
  );
}
