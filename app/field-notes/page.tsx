import type { Metadata } from "next";
import { share } from "@/data/share";
import Link from "next/link";

import SiteShell from "../components/site/SiteShell";

export const metadata: Metadata = {
  title: "Quill's Notebook",
  description: "Ideas, observations and creative experiments collected by Quill at StoryLabDigital.",
  alternates: { canonical: "/field-notes" },
  ...share({ title: "Quill's Notebook | StoryLabDigital", description: "Field Notes from the StoryLabDigital archive, collected by Quill, Employee #1.", path: "/field-notes" }),
};

export default function FieldNotesPage() {
  return (
    <SiteShell current="notebook">
      <section className="phero" aria-labelledby="fn-title">
        <div className="container phero__grid">
          <div className="phero__text">
            <p className="phero__crumb">Field Notes from the StoryLabDigital archive</p>
            <h1 id="fn-title">Quill&apos;s Notebook</h1>
            <p className="lead">Observations collected while turning ideas into things people can see, use, question and remember.</p>
            <div className="phero__actions">
              <Link href="/field-notes/003" className="btn btn--note">Read the latest notebook</Link>
            </div>
          </div>
          <div className="phero__visual desk-quill">
            <img src="/quill/quill-field-notes.webp" alt="Quill holding a field notebook and coffee" width={1024} height={1536} fetchPriority="high" />
            <p className="note">
              Filed by Quill, Employee #1. StoryLabDigital, Cape Town.
              <span className="note__who">Coffee: always</span>
            </p>
          </div>
        </div>
      </section>

      <section className="section band" aria-labelledby="nb-title">
        <div className="container">
          <div className="head">
            <h2 id="nb-title">Active notebooks</h2>
            <div className="head__side">
              <p className="scribble">People wait for confidence. Confidence usually arrives after starting.</p>
            </div>
          </div>
          <ul className="notebooks">
            <li>
              <Link href="/field-notes/003" className="notebook">
                <span className="notebook__cover">
                  <img src="/field-notes/notebook-003-cover.jpg" alt="Where Ideas Actually Die cover" width={1653} height={2339} loading="lazy" />
                </span>
                <span className="notebook__body">
                  <span className="books3__tag">Notebook 003, the latest</span>
                  <span className="notebook__title">Where Ideas Actually Die</span>
                  <span className="notebook__text">Six quiet places good ideas go missing, and what it takes to open an online store anyway. Now fully dried off.</span>
                  <span className="link">Enter the notebook</span>
                </span>
              </Link>
            </li>
            <li>
              <Link href="/field-notes/002" className="notebook">
                <span className="notebook__cover">
                  <img src="/field-notes/notebook-002-cover.jpg" alt="How to Turn an Idea Into Something Real cover" width={1654} height={2339} loading="lazy" />
                </span>
                <span className="notebook__body">
                  <span className="books3__tag">Notebook 002</span>
                  <span className="notebook__title">How to Turn an Idea Into Something Real</span>
                  <span className="notebook__text">A field guide about the distance between thinking and making, and how to cross it.</span>
                  <span className="link">Enter the notebook</span>
                </span>
              </Link>
            </li>
            <li>
              <a href="/field-notes/StoryLabDigital_FieldNotes_Issue001_Interactive.pdf" target="_blank" rel="noopener noreferrer" className="notebook">
                <span className="notebook__cover">
                  <img src="/field-notes/field-notes-issue-001-cover.jpg" alt="Ideas Worth Remembering cover" width={1050} height={1485} loading="lazy" />
                </span>
                <span className="notebook__body">
                  <span className="books3__tag">Notebook 001, from the archive</span>
                  <span className="notebook__title">Ideas Worth Remembering</span>
                  <span className="notebook__text">The first entry from the StoryLabDigital archive: thoughts on ideas, difference and creating with purpose.</span>
                  <span className="link">Open the publication (PDF)</span>
                </span>
              </a>
            </li>
          </ul>
        </div>
      </section>
    </SiteShell>
  );
}
