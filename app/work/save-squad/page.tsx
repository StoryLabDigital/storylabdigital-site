import type { Metadata } from "next";
import Link from "next/link";

import SaveSquadEpisodeGallery from "../../components/SaveSquadEpisodeGallery";
import SiteShell from "../../components/site/SiteShell";

import {
  saveSquadEpisodes,
  saveSquadTestimonial,
} from "@/data/save-squad";

export const metadata: Metadata = {
  title: "Save Squad | Alexforbes Case Study",
  description:
    "How StoryLabDigital adapted Alexforbes financial-literacy stories into a complete ten-episode animated learning series.",
  alternates: {
    canonical: "/work/save-squad",
  },
  openGraph: {
    title: "Save Squad | StoryLabDigital",
    description:
      "Ten animated stories created for Alexforbes to make financial lessons engaging, accessible and memorable.",
    url: "/work/save-squad",
    images: [
      {
        url: "/save-squad/hero.webp",
        width: 1800,
        height: 1013,
        alt: "Save Squad animated financial-literacy series for Alexforbes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Save Squad | StoryLabDigital",
    description:
      "Ten animated stories created for Alexforbes to make financial lessons engaging, accessible and memorable.",
    images: ["/save-squad/hero.webp"],
  },
};

const deliverables = [
  { title: "Story adaptation", text: "Each Alexforbes tale shaped into an episode with a clear lesson." },
  { title: "Visual development", text: "One world, one look, recognisable in every frame." },
  { title: "Character-led animation", text: "Karabo, Annie, Greg, Thami, Lwazi and friends, each with a personality." },
  { title: "Narration and sound", text: "Voices and sound that carry younger viewers through the story." },
  { title: "Editing and delivery", text: "Finished episodes, ready for Alexforbes's public channels." },
  { title: "Ten connected episodes", text: "A series built on one repeatable production system." },
] as const;

export default function SaveSquadCaseStudyPage() {
  return (
    <SiteShell current="work">
      <section className="phero" aria-labelledby="ss-title">
        <div className="container phero__grid">
          <div className="phero__text">
            <p className="phero__crumb">
              <Link href="/work">Work</Link>, a case study for Alexforbes
            </p>
            <h1 id="ss-title">Save Squad</h1>
            <p className="lead">Ten animated stories that make financial lessons easier to understand, enjoy and remember.</p>
            <dl className="facts">
              <div><dt>Client</dt><dd>Alexforbes</dd></div>
              <div><dt>Made</dt><dd>An animated learning series</dd></div>
              <div><dt>Episodes</dt><dd>10</dd></div>
            </dl>
            <div className="phero__actions">
              <a href="#episodes" className="btn btn--note">Watch the series</a>
            </div>
          </div>
          <div className="phero__visual">
            <div className="filmstrip">
              <div className="frame16">
                <img src="/save-squad/hero.webp" alt="Save Squad animated heroes with the Alexforbes logo" width={1800} height={1013} fetchPriority="high" />
              </div>
            </div>
            <p className="note">
              Ten fables, one savanna, zero boring money lessons.
              <span className="note__who"><strong>Quill</strong>, Employee #1</span>
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="brief-title">
        <div className="container">
          <div className="head">
            <h2 id="brief-title">Complex enough to matter</h2>
            <div className="head__side">
              <p className="lead">Financial education matters early, but information alone rarely holds attention.</p>
            </div>
          </div>
          <div className="fit">
            <div>
              <h3>Stories with something useful to say</h3>
              <p className="prose">Alexforbes supplied the original book, financial lessons and story material. Each tale carried a practical idea about saving, patience, planning, value or better money decisions.</p>
            </div>
            <div>
              <h3>A world, not ten separate videos</h3>
              <p className="prose">StoryLabDigital adapted the material into a complete animated series, developing the visual language, characters, scenes, narration, sound and final episode delivery.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section band" aria-labelledby="made-title">
        <div className="container">
          <div className="head">
            <h2 id="made-title">One production system, ten stories</h2>
            <div className="head__side">
              <p className="lead">A repeatable way of working that keeps the series consistent and gives every episode its own personality.</p>
            </div>
          </div>
          <ul className="menu">
            {deliverables.map((d) => (
              <li key={d.title}>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="episodes" className="section" aria-labelledby="episodes-title">
        <div className="container">
          <div className="head">
            <h2 id="episodes-title">The complete series</h2>
            <div className="head__side">
              <p className="scribble">Start with Karabo. He has a plan.</p>
            </div>
          </div>
          <SaveSquadEpisodeGallery episodes={saveSquadEpisodes} />
        </div>
      </section>

      {saveSquadTestimonial ? (
        <section className="section--quote band" aria-label="What Alexforbes said">
          <div className="container">
            <figure className="statement statement--long">
              <blockquote>&ldquo;{saveSquadTestimonial.quote}&rdquo;</blockquote>
              <figcaption>
                <strong>{saveSquadTestimonial.name}</strong>, {saveSquadTestimonial.role}
              </figcaption>
            </figure>
          </div>
        </section>
      ) : null}

      <section className="section" aria-labelledby="result-title">
        <div className="container">
          <div className="fit">
            <div>
              <h2 id="result-title" className="h-title">From source material to a launch-ready series</h2>
            </div>
            <div>
              <p className="prose">The complete ten-episode series was delivered to Alexforbes, approved and launched through its public marketing channels.</p>
              <p className="small" style={{ marginTop: "var(--space-md)" }}>The original stories and financial-learning material were supplied by Alexforbes. StoryLabDigital adapted and produced the animated series.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section--quote band" aria-labelledby="next-title">
        <div className="container close">
          <h2 id="next-title">Turn the lesson into a story</h2>
          <div className="close__actions">
            <Link href="/services/studio-projects#start" className="btn btn--note">Start a project</Link>
            <Link href="/contact?project=Animated%20learning%20series" className="link">or get in touch</Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
