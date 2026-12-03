import type { Metadata } from "next";
import { share } from "@/data/share";
import Link from "next/link";

import { workItems } from "@/data/work";

import SiteShell from "../components/site/SiteShell";
import WorkGallery from "../components/WorkGallery";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected StoryLabDigital work: campaigns, explainers, animated learning series and corporate films.",
  alternates: { canonical: "/work" },
  ...share({ title: "Work | StoryLabDigital", description: "Campaigns, explainers, learning series and corporate films from a Cape Town studio.", path: "/work" }),
};

export default function WorkPage() {
  return (
    <SiteShell current="work">
      <section className="phero phero--short" aria-labelledby="work-title">
        <div className="container phero__grid">
          <div className="phero__text">
            <h1 id="work-title">Ideas made visible</h1>
            <p className="lead">Campaigns, explainers, learning series and corporate films, for clients and for the studio itself.</p>
          </div>
          <div className="phero__side">
            <p className="note note--flat">
              Every one of these started as a question. Press play on any of them.
              <span className="note__who"><strong>Quill</strong>, Employee #1</span>
            </p>
          </div>
        </div>
      </section>

      <section className="section section--tight" aria-label="Films">
        <div className="container">
          <WorkGallery items={workItems} />
        </div>
      </section>

      <section className="section--quote band" aria-labelledby="next-title">
        <div className="container close">
          <h2 id="next-title">Got something worth making?</h2>
          <div className="close__actions">
            <Link href="/#start" className="btn btn--note">Start a project</Link>
            <Link href="/the-lab" className="btn btn--ticket">Try The Lab</Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
