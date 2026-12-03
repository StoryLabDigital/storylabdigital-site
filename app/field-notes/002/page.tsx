import type { Metadata } from "next";
import Link from "next/link";

import SiteShell from "../../components/site/SiteShell";

const pdfUrl =
  "/field-notes/notebook-002-how-to-turn-an-idea-into-something-real.pdf";

export const metadata: Metadata = {
  title:
    "How to Turn an Idea Into Something Real | Field Notes 002 | StoryLabDigital",
  description:
    "A field guide about the distance between thinking and making — and how to cross it.",
  openGraph: {
    title: "How to Turn an Idea Into Something Real",
    description:
      "Field Notes 002, collected by Quill at StoryLabDigital.",
    type: "article",
    images: [
      {
        url: "/field-notes/notebook-002-cover.jpg",
        width: 1200,
        height: 1600,
        alt: "How to Turn an Idea Into Something Real",
      },
    ],
  },
};

const stages = ["Spark", "Question", "Story", "Sketch", "Prototype", "Test", "Refine", "Launch"];

export default function FieldNotes002Page() {
  return (
    <SiteShell current="notebook">
      <section className="phero" aria-labelledby="n2-title">
        <div className="container phero__grid phero__grid--cover">
          <div className="notebook__cover notebook__cover--hero">
            <img src="/field-notes/notebook-002-cover.jpg" alt="Field Notes 002: How to Turn an Idea Into Something Real" width={1654} height={2339} fetchPriority="high" />
          </div>
          <div className="phero__text">
            <p className="phero__crumb">
              <Link href="/field-notes">Quill&apos;s Notebook</Link>, Field Notes 002
            </p>
            <h1 id="n2-title">How to Turn an Idea Into Something Real</h1>
            <p className="lead">A short publication about the distance between thinking and making, and how to cross it.</p>
            <blockquote className="pull">&ldquo;Every business, product and movement you admire began as a sentence somebody almost didn&apos;t write down.&rdquo;</blockquote>
            <div className="phero__actions">
              <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className="btn btn--note">Read the publication</a>
              <a href={pdfUrl} download className="btn btn--ticket">Download the PDF</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section band" aria-labelledby="bp-title">
        <div className="container">
          <div className="head">
            <h2 id="bp-title">Eight stations, one crossing</h2>
            <div className="head__side">
              <p className="lead">The blueprint inside Notebook 002.</p>
            </div>
          </div>
          <ol className="steps steps--8">
            {stages.map((stage) => (
              <li key={stage}>
                <h3>{stage}</h3>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="die-title">
        <div className="container fit">
          <div>
            <p className="books3__tag" style={{ display: "inline-block" }}>Field Note 13</p>
            <h2 id="die-title" className="h-title" style={{ marginTop: "var(--space-md)" }}>Where ideas actually die</h2>
          </div>
          <div>
            <ul>
              <li>In notebooks that were never reopened.</li>
              <li>In meetings that ended with &ldquo;let&apos;s think about it.&rdquo;</li>
              <li>In the wait for permission nobody was going to give.</li>
              <li>In the gap between &ldquo;almost ready&rdquo; and &ldquo;ready.&rdquo;</li>
            </ul>
            <p className="tip" style={{ marginTop: "var(--space-xl)" }}>
              <img src="/quill/quill-coffee.webp" alt="" width={56} height={56} loading="lazy" />
              <span>From Quill&apos;s desk: ideas don&apos;t disappear. People stop carrying them.</span>
            </p>
          </div>
        </div>
      </section>

      <section className="section--quote band" aria-labelledby="close-title">
        <div className="container close">
          <div>
            <h2 id="close-title">Ideas are free. Execution is rare.</h2>
            <p className="scribble" style={{ marginTop: "var(--space-md)" }}>Notebook closed. Coffee cold. Tomorrow we build again.</p>
          </div>
          <div className="close__actions">
            <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className="btn btn--note">Open Field Notes 002</a>
            <Link href="/field-notes" className="link">Back to the notebook</Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
