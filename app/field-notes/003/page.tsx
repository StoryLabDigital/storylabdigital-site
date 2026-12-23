import type { Metadata } from "next";
import { share } from "@/data/share";
import Link from "next/link";

import SiteShell from "../../components/site/SiteShell";

const pdfUrl =
  "/field-notes/notebook-003-where-ideas-actually-die.pdf";

export const metadata: Metadata = {
  title: "Where Ideas Actually Die | Field Notes 003",
  description: "Six quiet places good ideas go missing, and what it takes to open an online store anyway.",
  alternates: { canonical: "/field-notes/003" },
  ...share({ title: "Where Ideas Actually Die | Field Notes 003", description: "Six quiet places good ideas go missing, and what it takes to open an online store anyway. Collected by Quill at StoryLabDigital.", path: "/field-notes/003", type: "article" }),
};

const places = [
  { name: "The notebook", text: "Shrink the idea to one product, for one person you could name." },
  { name: "The meeting", text: "Marketplace or your own site. Pick one and close the tabs." },
  { name: "The permission", text: "Name it, price it, do the homework once." },
  { name: "Almost ready", text: "One honest listing is enough to open with." },
  { name: "The second-guess", text: "Fix mistakes today. Leave opinions for two weeks." },
  { name: "The silence", text: "Nobody walks past an online store. Tell people, by name." },
];

export default function FieldNotes003Page() {
  return (
    <SiteShell current="notebook">
      <section className="phero" aria-labelledby="n3-title">
        <div className="container phero__grid phero__grid--cover">
          <div className="notebook__cover notebook__cover--hero">
            <img src="/field-notes/notebook-003-cover.jpg" alt="Field Notes 003: Where Ideas Actually Die" width={1653} height={2339} fetchPriority="high" />
          </div>
          <div className="phero__text">
            <p className="phero__crumb">
              <Link href="/field-notes">Quill&apos;s Notebook</Link>, Field Notes 003
            </p>
            <h1 id="n3-title">Where Ideas Actually Die</h1>
            <p className="lead">A short publication about the quiet places good ideas go missing, and what it takes to open an online store anyway.</p>
            <blockquote className="pull">&ldquo;Nobody decides to abandon an idea. They just stop opening the page.&rdquo;</blockquote>
            <div className="phero__actions">
              <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className="btn btn--note">Read the publication</a>
              <a href={pdfUrl} download className="btn btn--ticket">Download the PDF</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section band" aria-labelledby="pl-title">
        <div className="container">
          <div className="head">
            <h2 id="pl-title">Six places, one door</h2>
            <div className="head__side">
              <p className="lead">Notebook 002 found five of them. Opening a shop showed us the sixth.</p>
            </div>
          </div>
          <ol className="steps steps--6">
            {places.map((place) => (
              <li key={place.name}>
                <h3>{place.name}</h3>
                <p>{place.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="shop-title">
        <div className="container fit">
          <div>
            <p className="books3__tag" style={{ display: "inline-block" }}>Field Note 12</p>
            <h2 id="shop-title" className="h-title" style={{ marginTop: "var(--space-md)" }}>What our own shop looked like</h2>
            <p><Link href="/kids" className="link">Visit StoryLabDigital Kids</Link></p>
          </div>
          <div>
            <ul>
              <li>Day one: one book. No sales. No reviews.</li>
              <li>Day three: three books and a bundle.</li>
              <li>First week: the first sale, and the first five-star review.</li>
              <li>Today: still small. Still open.</li>
            </ul>
            <p className="tip" style={{ marginTop: "var(--space-xl)" }}>
              <img src="/quill/quill-coffee.webp" alt="" width={56} height={56} loading="lazy" />
              <span>From Quill&apos;s desk: the first draft met a cup of coffee and lost. I have since bought a lid.</span>
            </p>
          </div>
        </div>
      </section>

      <section className="section--quote band" aria-labelledby="close-title">
        <div className="container close">
          <div>
            <h2 id="close-title">Closed is the default. Open is a decision.</h2>
            <p className="scribble" style={{ marginTop: "var(--space-md)" }}>Notebook closed. Coffee intact. Tomorrow we open.</p>
          </div>
          <div className="close__actions">
            <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className="btn btn--note">Open Field Notes 003</a>
            <Link href="/field-notes" className="link">Back to the notebook</Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
