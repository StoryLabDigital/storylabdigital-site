import type { Metadata } from "next";
import { share } from "@/data/share";
import Link from "next/link";

import StartProject from "../components/home/StartProject";
import SiteShell from "../components/site/SiteShell";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a conversation with StoryLabDigital about a brand film, animated learning, a digital academy or a Lab request.",
  alternates: { canonical: "/contact" },
  ...share({ title: "Contact | StoryLabDigital", description: "Bring the problem, the half-formed thought or the idea worth building. Send a brief or ask for a meet and greet.", path: "/contact" }),
};

type ContactPageProps = {
  searchParams: Promise<{
    project?: string | string[];
  }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const projectParam = (await searchParams).project;
  const initialProject = Array.isArray(projectParam)
    ? projectParam[0] ?? ""
    : projectParam ?? "";

  return (
    <SiteShell current="home">
      <section className="phero phero--short" aria-labelledby="c-title">
        <div className="container phero__grid">
          <div className="phero__text">
            <h1 id="c-title">Start with the idea</h1>
            <p className="lead">Bring the problem, the half-formed thought or the thing that has been sitting in your head longer than it should.</p>
          </div>
          <div className="phero__side">
            <p className="note note--flat">
              Messy ideas welcome. I&apos;ll put the kettle on.
              <span className="note__who"><strong>Quill</strong>, Employee #1</span>
            </p>
          </div>
        </div>
      </section>

      <section id="start" className="section section--tight" aria-labelledby="start-title">
        <div className="container start">
          <div className="start__facts">
            <div>
              <h2 id="start-title">Let&apos;s build something worth remembering</h2>
              <p className="lead" style={{ marginTop: "var(--space-lg)" }}>Send a short brief, or ask for a meet and greet first.</p>
            </div>
            <dl>
              <div>
                <dt>Email</dt>
                <dd><a href="mailto:hello@storylabdigital.co.za" className="link">hello@storylabdigital.co.za</a></dd>
              </div>
              <div>
                <dt>Who you&apos;ll work with</dt>
                <dd>Chris and Quill, from the first question to the final frame.</dd>
              </div>
              <div>
                <dt>Studio</dt>
                <dd>Cape Town, working worldwide</dd>
              </div>
              <div>
                <dt>Smaller request?</dt>
                <dd><Link href="/the-lab" className="link">Send it to The Lab</Link></dd>
              </div>
              <div>
                <dt>Elsewhere</dt>
                <dd><a href={siteConfig.social.linkedin} className="link" rel="noopener">LinkedIn</a></dd>
              </div>
            </dl>
          </div>
          <StartProject initialProject={initialProject || "Studio project"} />
        </div>
      </section>

      <section className="section--quote band" aria-labelledby="clear-title">
        <div className="container fit">
          <div>
            <h2 id="clear-title" className="h-title">Clear thinking first, production second</h2>
          </div>
          <div>
            <p className="prose">We don&apos;t force every request into a service package. The right format comes after the right question.</p>
            <p className="prose" style={{ marginTop: "var(--space-md)" }}>
              Need a website, Shopify store or a system built, not just a story told? That&apos;s{" "}
              <Link href="https://www.40plus.co.za" target="_blank" rel="noreferrer" className="link">40 Plus Consulting</Link>.
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
