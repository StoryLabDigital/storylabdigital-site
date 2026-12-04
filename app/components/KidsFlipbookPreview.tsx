"use client";

import Image from "next/image";
import { useState } from "react";

const spreads = [
  {
    label: "The cover",
    pages: "Cover",
    pagesShown: [
      { src: "/kids/on-the-farm.webp", alt: "Little Wild Explorers On the Farm cover" },
    ],
  },
  {
    label: "Inside the book",
    pages: "Sample pages 2–3",
    pagesShown: [
      { src: "/kids/book-preview/farm-cow.webp", alt: "On the Farm activity page: Meet the cow, with colouring, tracing and a fun fact" },
      { src: "/kids/book-preview/farm-pig.webp", alt: "On the Farm activity page: Meet the pig, with colouring, tracing and a fun fact" },
    ],
  },
  {
    label: "Explorer extras",
    pages: "Sample pages 4–5",
    pagesShown: [
      { src: "/kids/book-preview/farm-certificate.webp", alt: "Little Explorer Certificate of Achievement" },
      { src: "/kids/book-preview/farm-passport.webp", alt: "Little Explorer Passport with animal tracks to colour" },
    ],
  },
] as const;

export default function KidsFlipbookPreview() {
  const [spreadIndex, setSpreadIndex] = useState(0);
  const spread = spreads[spreadIndex];

  function turnPage(direction: -1 | 1) {
    setSpreadIndex((current) => Math.min(spreads.length - 1, Math.max(0, current + direction)));
  }

  return (
    <div className="overflow-hidden border border-[#286747]/15 bg-white shadow-[0_24px_70px_rgba(25,49,34,0.12)]">
      <div className="flex items-center justify-between border-b border-black/10 px-4 py-3 sm:px-6">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#286747] sm:text-xs">
          Little Wild Explorers · On the Farm
        </span>
        <span className="font-mono text-[10px] text-black/45 sm:text-xs">{spread.pages}</span>
      </div>

      <div
        key={spreadIndex}
        aria-live="polite"
        className="grid aspect-[1.32] grid-cols-2 overflow-hidden bg-[#f1eadb] p-3 sm:aspect-[1.42] sm:p-5"
      >
        {spread.pagesShown.length === 1 ? (
          <div className="relative col-start-2 overflow-hidden border-l border-black/10 bg-[#fffdf8] shadow-[-8px_0_16px_rgba(40,35,22,0.08)]">
            <Image
              src={spread.pagesShown[0].src}
              alt={spread.pagesShown[0].alt}
              fill
              priority
              sizes="(max-width: 768px) 42vw, 30vw"
              className="object-contain p-1 sm:p-2"
            />
          </div>
        ) : (
          spread.pagesShown.map((page, index) => (
            <div
              key={page.src}
              className={`relative overflow-hidden bg-[#fffdf8] ${index === 0 ? "border-r border-black/10" : "border-l border-black/10"}`}
            >
              <Image
                src={page.src}
                alt={page.alt}
                fill
                sizes="(max-width: 768px) 44vw, 30vw"
                className="object-contain p-1 sm:p-2"
              />
            </div>
          ))
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/10 px-4 py-4 sm:px-6">
        <div>
          <p className="text-sm font-semibold text-[#0b0f17]">{spread.label}</p>
          <p className="mt-1 text-xs text-black/50">A small preview of one book in the three-book set.</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => turnPage(-1)}
            disabled={spreadIndex === 0}
            aria-label="Turn to the previous sample spread"
            className="grid h-10 w-10 place-items-center border border-black/20 text-lg transition-colors hover:border-[#286747] hover:bg-[#f2f6ef] disabled:cursor-not-allowed disabled:opacity-35"
          >
            ←
          </button>
          <div className="flex gap-1.5 px-1" aria-label={`Preview ${spreadIndex + 1} of ${spreads.length}`}>
            {spreads.map((item, index) => (
              <button
                key={item.label}
                type="button"
                onClick={() => setSpreadIndex(index)}
                aria-label={`Show ${item.label.toLowerCase()}`}
                aria-current={index === spreadIndex ? "step" : undefined}
                className={`h-2.5 w-2.5 rounded-full transition-colors ${index === spreadIndex ? "bg-[#286747]" : "bg-black/15 hover:bg-black/35"}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => turnPage(1)}
            disabled={spreadIndex === spreads.length - 1}
            aria-label="Turn to the next sample spread"
            className="grid h-10 w-10 place-items-center border border-[#286747] bg-[#286747] text-lg text-white transition-colors hover:bg-[#17452f] disabled:cursor-not-allowed disabled:opacity-35"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
