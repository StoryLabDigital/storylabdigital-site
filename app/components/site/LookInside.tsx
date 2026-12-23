"use client";

import { useRef, useState, useSyncExternalStore } from "react";

import { siteConfig } from "@/data/site";

type Page = { src: string; w: number; h: number; alt: string; caption: string };

const inside = (file: string, alt: string, caption: string): Page => ({ src: `/kids/look-inside/${file}.webp`, w: 900, h: 1273, alt, caption });

const activity = (file: string, page: number, name: string) =>
  inside(file, `Page ${page}, Meet the ${name}: a ${name} to colour, its name to trace, a fact to read together and a small challenge`, `Page ${page}: Meet the ${name}`);

const passport = (file: string) =>
  inside(file, "Page 24, My Explorer Passport: twenty animal tracks to colour, one for each animal in the book", "Page 24: My Explorer Passport");

const certificate = (file: string) =>
  inside(file, "Page 26, Certificate of Achievement: made out to an official Little Explorer, with space for a name and a grown-up signature", "Page 26: Certificate of Achievement");

const books = [
  {
    title: "On the Farm",
    etsy: siteConfig.kids.onTheFarm,
    note: "Go on, turn the page. I'm on page 19.",
    pages: [
      { src: "/kids/on-the-farm.webp", w: 1055, h: 1491, alt: "Cover of Little Wild Explorers: On the Farm", caption: "The cover" },
      activity("farm-cow", 4, "cow"),
      activity("farm-llama", 19, "llama"),
      passport("farm-passport"),
      certificate("farm-certificate"),
    ],
  },
  {
    title: "Into the Wild",
    etsy: siteConfig.kids.intoTheWild,
    note: "Waddle over to page 23. You'll see why.",
    pages: [
      { src: "/kids/into-the-wild.webp", w: 1055, h: 1491, alt: "Cover of Little Wild Explorers: Into the Wild", caption: "The cover" },
      activity("wild-panda", 15, "giant panda"),
      activity("wild-penguin", 23, "penguin"),
      passport("wild-passport"),
      certificate("wild-certificate"),
    ],
  },
  {
    title: "Africa",
    etsy: siteConfig.kids.africa,
    note: "Page 4 comes with a roar. Do it properly.",
    pages: [
      { src: "/kids/africa-cover.webp", w: 1055, h: 1492, alt: "Cover of Little Wild Explorers: Africa", caption: "The cover" },
      activity("africa-lion", 4, "lion"),
      activity("africa-pangolin", 22, "pangolin"),
      passport("africa-passport"),
      certificate("africa-certificate"),
    ],
  },
];

/** On wide screens the book opens as spreads (cover, then pairs); on phones it turns one page at a time. */
const spreads = [[0], [1, 2], [3, 4]];
const singles = [[0], [1], [2], [3], [4]];

const query = "(min-width: 40.01rem)";
const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

/** A small flip-through of real pages from the three Little Wild Explorers books. */
export default function LookInside() {
  const wide = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => true);
  const [bookIndex, setBookIndex] = useState(0);
  const [page, setPage] = useState(0);
  const [back, setBack] = useState(false);
  const touchX = useRef<number | null>(null);

  const book = books[bookIndex];
  const views = wide ? spreads : singles;
  const at = views.findIndex((view) => view.includes(page));
  const shown = views[at];

  // Fetch a book's pages as soon as someone shows interest, so a turn never flashes blank.
  const warm = (index: number) => books[index].pages.forEach((p) => { new Image().src = p.src; });

  const pick = (index: number) => {
    warm(index);
    setBack(false);
    setBookIndex(index);
    setPage(0);
  };

  const turn = (step: 1 | -1) => {
    const next = views[at + step];
    if (!next) return;
    warm(bookIndex);
    setBack(step < 0);
    setPage(next[0]);
  };

  return (
    <div className="lookin">
      <div className="lookin__text">
        <h2 id="look-title">Have a look inside</h2>
        <p className="lead">Real pages from all three books. Pick one and turn the page.</p>
        <div className="lookin__pick" role="group" aria-label="Choose a book">
          {books.map((b, i) => (
            <button key={b.title} type="button" aria-pressed={i === bookIndex} onPointerEnter={() => warm(i)} onClick={() => pick(i)}>
              {b.title}
            </button>
          ))}
        </div>
        <p className="lookin__buy">
          <a href={book.etsy} target="_blank" rel="noreferrer" className="link">Get {book.title} on Etsy</a>
        </p>
      </div>

      <div className="lookin__stage" role="group" aria-label={`Pages from ${book.title}`}>
        <div
          className={`lookin__book${at === 0 ? " lookin__book--closed" : ""}`}
          onPointerEnter={() => warm(bookIndex)}
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const moved = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(moved) > 45) turn(moved < 0 ? 1 : -1);
          }}
        >
          {(at === 0 || !wide) && (
            <p className="lookin__note">
              {book.note}
              <span><strong>Quill</strong>, llama</span>
            </p>
          )}
          {shown.map((i) => (
            <img
              key={book.pages[i].src}
              className={`lookin__page${back ? " lookin__page--back" : ""}`}
              src={book.pages[i].src}
              alt={book.pages[i].alt}
              width={book.pages[i].w}
              height={book.pages[i].h}
              loading="lazy"
            />
          ))}
        </div>

        <div className="lookin__turn">
          <button type="button" onClick={() => turn(-1)} disabled={at === 0} aria-label="Previous page">
            <span aria-hidden="true">&larr;</span>
          </button>
          <span className="lookin__count">{at + 1} of {views.length}</span>
          <button type="button" onClick={() => turn(1)} disabled={at === views.length - 1} aria-label="Next page">
            <span aria-hidden="true">&rarr;</span>
          </button>
        </div>
        <p className="lookin__caption" aria-live="polite">{shown.map((i) => book.pages[i].caption).join(" · ")}</p>
      </div>
    </div>
  );
}
