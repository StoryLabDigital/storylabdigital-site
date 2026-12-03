import Link from "next/link";

import SiteShell from "./components/site/SiteShell";

export default function NotFound() {
  return (
    <SiteShell current="home">
      <section className="phero" aria-labelledby="nf-title">
        <div className="container phero__grid">
          <div className="phero__text">
            <h1 id="nf-title">This page wandered off</h1>
            <p className="lead">The link may be old, or the page may have moved during the redesign.</p>
            <div className="phero__actions">
              <Link href="/" className="btn btn--note">Back to the studio</Link>
              <Link href="/work" className="btn btn--ticket">See the work</Link>
            </div>
          </div>
          <div className="phero__visual desk-quill">
            <img src="/quill/quill-field-notes.webp" alt="Quill checking his notebook" width={1024} height={1536} />
            <p className="note">
              I checked my notebook. Not here. Try the homepage?
              <span className="note__who"><strong>Quill</strong>, Employee #1</span>
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
