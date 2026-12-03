import { Bricolage_Grotesque, Caveat, Fraunces } from "next/font/google";
import Link from "next/link";

import { siteConfig } from "@/data/site";

import "../../site.css";

const display = Fraunces({ subsets: ["latin"], axes: ["SOFT", "WONK", "opsz"], variable: "--font-fraunces", display: "swap" });
const body = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz"], variable: "--font-bricolage", display: "swap" });
const hand = Caveat({ subsets: ["latin"], variable: "--font-caveat", display: "swap" });

const revealScript =
  "(function(){if(!('IntersectionObserver' in window))return;var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -10% 0px'});document.querySelectorAll('[data-reveal]').forEach(function(el){io.observe(el);});})();";

type Current = "home" | "services" | "work" | "kids" | "notebook" | "lab";

export default function SiteShell({ children, current = "home" }: { children: React.ReactNode; current?: Current }) {
  const here = (key: Current) => (key === current ? "page" : undefined);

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
            <li><Link href="/#services" aria-current={here("services")}>Services</Link></li>
            <li><Link href="/work" aria-current={here("work")}>Work</Link></li>
            <li><Link href="/kids" aria-current={here("kids")}>Kids</Link></li>
            <li><Link href="/field-notes" aria-current={here("notebook")}>Quill&apos;s Notebook</Link></li>
            <li><Link href="/the-lab" aria-current={here("lab")}>The Lab</Link></li>
          </ul>
          <Link href={current === "home" ? "#start" : "/#start"} className="btn btn--note">
            Start a project
          </Link>
        </nav>
      </header>

      <main id="main-content">{children}</main>

      <footer className="mast">
        <div className="container">
          <p className="mast__sign">That&apos;s a wrap. See you in the next frame.</p>
          <div className="mast__stage">
            <p className="mast__word">StoryLabDigital</p>
            <img className="mast__quill" src="/quill/quill-field-notes.webp" alt="Quill, notebook in hand, signing off" width={1024} height={1536} loading="lazy" />
          </div>
          <div className="mast__grid">
            <ul className="mast__links">
              <li><Link href="/services/studio-projects">Studio projects</Link></li>
              <li><Link href="/services/digital-academies">Digital Academies</Link></li>
              <li><Link href="/the-lab">The Lab</Link></li>
              <li><Link href="/work">Work</Link></li>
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

      <script dangerouslySetInnerHTML={{ __html: revealScript }} />
    </div>
  );
}
