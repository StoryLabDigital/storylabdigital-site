"use client";

import { useState, type FormEvent } from "react";


const FORMSPREE_ID = "xzdwlaby";

type FormStatus = "idle" | "sending" | "sent" | "error";

type LabFormData = {
  name: string;
  email: string;
  whatsapp: string;
  company: string;
  projectType: string;
  deadline: string;
  budget: string;
  references: string;
  idea: string;
  consent: boolean;
};

const initialForm: LabFormData = {
  name: "",
  email: "",
  whatsapp: "",
  company: "",
  projectType: "",
  deadline: "",
  budget: "",
  references: "",
  idea: "",
  consent: false,
};

const projectTypes = [
  "AI image creation",
  "Short AI video",
  "Voice-over",
  "Avatar video",
  "Social reel",
  "Custom Lab request",
];

const budgetRanges = [
  "Under R500",
  "R500 – R1,500",
  "R1,500 – R5,000",
  "R5,000+",
  "Not sure yet",
];

export default function LabRequestForm() {
  const [form, setForm] = useState<LabFormData>(initialForm);
  const [status, setStatus] = useState<FormStatus>("idle");

  const updateField = <Key extends keyof LabFormData>(
    key: Key,
    value: LabFormData[Key],
  ) => {
    setForm((current) => ({
      ...current,
      [key]: value,
    }));

    if (status === "error") {
      setStatus("idle");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.projectType ||
      !form.budget ||
      !form.idea.trim() ||
      !form.consent
    ) {
      return;
    }

    try {
      setStatus("sending");

      const response = await fetch(
        `https://formspree.io/f/${FORMSPREE_ID}`,
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            formName: "StoryLabDigital Lab Request",
            sendTo: "thelab@storylabdigital.co.za",
            name: form.name.trim(),
            email: form.email.trim(),
            whatsapp: form.whatsapp.trim(),
            company: form.company.trim(),
            projectType: form.projectType,
            deadline: form.deadline.trim(),
            budget: form.budget,
            references: form.references.trim(),
            idea: form.idea.trim(),
            consent: form.consent,
          }),
        },
      );

      if (!response.ok) {
        throw new Error("The request could not be submitted.");
      }

      setForm(initialForm);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="sheet crop received" role="status" aria-live="polite">
        <h3>Your idea is officially in The Lab.</h3>
        <p className="lead">We&rsquo;ll review the request and send a clear creation estimate within 24 business hours.</p>
        <button type="button" onClick={() => setStatus("idle")} className="btn btn--ticket">
          Send another idea
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="sheet crop form" noValidate={false}>
      <div className="field">
        <label htmlFor="lab-name">Name (required)</label>
        <input id="lab-name" name="name" type="text" autoComplete="name" required value={form.name} onChange={(event) => updateField("name", event.target.value)} placeholder="Your name" />
      </div>
      <div className="field">
        <label htmlFor="lab-email">Email (required)</label>
        <input id="lab-email" name="email" type="email" autoComplete="email" required value={form.email} onChange={(event) => updateField("email", event.target.value)} placeholder="you@company.com" />
      </div>
      <div className="field">
        <label htmlFor="lab-whatsapp">WhatsApp</label>
        <input id="lab-whatsapp" name="whatsapp" type="tel" autoComplete="tel" value={form.whatsapp} onChange={(event) => updateField("whatsapp", event.target.value)} placeholder="+27" />
      </div>
      <div className="field">
        <label htmlFor="lab-company">Company</label>
        <input id="lab-company" name="company" type="text" autoComplete="organization" value={form.company} onChange={(event) => updateField("company", event.target.value)} placeholder="Company or organisation" />
      </div>
      <div className="field">
        <label htmlFor="lab-project-type">What do you need? (required)</label>
        <select id="lab-project-type" name="projectType" required value={form.projectType} onChange={(event) => updateField("projectType", event.target.value)}>
          <option value="" disabled>Select a request type</option>
          {projectTypes.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="lab-deadline">Deadline</label>
        <input id="lab-deadline" name="deadline" type="text" value={form.deadline} onChange={(event) => updateField("deadline", event.target.value)} placeholder="When do you need it?" />
      </div>
      <div className="field">
        <label htmlFor="lab-budget">Budget range (required)</label>
        <select id="lab-budget" name="budget" required value={form.budget} onChange={(event) => updateField("budget", event.target.value)}>
          <option value="" disabled>Select a budget range</option>
          {budgetRanges.map((range) => (
            <option key={range} value={range}>{range}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="lab-references">Reference links</label>
        <input id="lab-references" name="references" type="text" value={form.references} onChange={(event) => updateField("references", event.target.value)} placeholder="Links, examples or inspiration" />
      </div>
      <div className="field field--wide">
        <label htmlFor="lab-idea">Describe the idea (required)</label>
        <textarea id="lab-idea" name="idea" required rows={7} value={form.idea} onChange={(event) => updateField("idea", event.target.value)} placeholder="What you want created, where it needs to work and anything else that might help." />
      </div>
      <label className="check">
        <input name="consent" type="checkbox" required checked={form.consent} onChange={(event) => updateField("consent", event.target.checked)} />
        <span>I understand that each request is reviewed and quoted before production begins. (required)</span>
      </label>
      <div className="form__foot">
        <button type="submit" disabled={status === "sending"} aria-busy={status === "sending"} className="btn btn--note">
          {status === "sending" ? "Sending…" : "Send the idea"}
        </button>
        <p className="form__status" data-state={status === "error" ? "error" : "idle"} aria-live="polite">
          {status === "error" ? "Something went wrong. Please try again or email hello@storylabdigital.co.za." : ""}
        </p>
      </div>
    </form>
  );
}
