import type { Metadata } from "next";
import Link from "next/link";

import LabRequestForm from "@/app/components/LabRequestForm";

import SiteShell from "../components/site/SiteShell";

export const metadata: Metadata = {
  title: "The Lab",
  description:
    "The SLD Lab is StoryLabDigital’s on-demand creative desk for AI imagery, short videos, voice overs, avatars, social content and unusual creative requests.",
  alternates: {
    canonical: "/the-lab",
  },
  openGraph: {
    title: "The Lab | StoryLabDigital",
    description: "Bring the idea. StoryLabDigital will work out how to build it.",
    url: "/the-lab",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "The SLD Lab by StoryLabDigital" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Lab | StoryLabDigital",
    description: "Bring the idea. StoryLabDigital will work out how to build it.",
    images: ["/og-image.jpg"],
  },
};

const principles = ["No monthly subscription", "No tokens to buy", "No software to learn", "A clear estimate before production begins"];

const examples = [
  { kind: "image", src: "/lab/web/poster-1.webp", label: "Concept art", text: "Campaign concepts and visual exploration." },
  { kind: "video", src: "/lab/web/reel-1.mp4", poster: "/lab/web/reel-1.webp", label: "Avatar video", text: "Presenter-led content without the studio booking." },
  { kind: "image", src: "/lab/web/poster-2.webp", label: "Animated visual", text: "Movement-ready visuals for digital content." },
  { kind: "video", src: "/lab/web/reel-2.mp4", poster: "/lab/web/reel-2.webp", label: "Animated video", text: "Short-form motion designed for attention." },
  { kind: "image", src: "/lab/web/poster-4.webp", label: "Cinematic poster", text: "High-concept artwork with campaign potential." },
] as const;

const services = [
  { title: "AI image creation", text: "Campaign visuals, concept art, social imagery, product scenes and unusual visual experiments." },
  { title: "Short AI video", text: "Short clips, animated scenes, transitions and social-ready cinematic moments." },
  { title: "Voice-over", text: "Narration, explainers, character voices, announcements and short-form audio." },
  { title: "Avatar video", text: "Presenter videos, announcements, training content and internal business communication." },
  { title: "Social reel", text: "Short-form content for LinkedIn, Instagram, WhatsApp or internal campaigns." },
  { title: "Custom Lab request", text: "A half-formed prompt, strange visual thought or idea that doesn’t fit neatly into a category." },
];

const fitChecks = [
  {
    title: "The Lab is a good fit when",
    items: [
      "The request is small, focused or experimental.",
      "You need a fast creative output rather than a full campaign.",
      "You know roughly what you need but not how to produce it.",
      "You want to test an idea before investing in something larger.",
    ],
  },
  {
    title: "A studio project takes over when",
    items: [
      "The project needs strategy, scripting or creative direction.",
      "There are several deliverables, stakeholders or approval rounds.",
      "The work is part of a campaign, series or larger platform.",
      "The idea needs more than a quick production workflow.",
    ],
  },
];

export default function TheLabPage() {
  return (
    <SiteShell current="lab">
      <section className="phero" aria-labelledby="lab-title">
        <div className="container phero__grid">
          <div className="phero__text">
            <p className="phero__crumb">
              <Link href="/#services">Services</Link>, the SLD Lab
            </p>
            <h1 id="lab-title">You bring the idea. We build the thing.</h1>
            <p className="lead">Images, short videos, voice-overs and avatars, without another subscription.</p>
            <div className="phero__actions">
              <a href="#request" className="btn btn--note">Send the idea</a>
              <a href="#examples" className="btn btn--ticket">See what comes out</a>
            </div>
          </div>
          <div className="phero__visual">
            <div className="filmstrip">
              <div className="frame16" data-slot="lab-hero" data-alt="A short animated clip made in The Lab" data-kind="product">
                <video autoPlay muted loop playsInline preload="metadata" poster="/lab/web/reel-2.webp" aria-label="A short animated clip made in The Lab">
                  <source src="/lab/web/reel-2.mp4" type="video/mp4" />
                </video>
              </div>
            </div>
            <p className="note">
              Messy is fine. Boring is optional.
              <span className="note__who"><strong>Quill</strong>, Employee #1</span>
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="menu-title">
        <div className="container">
          <div className="head">
            <h2 id="menu-title">Not every idea needs a campaign team</h2>
            <div className="head__side">
              <p className="lead">Six kinds of request, each reviewed and quoted before production begins.</p>
            </div>
          </div>
          <ul className="menu">
            {services.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="examples" className="section band" aria-labelledby="examples-title">
        <div className="container">
          <div className="head">
            <h2 id="examples-title">See what comes out</h2>
            <div className="head__side">
              <p className="scribble">All made in The Lab. I watched.</p>
            </div>
          </div>
          <ul className="bento">
            {examples.map((e, i) => (
              <li key={e.src}>
                <div className="bento__pic" data-slot={`lab-example-${i + 1}`} data-alt={e.label} data-kind="product">
                  {e.kind === "video" ? (
                    <video muted loop playsInline autoPlay preload="none" poster={e.poster} aria-label={e.label}>
                      <source src={e.src} type="video/mp4" />
                    </video>
                  ) : (
                    <img src={e.src} alt={e.label} loading="lazy" width={1280} height={704} />
                  )}
                </div>
                <p className="bento__cap">
                  <strong>{e.label}</strong>
                  <span>{e.text}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="how-lab-title">
        <div className="container">
          <div className="head">
            <h2 id="how-lab-title">Four steps, no nonsense</h2>
            <div className="head__side">
              <p className="lead">Send the idea, get a clear estimate, approve it, receive the finished work.</p>
            </div>
          </div>
          <ol className="steps">
            <li>
              <h3>Send the idea</h3>
              <p>Tell us what you want to create, where it needs to work and when you need it.</p>
            </li>
            <li>
              <h3>Get a clear estimate</h3>
              <p>We choose the right production route and confirm the scope, timing and price.</p>
            </li>
            <li>
              <h3>Approve and pay</h3>
              <p>Once the estimate is approved and payment is received, the work enters production.</p>
            </li>
            <li>
              <h3>Receive the work</h3>
              <p>Your final files arrive through a clean download link, ready to use.</p>
            </li>
          </ol>
          <ul className="board" aria-label="What The Lab doesn't ask of you" style={{ marginTop: "var(--space-3xl)" }}>
            {principles.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section band" aria-labelledby="line-title">
        <div className="container">
          <div className="head">
            <h2 id="line-title">Where the line sits</h2>
            <div className="head__side">
              <p className="lead">Some ideas outgrow The Lab. That&apos;s when a <Link href="/services/studio-projects" className="link">studio project</Link> takes over.</p>
            </div>
          </div>
          <div className="fit">
            {fitChecks.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="request" className="section section--l" aria-labelledby="request-title">
        <div className="container start">
          <div className="start__facts">
            <div>
              <h2 id="request-title">Send the idea</h2>
              <p className="lead" style={{ marginTop: "var(--space-lg)" }}>
                Even when it&apos;s still held together by screenshots, voice notes and unreasonable optimism.
              </p>
              <p className="scribble" style={{ marginTop: "var(--space-lg)" }}>Ideas don&apos;t need to arrive finished.</p>
            </div>
            <dl>
              <div>
                <dt>What happens next</dt>
                <dd>Every request is reviewed before production begins. Estimates are normally sent within 24 business hours.</dd>
              </div>
              <div>
                <dt>Prefer email?</dt>
                <dd><a href="mailto:hello@storylabdigital.co.za" className="link">hello@storylabdigital.co.za</a></dd>
              </div>
            </dl>
          </div>
          <LabRequestForm />
        </div>
      </section>
    </SiteShell>
  );
}
