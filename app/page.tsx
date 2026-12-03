import type { Metadata } from "next";
import { Bricolage_Grotesque, Caveat, Fraunces } from "next/font/google";
import Link from "next/link";

import { clients, siteConfig, testimonials } from "@/data/site";

import { QuillNote, ReelVideo } from "./components/home/HeroReel";
import StartProject from "./components/home/StartProject";
import WorkIndex from "./components/home/WorkIndex";
import "./home.css";

const display = Fraunces({ subsets: ["latin"], axes: ["SOFT", "WONK", "opsz"], variable: "--font-fraunces", display: "swap" });
const body = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz"], variable: "--font-bricolage", display: "swap" });
const hand = Caveat({ subsets: ["latin"], variable: "--font-caveat", display: "swap" });

export const metadata: Metadata = {
  title: "Animated films and learning people remember",
  description:
    "StoryLabDigital is a Cape Town creative studio making brand films, animated learning series, explainers and digital academies. The specialist creative studio of 40 Plus Consulting.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "StoryLabDigital | Animated films and learning people remember",
    description: "Brand films, animated learning, explainers and digital academies, made in Cape Town.",
    url: "/",
  },
};

const films = [
  { slug: "save-squad", title: "Save Squad", client: "Alexforbes", kind: "Learning series", href: "/work/save-squad", poster: "/home/save-squad.webp" },
  { slug: "what-if", title: "What If", client: "StoryLabDigital", kind: "Campaign", href: "/work#what-if", poster: "/home/whatif.webp" },
  { slug: "reforms-in-the-roar", title: "Reforms in the Roar", client: "Motswedi", kind: "Explainer", href: "/work#reforms-in-the-roar", poster: "/home/reforms-in-the-roar.webp" },
  { slug: "clickbait-chaos", title: "Clickbait Chaos", client: "Datagr8", kind: "Cyber awareness", href: "/work#clickbait-chaos", poster: "/home/clickbait-chaos.webp" },
  { slug: "kayak-and-hippo", title: "Kayak & Hippo", client: "EBnet", kind: "Campaign", href: "/work#kayak-and-hippo", poster: "/home/kayak-hippo.webp" },
  { slug: "seeds-of-growth", title: "Seeds of Growth", client: "Motswedi", kind: "Corporate", href: "/work#seeds-of-growth", poster: "/home/seeds-of-growth.webp" },
];

export default function HomePage() {
  return (
    <div className={`hm ${display.variable} ${body.variable} ${hand.variable}`}>
      <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      <header className="nav">
        <nav className="nav__pill" aria-label="Main">
          <Link href="/" className="brand" aria-label="StoryLabDigital home">
            <span className="brand__quill">
              <img src="/quill/quill-coffee.webp" alt="" width={800} height={1200} />
            </span>
            <span>
              <span className="wordmark">StoryLabDigital</span>
              <span className="brand__tag">Quill&apos;s at his desk</span>
            </span>
          </Link>
          <ul className="nav__links">
            <li><a href="#services">Services</a></li>
            <li><Link href="/work">Work</Link></li>
            <li><Link href="/kids">Kids</Link></li>
            <li><Link href="/field-notes">Quill&apos;s Notebook</Link></li>
            <li><Link href="/the-lab">The Lab</Link></li>
          </ul>
          <a href="#start" className="btn btn--note">
            Start a project
          </a>
        </nav>
      </header>

      <main id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <ReelVideo />
          <div className="hero__scrim" aria-hidden="true" />
          <div className="container hero__inner">
            <div className="hero__text">
              <h1 id="hero-title">Animated films and learning people remember</h1>
              <p className="lead">A Cape Town studio for brand films, explainers and digital academies.</p>
              <div className="hero__actions">
                <a href="#start" className="btn btn--note">Start a project</a>
                <a href="#work" className="btn btn--ticket">See the work</a>
              </div>
            </div>
            <div className="hero__quill">
              <QuillNote />
              <img src="/quill/quill-coffee.webp" alt="Quill the llama, StoryLabDigital's Employee #1, holding a coffee mug" width={800} height={1200} fetchPriority="high" />
            </div>
          </div>
        </section>

        <section id="services" className="section" aria-labelledby="services-title">
          <div className="container">
            <div className="head">
              <h2 id="services-title">Three ways to work together</h2>
              <div className="head__side">
                <p className="lead">Every project starts with a conversation, then a plan and a price built around it.</p>
                <p className="scribble">Not sure which? Ask. I&apos;ll fetch Chris.</p>
              </div>
            </div>
            <ul className="offers">
              <li className="offer" data-reveal style={{ ["--i" as string]: 0 }}>
                <h3>Studio projects</h3>
                <div className="offer__body">
                  <p>Brand films, animated learning series and explainers that make complex ideas easy to follow.</p>
                  <p className="offer__proof">Save Squad for Alexforbes, Reforms in the Roar for Motswedi, Clickbait Chaos for Datagr8.</p>
                </div>
                <Link href="/work" className="link offer__go">See the films</Link>
              </li>
              <li className="offer" data-reveal style={{ ["--i" as string]: 1 }}>
                <h3>Digital Academies</h3>
                <div className="offer__body">
                  <p>Your training turned into a branded online academy, with learning films to fill it.</p>
                  <p className="offer__proof">
                    Built for <a href="https://www.ictsacademy.co.za" className="link" rel="noopener">ICTS Academy</a>.
                  </p>
                </div>
                <a href="#start" className="link offer__go">Plan an academy</a>
              </li>
              <li className="offer" data-reveal style={{ ["--i" as string]: 2 }}>
                <h3>The Lab</h3>
                <div className="offer__body">
                  <p>Quick AI-assisted content on request: images, short videos, voice-over and avatar videos.</p>
                  <p className="offer__proof">Send the idea, get a clear estimate, approve it, receive the work.</p>
                </div>
                <Link href="/the-lab" className="link offer__go">Send an idea</Link>
              </li>
            </ul>
          </div>
        </section>

        <section id="work" className="section band" aria-labelledby="work-title">
          <div className="container">
            <div className="head">
              <h2 id="work-title">The work, film by film</h2>
              <div className="head__side">
                <p className="lead">Learning series, explainers and campaigns for teams across South Africa.</p>
                <p className="scribble">Point at a title. I&apos;ll roll the film.</p>
              </div>
            </div>
            <WorkIndex films={films} />
          </div>
        </section>

        <section className="section" aria-labelledby="clients-title">
          <div className="container">
            <div className="head">
              <h2 id="clients-title">Teams we&apos;ve made work for</h2>
            </div>
            <ul className="logos" aria-label="Clients">
              {clients.map((client) => (
                <li key={client.name}>
                  <img src={client.logo} alt={client.name} loading="lazy" />
                </li>
              ))}
            </ul>
            <div className="words">
              {testimonials.map((t) => (
                <figure key={t.name}>
                  <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption>
                    <strong>{t.name}</strong>, {t.role} at {t.company}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section band" aria-labelledby="case-title">
          <div className="container">
            <div className="head">
              <h2 id="case-title">Ten stories, one learning world</h2>
              <div className="head__side">
                <p className="lead">Save Squad makes financial lessons easier to understand and harder to forget.</p>
                <p className="scribble">My favourite. Don&apos;t tell the others.</p>
              </div>
            </div>
            <div className="case">
              <Link href="/work/save-squad" className="case__lead crop" data-slot="case-lead" data-alt="Save Squad key art" data-kind="product" aria-label="Open the Save Squad case study">
                <img src="/home/save-squad.webp" alt="" loading="lazy" width={1600} height={851} />
              </Link>
              <div className="case__side">
                <div className="case__still" data-slot="case-still" data-alt="Save Squad episode still" data-kind="product">
                  <img src="/save-squad/episode-01-karabo.webp" alt="A still from the Save Squad episode with Karabo" loading="lazy" width={1400} height={768} />
                </div>
                <div className="case__facts">
                  <dl>
                    <dt>Client</dt>
                    <dd>Alexforbes</dd>
                    <dt>Made</dt>
                    <dd>An animated learning series for young people</dd>
                  </dl>
                  <Link href="/work/save-squad" className="link">Open the case study</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="desk-title">
          <div className="container desk">
            <div className="desk__quill">
              <img src="/quill/quill-field-notes.webp" alt="Quill the llama in a StoryLab hoodie, reading his field notebook" loading="lazy" width={1024} height={1536} />
            </div>
            <div className="desk__body">
              <div>
                <h2 id="desk-title">From Quill&apos;s desk</h2>
                <p className="lead" style={{ marginTop: "var(--space-lg)" }}>
                  &ldquo;Every project starts in my notebook. Here are a few pages.&rdquo; Ideas, observations and experiments, collected by Quill.
                </p>
              </div>
              <ul className="issues">
                <li>
                  <a href="/field-notes/StoryLabDigital_FieldNotes_Issue001_Interactive.pdf">
                    <img src="/field-notes/field-notes-issue-001-cover.jpg" alt="" loading="lazy" width={72} height={96} />
                    <span className="issues__title">Field Notes, Issue 001</span>
                    <span className="issues__kind">PDF</span>
                  </a>
                </li>
                <li>
                  <Link href="/field-notes/002">
                    <img src="/field-notes/notebook-002-cover.jpg" alt="" loading="lazy" width={72} height={96} />
                    <span className="issues__title">How to turn an idea into something real</span>
                    <span className="issues__kind">Notebook 002</span>
                  </Link>
                </li>
              </ul>
              <p>
                <Link href="/field-notes" className="link">Everything in Quill&apos;s Notebook</Link>
              </p>
            </div>
          </div>
        </section>

        <section id="kids" className="section band" aria-labelledby="kids-title">
          <div className="container kids">
            <div className="kids__pic crop" data-slot="kids" data-alt="The Little Wild Explorers Starter Collection" data-kind="product">
              <img src="/kids/starter-collection.webp" alt="The three Little Wild Explorers books: On the Farm, Into the Wild and Africa" loading="lazy" width={1600} height={1280} />
            </div>
            <div className="kids__text">
              <h2 id="kids-title">StoryLabDigital Kids</h2>
              <p className="lead">Printable colouring and tracing books for children aged 3 to 6, made to share with a parent or teacher.</p>
              <ul className="books">
                <li>Little Wild Explorers: On the Farm <span>Book 1</span></li>
                <li>Little Wild Explorers: Into the Wild <span>Book 2</span></li>
                <li>Little Wild Explorers: Africa <span>Book 3</span></li>
                <li>The Starter Collection <span>All three</span></li>
              </ul>
              <p className="tip">
                <img src="/quill/quill-coffee.webp" alt="" width={56} height={56} loading="lazy" />
                <span>Quill&apos;s tip: start with the Starter Collection and get all three books together.</span>
              </p>
              <div className="kids__actions">
                <a href={siteConfig.kids.etsy} className="btn btn--ticket" rel="noopener">Visit the Kids shop</a>
                <Link href="/kids" className="link" style={{ alignSelf: "center" }}>More about the books</Link>
              </div>
            </div>
          </div>
        </section>

        <section id="start" className="section section--l" aria-labelledby="start-title">
          <div className="container start">
            <div className="start__facts">
              <div>
                <h2 id="start-title">Start a project</h2>
                <p className="lead" style={{ marginTop: "var(--space-lg)" }}>Send a short brief, or ask for a meet and greet first.</p>
                <p className="scribble" style={{ marginTop: "var(--space-lg)" }}>I&apos;ll put the kettle on.</p>
              </div>
              <dl>
                <div>
                  <dt>Email</dt>
                  <dd><a href={`mailto:${siteConfig.email}`} className="link">{siteConfig.email}</a></dd>
                </div>
                <div>
                  <dt>Who you&apos;ll work with</dt>
                  <dd>Chris and Quill, from the first question to the final frame.</dd>
                </div>
                <div>
                  <dt>How we work</dt>
                  <dd>We start by asking what people should remember. Then we plan it, price it and make it with you.</dd>
                </div>
                <div>
                  <dt>Studio</dt>
                  <dd>Cape Town, working worldwide</dd>
                </div>
                <div>
                  <dt>Elsewhere</dt>
                  <dd>
                    <a href={siteConfig.social.linkedin} className="link" rel="noopener">LinkedIn</a>
                    {", "}
                    <Link href="/contact" className="link">the contact page</Link>
                  </dd>
                </div>
              </dl>
            </div>
            <StartProject />
          </div>
        </section>
      </main>

      <footer className="mast">
        <div className="container">
          <p className="mast__sign">That&apos;s a wrap. See you in the next frame.</p>
          <div className="mast__stage">
            <p className="mast__word">StoryLabDigital</p>
            <img className="mast__quill" src="/quill/quill-field-notes.webp" alt="Quill, notebook in hand, signing off" width={1024} height={1536} loading="lazy" />
          </div>
          <div className="mast__grid">
            <ul className="mast__links">
              <li><Link href="/work">Work</Link></li>
              <li><Link href="/the-lab">The Lab</Link></li>
              <li><Link href="/kids">Kids</Link></li>
              <li><Link href="/field-notes">Quill&apos;s Notebook</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><a href={siteConfig.kids.instagram} rel="noopener">Kids on Instagram</a></li>
            </ul>
            <p className="mast__legal">
              The specialist creative studio of{" "}
              <a href="https://www.40plus.co.za" className="link" rel="noopener">40 Plus Consulting</a>.
              {" "}&copy; {new Date().getFullYear()} StoryLabDigital, Cape Town.
            </p>
          </div>
        </div>
      </footer>

      <script
        dangerouslySetInnerHTML={{
          __html:
            "(function(){if(!('IntersectionObserver' in window))return;var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -10% 0px'});document.querySelectorAll('[data-reveal]').forEach(function(el){io.observe(el);});})();",
        }}
      />
    </div>
  );
}
