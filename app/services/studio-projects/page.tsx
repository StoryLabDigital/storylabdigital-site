import type { Metadata } from "next";
import { share } from "@/data/share";
import Link from "next/link";

import { testimonials } from "@/data/site";
import { workItems } from "@/data/work";

import StartProject from "../../components/home/StartProject";
import SiteShell from "../../components/site/SiteShell";

export const metadata: Metadata = {
  title: "Studio projects",
  description: "Brand films, animated learning series, explainers and AI-assisted production from StoryLabDigital, a Cape Town creative studio.",
  alternates: { canonical: "/services/studio-projects" },
  ...share({ title: "Studio projects | StoryLabDigital", description: "Brand films, learning series and explainers that make complex ideas stick, made with you.", path: "/services/studio-projects" }),
};

const formats = [
  {
    title: "Brand films and campaigns",
    text: "Films and campaigns built around a question worth asking, not a brief worth filling.",
    example: "What If, for StoryLabDigital",
    pic: "/home/rail/whatif.webp",
  },
  {
    title: "Animated learning series",
    text: "Complex material turned into series people finish, episode after episode.",
    example: "Save Squad, for Alexforbes",
    pic: "/home/rail/save-squad.webp",
  },
  {
    title: "Explainers and awareness",
    text: "Cyber awareness, reform and internal comms, made to land rather than just inform.",
    example: "Clickbait Chaos, for Datagr8",
    pic: "/home/rail/clickbait-chaos.webp",
  },
  {
    title: "AI-assisted production",
    text: "Concept art, avatars, voice-over and fast content, without the craft going missing.",
    example: "Concept work from The Lab",
    pic: "/lab/web/poster-1.webp",
  },
];

const quote = testimonials.find((t) => t.company === "Datagr8") ?? testimonials[0];

export default function StudioProjectsPage() {
  const rail = workItems.filter((w) => w.slug !== "save-squad");

  return (
    <SiteShell current="services">
      <section className="phero" aria-labelledby="sp-title">
        <div className="container phero__grid">
          <div className="phero__text">
            <p className="phero__crumb">
              <Link href="/#services">Services</Link>, studio projects
            </p>
            <h1 id="sp-title">Films that make complex ideas stick</h1>
            <p className="lead">Brand films, learning series and explainers, made with you.</p>
            <div className="phero__actions">
              <a href="#start" className="btn btn--note">Start a project</a>
              <a href="#films" className="btn btn--ticket">See the films</a>
            </div>
          </div>
          <div className="phero__visual">
            <div className="filmstrip">
              <div className="frame16" data-slot="sp-hero" data-alt="Reforms in the Roar, an explainer for Motswedi" data-kind="product">
                <img src="/home/reforms-in-the-roar.webp" alt="A lion, an elephant, a buffalo and a cheetah gathered on the savanna, from Reforms in the Roar" width={1600} height={851} fetchPriority="high" />
              </div>
            </div>
            <p className="note">
              Every film starts with one question: what should people remember?
              <span className="note__who"><strong>Quill</strong>, Employee #1</span>
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="make-title">
        <div className="container">
          <div className="head">
            <h2 id="make-title">What we make</h2>
            <div className="head__side">
              <p className="lead">Four kinds of work, often mixed in one project.</p>
            </div>
          </div>
          <ul className="formats">
            {formats.map((f, i) => (
              <li key={f.title} data-reveal style={{ ["--i" as string]: i }}>
                <div className="formats__pic" data-slot={`format-${i + 1}`} data-alt={f.example} data-kind="product">
                  <img src={f.pic} alt="" loading="lazy" width={960} height={540} />
                </div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
                <p className="formats__for">{f.example}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section band" aria-labelledby="how-title">
        <div className="container">
          <div className="head">
            <h2 id="how-title">How a project runs</h2>
            <div className="head__side">
              <p className="lead">You work with Chris and Quill from the first question to the final frame.</p>
              <p className="scribble">I take the notes. Chris takes the credit.</p>
            </div>
          </div>
          <ol className="steps">
            <li>
              <h3>Ask</h3>
              <p>We start with what people should remember, and who needs to remember it.</p>
            </li>
            <li>
              <h3>Plan</h3>
              <p>The story, the format and the look, agreed before anything is made.</p>
            </li>
            <li>
              <h3>Price</h3>
              <p>A price plan built around your project, not a package off a shelf.</p>
            </li>
            <li>
              <h3>Make</h3>
              <p>We make it with you, then hand over files ready for where they need to work.</p>
            </li>
          </ol>
          <p className="aftercare">
            <strong>After the project.</strong> Chris can stay on your team to look after what we made, from small updates to future upgrades.
          </p>
        </div>
      </section>

      <section id="films" className="section" aria-labelledby="films-title">
        <div className="container">
          <div className="head">
            <h2 id="films-title">More from the studio</h2>
            <div className="head__side">
              <p className="lead">Explainers, campaigns and corporate films for teams across South Africa.</p>
              <p className="scribble">Scroll sideways. It&apos;s a film strip.</p>
            </div>
          </div>
        </div>
        <div className="rail-wrap">
          <ul className="rail" tabIndex={0} aria-label="Films by StoryLabDigital">
            {rail.map((w) => (
              <li key={w.slug}>
                <Link href={`/work#${w.slug}`}>
                  <span className="rail__pic" data-slot={`rail-${w.slug}`} data-alt={w.title} data-kind="product" style={{ display: "block" }}>
                    <img src={w.poster.replace("/posters/", "/home/rail/").replace(".jpeg", ".webp")} alt="" loading="lazy" width={960} height={510} />
                  </span>
                  <span className="rail__title">{w.title}</span>
                  <span className="rail__meta">{w.client}, {w.category.toLowerCase()}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="container">
          <p style={{ marginTop: "var(--space-xl)" }}>
            <Link href="/work/save-squad" className="link">Read the Save Squad case study</Link>
            {"  "}
            <span className="small">or </span>
            <Link href="/work" className="link">see every film</Link>
          </p>
        </div>
      </section>

      <section className="section--quote band" aria-label="What a client said">
        <div className="container">
          <figure className="statement">
            <blockquote>&ldquo;{quote.quote}&rdquo;</blockquote>
            <figcaption>
              <strong>{quote.name}</strong>, {quote.role} at {quote.company}
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="start" className="section section--l" aria-labelledby="start-title">
        <div className="container start">
          <div className="start__facts">
            <div>
              <h2 id="start-title">Start a studio project</h2>
              <p className="lead" style={{ marginTop: "var(--space-lg)" }}>Send a short brief, or ask for a meet and greet first.</p>
              <p className="scribble" style={{ marginTop: "var(--space-lg)" }}>I&apos;ll put the kettle on.</p>
            </div>
          </div>
          <StartProject initialProject="Studio project" />
        </div>
      </section>
    </SiteShell>
  );
}
