"use client";

import { useRef, useState, useSyncExternalStore } from "react";

const pages = [
  { src: "/kids/on-the-farm.webp", w: 1055, h: 1491, alt: "Cover of Little Wild Explorers: On the Farm", caption: "The cover" },
  { src: "/kids/look-inside/farm-cow.webp", w: 900, h: 1273, alt: "Page 4, Meet the cow: a cow to colour, the word Cow to trace, a fact to read together and a small challenge", caption: "Page 4: Meet the cow" },
  { src: "/kids/look-inside/farm-llama.webp", w: 900, h: 1273, alt: "Page 19, Meet the llama: a llama to colour, the word Llama to trace, a fact to read together and a small challenge", caption: "Page 19: Meet the llama" },
  { src: "/kids/look-inside/farm-passport.webp", w: 900, h: 1273, alt: "Page 24, My Explorer Passport: twenty animal tracks to colour, one for each animal in the book", caption: "Page 24: My Explorer Passport" },
  { src: "/kids/look-inside/farm-certificate.webp", w: 900, h: 1273, alt: "Page 26, Certificate of Achievement: made out to an official Little Explorer, with space for a name and a grown-up signature", caption: "Page 26: Certificate of Achievement" },
];

/** On wide screens the book opens as spreads (cover, then pairs); on phones it turns one page at a time. */
const spreads = [[0], [1, 2], [3, 4]];
const singles = pages.map((_, i) => [i]);

const query = "(min-width: 40.01rem)";
const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

/** A small flip-through of real pages from On the Farm. */
export default function LookInside({ href }: { href: string }) {
  const wide = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => true);
  const [page, setPage] = useState(0);
  const [back, setBack] = useState(false);
  const touchX = useRef<number | null>(null);

  const views = wide ? spreads : singles;
  const at = views.findIndex((view) => view.includes(page));
  const shown = views[at];

  // Fetch the other pages as soon as someone shows interest, so a turn never flashes blank.
  const warm = () => pages.forEach((p) => { new Image().src = p.src; });

  const turn = (step: 1 | -1) => {
    const next = views[at + step];
    if (!next) return;
    warm();
    setBack(step < 0);
    setPage(next[0]);
  };

  return (
    <div className="lookin" role="group" aria-label="Look inside On the Farm" onPointerEnter={warm}>
      <div
        className={`lookin__book${at === 0 ? " lookin__book--closed" : ""}`}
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
            Go on, turn the page. I&apos;m on page 19.
            <span><strong>Quill</strong>, llama</span>
          </p>
        )}
        {shown.map((i) => (
          <img
            key={i}
            className={`lookin__page${back ? " lookin__page--back" : ""}`}
            src={pages[i].src}
            alt={pages[i].alt}
            width={pages[i].w}
            height={pages[i].h}
            loading="lazy"
          />
        ))}
      </div>

      <div className="lookin__bar">
        <div className="lookin__turn">
          <button type="button" onClick={() => turn(-1)} disabled={at === 0} aria-label="Previous page">
            <span aria-hidden="true">&larr;</span>
          </button>
          <span className="lookin__count">{at + 1} of {views.length}</span>
          <button type="button" onClick={() => turn(1)} disabled={at === views.length - 1} aria-label="Next page">
            <span aria-hidden="true">&rarr;</span>
          </button>
        </div>
        <p className="lookin__caption" aria-live="polite">{shown.map((i) => pages[i].caption).join(" · ")}</p>
        <a href={href} target="_blank" rel="noreferrer" className="link">Get On the Farm on Etsy</a>
      </div>
    </div>
  );
}
