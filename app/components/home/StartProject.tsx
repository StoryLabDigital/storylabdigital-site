"use client";

import { useState } from "react";

const FORMSPREE_ID = "xzdwlaby";

function CoffeeCup() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 2v2" /><path d="M14 2v2" /><path d="M6 2v2" /><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" />
    </svg>
  );
}

type Mode = "brief" | "meet";
type Status = "idle" | "sending" | "sent" | "error";

const statusText: Record<Status, string> = {
  idle: "",
  sending: "Sending…",
  sent: "Thanks, it's in. Chris will reply by email.",
  error: "That didn't go through. Try again in a minute, or email hello@storylabdigital.co.za.",
};

export default function StartProject({ initialProject = "Studio project" }: { initialProject?: string }) {
  const [mode, setMode] = useState<Mode>("brief");
  const [status, setStatus] = useState<Status>("idle");

  const select = (next: Mode) => {
    setMode(next);
    setStatus("idle");
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    let firstBad: HTMLElement | null = null;
    form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea, select").forEach((el) => {
      const ok = el.checkValidity();
      if (ok) el.removeAttribute("aria-invalid");
      else {
        el.setAttribute("aria-invalid", "true");
        firstBad ??= el;
      }
    });
    if (firstBad) {
      (firstBad as HTMLElement).focus();
      setStatus("idle");
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries());
    try {
      setStatus("sending");
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          formName: mode === "brief" ? "StoryLabDigital Project Brief" : "StoryLabDigital Meet and Greet Request",
          ...data,
        }),
      });
      if (!response.ok) {
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="sheet crop">
      <div className="seg" role="tablist" aria-label="How would you like to start?" onKeyDown={(e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); const next = mode === "brief" ? "meet" : "brief"; select(next); document.getElementById(`tab-${next}`)?.focus(); } }}>
        <button type="button" role="tab" id="tab-brief" aria-controls="panel-brief" aria-selected={mode === "brief"} tabIndex={mode === "brief" ? 0 : -1} onClick={() => select("brief")}>
          Send a brief
        </button>
        <button type="button" role="tab" id="tab-meet" aria-controls="panel-meet" aria-selected={mode === "meet"} tabIndex={mode === "meet" ? 0 : -1} onClick={() => select("meet")}>
          <CoffeeCup />
          Rather talk it through?
        </button>
      </div>

      <div role="tabpanel" id="panel-brief" aria-labelledby="tab-brief" hidden={mode !== "brief"}>
        <form className="form" onSubmit={onSubmit} noValidate>
          <div className="field">
            <label htmlFor="b-name">Your name</label>
            <input id="b-name" name="name" type="text" autoComplete="name" required />
          </div>
          <div className="field">
            <label htmlFor="b-email">Email</label>
            <input id="b-email" name="email" type="email" autoComplete="email" required />
          </div>
          <div className="field">
            <label htmlFor="b-company">Company</label>
            <input id="b-company" name="company" type="text" autoComplete="organization" />
          </div>
          <div className="field">
            <label htmlFor="b-type">What are we making?</label>
            <select id="b-type" name="project" defaultValue={initialProject}>
              {(["Studio project", "Digital Academy", "The Lab", "Not sure yet"].includes(initialProject)
                ? ["Studio project", "Digital Academy", "The Lab", "Not sure yet"]
                : [initialProject, "Studio project", "Digital Academy", "The Lab", "Not sure yet"]
              ).map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
          <div className="field field--wide">
            <label htmlFor="b-message">What should people understand or remember?</label>
            <textarea id="b-message" name="message" required />
          </div>
          <div className="form__foot">
            <button type="submit" className="btn btn--note" disabled={status === "sending"} aria-busy={status === "sending"}>
              Send the brief
            </button>
            <p className="form__status" role="status" data-state={status}>
              {statusText[status]}
            </p>
          </div>
        </form>
      </div>

      <div role="tabpanel" id="panel-meet" aria-labelledby="tab-meet" hidden={mode !== "meet"}>
        <form className="form" onSubmit={onSubmit} noValidate>
          <div className="field">
            <label htmlFor="m-name">Your name</label>
            <input id="m-name" name="name" type="text" autoComplete="name" required />
          </div>
          <div className="field">
            <label htmlFor="m-email">Email</label>
            <input id="m-email" name="email" type="email" autoComplete="email" required />
          </div>
          <div className="field">
            <label htmlFor="m-how">How should we meet?</label>
            <select id="m-how" name="meeting" defaultValue="Video call">
              <option>Video call</option>
              <option>Phone call</option>
              <option>Coffee in Cape Town</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="m-when">When suits you?</label>
            <input id="m-when" name="when" type="text" placeholder="e.g. Tuesday mornings" />
          </div>
          <div className="field field--wide">
            <label htmlFor="m-note">Anything to know first? (optional)</label>
            <textarea id="m-note" name="message" />
          </div>
          <div className="form__foot">
            <button type="submit" className="btn btn--note" disabled={status === "sending"} aria-busy={status === "sending"}>
              <CoffeeCup />
              Ask for a meet and greet
            </button>
            <p className="form__status" role="status" data-state={status}>
              {statusText[status]}
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
