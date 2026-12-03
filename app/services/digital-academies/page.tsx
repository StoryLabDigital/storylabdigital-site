import type { Metadata } from "next";
import { share } from "@/data/share";
import Link from "next/link";

import StartProject from "../../components/home/StartProject";
import SiteShell from "../../components/site/SiteShell";

export const metadata: Metadata = {
  title: "Digital Academies",
  description: "StoryLabDigital builds branded online academies, for an industry or for your own team, with the courses and learning films to fill them. Case study: ICTS Academy.",
  alternates: { canonical: "/services/digital-academies" },
  ...share({ title: "Digital Academies | StoryLabDigital", description: "Your training, as a branded online academy people use. Built from scratch for ICTS Academy.", path: "/services/digital-academies" }),
};

const courses = [
  "Private Markets for Retirement Funds",
  "Artificial Intelligence in Retirement Funds",
  "ESG Integration for Sustainable Retirement Outcomes",
  "Cybersecurity & Cyber Resilience for Retirement Funds",
];

export default function DigitalAcademiesPage() {
  return (
    <SiteShell current="services">
      <section className="phero" aria-labelledby="da-title">
        <div className="container phero__grid">
          <div className="phero__text">
            <p className="phero__crumb">
              <Link href="/#services">Services</Link>, digital academies
            </p>
            <h1 id="da-title">Your training, as an academy people use</h1>
            <p className="lead">A branded online academy, with the courses and learning films to fill it.</p>
            <div className="phero__actions">
              <a href="#start" className="btn btn--note">Plan an academy</a>
              <a href="#icts" className="btn btn--ticket">See ICTS Academy</a>
            </div>
          </div>
          <div className="phero__visual">
            <div className="shot crop" data-slot="da-hero" data-alt="The ICTS Academy homepage" data-kind="product">
              <img src="/academies/icts-home.webp" alt="The ICTS Academy homepage: a learning platform for retirement fund fiduciaries" width={1600} height={861} fetchPriority="high" />
            </div>
            <p className="note">
              Built from scratch, run with care. Ask Chris about the admin.
              <span className="note__who"><strong>Quill</strong>, Employee #1</span>
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="kinds-title">
        <div className="container">
          <div className="head">
            <h2 id="kinds-title">Two kinds of academy</h2>
            <div className="head__side">
              <p className="lead">One teaches an industry. The other teaches your own people. We build both.</p>
              <p className="scribble">Pick one. Or both, I won&apos;t judge.</p>
            </div>
          </div>
          <div className="kinds">
            <article className="sheet crop">
              <h3>An academy you offer to others</h3>
              <p className="kinds__tag">For an industry</p>
              <p>Your expertise as a learning brand that members, clients or a whole sector sign up to, like ICTS Academy for the retirement fund industry.</p>
              <h4>What it delivers</h4>
              <ul>
                <li>A home for your courses, under your own name</li>
                <li>Courses people can book, start and finish online</li>
                <li>A training calendar, newsletter and free resources that keep learners coming back</li>
                <li>A new way to share what you know, and to grow from it</li>
              </ul>
            </article>
            <article className="sheet crop">
              <h3>An academy for your own people</h3>
              <p className="kinds__tag">For your team</p>
              <p>Training for staff in one place: onboarding, compliance, products and processes, taught the same way to everyone.</p>
              <h4>What it delivers</h4>
              <ul>
                <li>The same onboarding for every new hire, wherever they start</li>
                <li>Compliance and product training people can do at their own pace</li>
                <li>A clear view of who has finished what</li>
                <li>Less time repeating the same session, more time running the business</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="who-title">
        <div className="container">
          <div className="head">
            <h2 id="who-title">What every academy includes</h2>
            <div className="head__side">
              <p className="lead">Whichever kind you need, it&apos;s built around your material and your brand.</p>
            </div>
          </div>
          <ul className="menu">
            <li>
              <h3>Your academy, your name</h3>
              <p>A learning home in your brand, not a borrowed corner of someone else&apos;s platform.</p>
            </li>
            <li>
              <h3>Courses from your material</h3>
              <p>Your manuals, slides and expertise shaped into courses people can work through.</p>
            </li>
            <li>
              <h3>Learning films to fill it</h3>
              <p>Animated explainers and series that make the hard parts easier to understand and harder to forget.</p>
            </li>
            <li>
              <h3>Looked after, after launch</h3>
              <p>Chris can stay on to run the academy: new learners, newsletters, calendar updates and future upgrades.</p>
            </li>
          </ul>
        </div>
      </section>

      <section id="icts" className="section band" aria-labelledby="icts-title">
        <div className="container">
          <div className="head">
            <h2 id="icts-title">ICTS Academy, built from scratch</h2>
            <div className="head__side">
              <p className="lead">A learning platform for retirement fund fiduciaries, part of the ICTS Group of Companies.</p>
              <p className="scribble">Learn. Contribute. Grow. Their motto, our favourite.</p>
            </div>
          </div>
          <div className="shots">
            <figure>
              <div className="shot crop" data-slot="icts-library" data-alt="A learner's library on ICTS Academy" data-kind="product">
                <img src="/academies/icts-library.webp" alt="A learner's library on ICTS Academy, with courses in progress" loading="lazy" width={1600} height={867} />
              </div>
              <figcaption>A learner&apos;s library, with every course and its progress.</figcaption>
            </figure>
            <figure>
              <div className="shot crop" data-slot="icts-modules" data-alt="Course modules on ICTS Academy" data-kind="product">
                <img src="/academies/icts-modules.webp" alt="The module list for Distribution of Death Benefits, with assessments" loading="lazy" width={900} height={1032} />
              </div>
              <figcaption>Modules and assessments for one course.</figcaption>
            </figure>
          </div>
          <div className="fit" style={{ marginTop: "var(--space-3xl)" }}>
            <div>
              <h3>What StoryLabDigital did</h3>
              <ul>
                <li>Built the academy on Kajabi from scratch, from the landing page to every course page</li>
                <li>Made the avatar videos from the scripts ICTS provided</li>
                <li>Created the newsletter and set up new learners</li>
                <li>Keeps the homepage training calendar up to date</li>
                <li>Runs the academy day to day as its administrator</li>
              </ul>
            </div>
            <div>
              <h3>What ICTS brought</h3>
              <ul>
                <li>The course material and the scripts for the avatar videos</li>
                <li>Their facilitators and industry expertise</li>
                <li>
                  <a href="https://www.ictsacademy.co.za" className="link" rel="noopener">See it live at ictsacademy.co.za</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="da-how-title">
        <div className="container">
          <div className="head">
            <h2 id="da-how-title">How an academy comes together</h2>
            <div className="head__side">
              <p className="lead">You work with Chris and Quill from the first question to launch day.</p>
            </div>
          </div>
          <ol className="steps">
            <li>
              <h3>Ask</h3>
              <p>Who needs to learn what, and what should they still remember a month later?</p>
            </li>
            <li>
              <h3>Plan</h3>
              <p>The courses, the look of the academy and the films each course needs.</p>
            </li>
            <li>
              <h3>Price</h3>
              <p>A price plan built around your academy, not a package off a shelf.</p>
            </li>
            <li>
              <h3>Make</h3>
              <p>We build it with you, then open the doors to your learners.</p>
            </li>
          </ol>
        </div>
      </section>

      <section id="start" className="section section--l band" aria-labelledby="start-title">
        <div className="container start">
          <div className="start__facts">
            <div>
              <h2 id="start-title">Plan your academy</h2>
              <p className="lead" style={{ marginTop: "var(--space-lg)" }}>Send a short brief, or ask for a meet and greet first.</p>
              <p className="scribble" style={{ marginTop: "var(--space-lg)" }}>Bring the manuals. I&apos;ll bring the coffee.</p>
            </div>
          </div>
          <StartProject initialProject="Digital Academy" />
        </div>
      </section>
    </SiteShell>
  );
}
