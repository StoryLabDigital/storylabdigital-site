import type { Metadata } from "next";
import { kidsShareImage, share } from "@/data/share";

import LookInside from "@/app/components/site/LookInside";
import SiteShell from "@/app/components/site/SiteShell";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: { absolute: "StoryLabDigital Kids | Little Wild Explorers" },
  description: "Printable animal activity books for ages 3 to 6: colour, trace, discover and play with StoryLabDigital Kids and Little Wild Explorers.",
  alternates: { canonical: "/kids" },
  ...share({ title: "StoryLabDigital Kids | Big adventures for little minds", description: "Little Wild Explorers: printable animal books for home and the classroom, ages 3 to 6.", path: "/kids", image: kidsShareImage }),
};

const books = [
  {
    n: 1,
    title: "On the Farm",
    detail: "Meet familiar farm animals through colouring, tracing and discovery.",
    image: "/kids/on-the-farm.webp",
    alt: "Little Wild Explorers On the Farm activity book cover",
  },
  {
    n: 2,
    title: "Into the Wild",
    detail: "Take a first safari with friendly wildlife and hands-on activities.",
    image: "/kids/into-the-wild.webp",
    alt: "Little Wild Explorers Into the Wild activity book cover",
  },
  {
    n: 3,
    title: "Africa",
    detail: "Explore African wildlife with animal facts, tracks and challenges.",
    image: "/kids/africa-cover.webp",
    alt: "Little Wild Explorers Africa activity book cover",
  },
] as const;

export default function KidsPage() {
  return (
    <SiteShell current="kids">
      <div className="kidsland">
        <section className="phero" aria-labelledby="kids-title">
          <div className="container phero__grid">
            <div className="phero__text">
              <p className="phero__crumb">StoryLabDigital Kids, ages 3 to 6</p>
              <h1 id="kids-title">Big adventures for little minds</h1>
              <p className="lead">Printable animal books to colour, trace, discover and play, with room for grown-ups to join in.</p>
              <div className="phero__actions">
                <a href={siteConfig.kids.etsy} target="_blank" rel="noreferrer" className="btn btn--note">Shop the Kids collection</a>
                <a href={siteConfig.kids.instagram} target="_blank" rel="noreferrer" className="btn btn--ticket">Follow the adventures</a>
              </div>
            </div>
            <div className="phero__visual">
              <div className="kidsland__pic" data-slot="kids-hero" data-alt="StoryLabDigital Kids, digital and printable" data-kind="product">
                <img src="/kids/jungle-activities.webp" alt="StoryLabDigital Kids activity pages with a lion, an elephant and crayons" width={1254} height={1254} fetchPriority="high" />
              </div>
              <p className="note">
                Hi, I&apos;m Quill. Let me show you the books.
                <span className="note__who"><strong>Quill</strong>, your guide</span>
              </p>
            </div>
          </div>
        </section>

        <section className="section band" aria-labelledby="starter-title">
          <div className="container kids">
            <div className="kids__pic" data-slot="starter" data-alt="The Starter Collection" data-kind="product">
              <img src="/kids/starter-collection.webp" alt="Little Wild Explorers Starter Collection: On the Farm, Into the Wild and Africa; 81 pages and 60 activities" loading="lazy" width={1600} height={1280} />
            </div>
            <div className="kids__text">
              <h2 id="starter-title">Three books, one very wild start</h2>
              <p className="lead">The Starter Collection brings together On the Farm, Into the Wild and Africa.</p>
              <dl className="facts">
                <div><dt>Books</dt><dd>3</dd></div>
                <div><dt>Pages</dt><dd>81</dd></div>
                <div><dt>Activities</dt><dd>60</dd></div>
              </dl>
              <div className="kids__actions">
                <a href={siteConfig.kids.etsy} target="_blank" rel="noreferrer" className="btn btn--note" aria-label="Shop the Little Wild Explorers Starter Collection on Etsy">Find it on Etsy</a>
              </div>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="books-title">
          <div className="container">
            <div className="head">
              <h2 id="books-title">Small hands, big discoveries</h2>
              <div className="head__side">
                <p className="lead">Each book has 20 animals and plenty of reasons to reach for the crayons again.</p>
              </div>
            </div>
            <ul className="books3">
              {books.map((book) => (
                <li key={book.title}>
                  <a href={siteConfig.kids.etsy} target="_blank" rel="noreferrer">
                    <span className="books3__cover">
                      <img src={book.image} alt={book.alt} loading="lazy" width={1055} height={1491} />
                    </span>
                    <span className="books3__tag">Book {book.n}</span>
                    <span className="books3__title">{book.title}</span>
                    <span className="books3__text">{book.detail}</span>
                    <span className="link">View on Etsy</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section band" aria-labelledby="look-title">
          <div className="container">
            <div className="head">
              <h2 id="look-title">Have a look inside</h2>
              <div className="head__side">
                <p className="lead">Four real pages from Book 1, On the Farm. The other two books work the same way.</p>
              </div>
            </div>
            <LookInside href={siteConfig.kids.onTheFarm} />
          </div>
        </section>

        <section className="section" aria-labelledby="inside-title">
          <div className="container kids kids--flip">
            <div className="kids__text">
              <h2 id="inside-title">What&apos;s inside</h2>
              <ul className="verbs" aria-label="In every book">
                <li>Colour</li>
                <li>Trace</li>
                <li>Discover</li>
                <li>Play</li>
              </ul>
              <p className="prose">Each book is a digital download, ready to print at home or in the classroom. Check the Etsy listing for its current file details before you buy.</p>
              <p className="tip">
                <img src="/quill/quill-coffee.webp" alt="" width={56} height={56} loading="lazy" />
                <span>Quill&apos;s tip: print two copies. Someone always wants the lion.</span>
              </p>
            </div>
            <div className="kids__pic" data-slot="inside" data-alt="Pages from the Africa book" data-kind="product">
              <img src="/kids/africa-activity-book.webp" alt="Activity pages from Little Wild Explorers Africa: a lion, an elephant and a giraffe to colour and trace" loading="lazy" width={1536} height={1024} />
            </div>
          </div>
        </section>

        <section className="section--quote" aria-labelledby="explore-title">
          <div className="container close">
            <div>
              <h2 id="explore-title">Make room for a little exploring</h2>
              <p className="prose" style={{ marginTop: "var(--space-md)" }}>Print a page, pick an animal and let curiosity take it from there.</p>
            </div>
            <div className="close__actions">
              <a href={siteConfig.kids.etsy} target="_blank" rel="noreferrer" className="btn btn--note">Visit the Etsy shop</a>
              <a href={siteConfig.kids.instagram} target="_blank" rel="noreferrer" className="btn btn--ticket">Kids on Instagram</a>
            </div>
          </div>
        </section>
      </div>
    </SiteShell>
  );
}
