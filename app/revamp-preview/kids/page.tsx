import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import KidsFlipbookPreview from "@/app/components/KidsFlipbookPreview";
import RevampPreviewHeader from "@/app/components/RevampPreviewHeader";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "StoryLabDigital Kids Concept | Little Wild Explorers",
  description: "A concept preview for the StoryLabDigital Kids product experience.",
  robots: { index: false, follow: false },
};

const books = [
  { title: "On the Farm", detail: "Farmyard friends, first facts and simple challenges.", image: "/kids/on-the-farm.webp", alt: "Little Wild Explorers On the Farm cover" },
  { title: "Into the Wild", detail: "Meet familiar and much-loved wild animals.", image: "/kids/into-the-wild.webp", alt: "Little Wild Explorers Into the Wild cover" },
  { title: "Africa", detail: "Discover animals and habitats from across Africa.", image: "/kids/africa-cover.webp", alt: "Little Wild Explorers Africa cover" },
] as const;

export default function RevampKidsPreview() {
  return (
    <div className="min-h-screen bg-[#fffdf8] text-[#17251d]">
      <RevampPreviewHeader kids />
      <main id="main-content">
        <section className="overflow-hidden bg-[#fff4d8]">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-10 lg:py-24">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#286747]">StoryLabDigital Kids · Little Wild Explorers</p>
              <h1 className="mt-6 max-w-3xl text-5xl font-light leading-[0.94] tracking-[-0.065em] sm:text-7xl lg:text-[5.5rem]">Big adventures<br />for <span className="font-medium text-[#286747]">little minds.</span></h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-black/60 sm:text-lg">A print-at-home animal activity collection for curious kids and the grown-ups who join them. Colour, trace, discover and play.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={siteConfig.kids.etsy} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center bg-[#286747] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#17452f]">Shop the Starter Collection on Etsy <span aria-hidden="true" className="ml-3">↗</span></a>
                <a href="#preview" className="inline-flex min-h-12 items-center justify-center border border-[#286747]/35 px-6 py-3 text-sm font-semibold text-[#286747] transition-colors hover:bg-white">Peek inside</a>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#286747]/15 pt-5 font-mono text-[10px] uppercase tracking-[0.13em] text-[#286747]/75 sm:text-xs">
                <span>3 complete books</span><span>81 pages</span><span>60 activities</span><span>Ages 3–6</span>
              </div>
            </div>

            <div className="grid grid-cols-3 items-end gap-3 sm:gap-5">
              {books.map((book, index) => (
                <a key={book.title} href={siteConfig.kids.etsy} target="_blank" rel="noreferrer" className={`group border border-black/10 bg-white p-2 shadow-[0_20px_55px_rgba(40,54,28,0.12)] transition-transform hover:-translate-y-1 sm:p-3 ${index === 1 ? "-translate-y-4 sm:-translate-y-6" : ""}`}>
                  <div className="relative aspect-[0.72]"><Image src={book.image} alt={book.alt} fill sizes="(max-width: 640px) 30vw, 24vw" className="object-contain" /></div>
                  <p className="pt-2 text-center text-[9px] font-semibold leading-tight text-[#286747] sm:pt-3 sm:text-xs">{book.title}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="preview" className="scroll-mt-20 border-b border-black/10 bg-white py-16 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-center lg:gap-16 lg:px-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#286747]">A small peek inside</p>
              <h2 className="mt-4 max-w-xl text-4xl font-light leading-[1.02] tracking-[-0.06em] sm:text-6xl">Turn a few pages. Picture the whole adventure.</h2>
              <p className="mt-5 max-w-xl leading-7 text-black/58">Preview the On the Farm cover, two real activity pages, the achievement certificate and the Explorer Passport. The full collection includes three complete books.</p>
              <ul className="mt-7 space-y-3 border-t border-black/10 pt-6 text-sm text-black/65">
                <li className="flex gap-3"><span className="font-semibold text-[#286747]">01</span><span>Colour a friendly animal and trace its name.</span></li>
                <li className="flex gap-3"><span className="font-semibold text-[#286747]">02</span><span>Share a fun fact and try a grown-up guided challenge.</span></li>
                <li className="flex gap-3"><span className="font-semibold text-[#286747]">03</span><span>Collect animal tracks and celebrate with a certificate.</span></li>
              </ul>
              <p className="mt-6 text-xs leading-5 text-black/42">These are selected preview pages. The complete PDF collection is available through Etsy.</p>
            </div>
            <KidsFlipbookPreview />
          </div>
        </section>

        <section className="bg-[#f7f7f5] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid gap-5 border-b border-black/10 pb-8 sm:grid-cols-[1fr_0.8fr] sm:items-end">
              <div><p className="font-mono text-xs uppercase tracking-[0.2em] text-[#286747]">Three books · one starter collection</p><h2 className="mt-4 text-4xl font-light tracking-[-0.06em] sm:text-6xl">Choose a first adventure.</h2></div>
              <p className="max-w-lg text-sm leading-6 text-black/55">The collection brings together familiar farm animals, a first safari and an African wildlife adventure.</p>
            </div>
            <div className="mt-9 grid gap-5 md:grid-cols-3">
              {books.map((book) => (
                <a key={book.title} href={siteConfig.kids.etsy} target="_blank" rel="noreferrer" className="group grid grid-cols-[7rem_1fr] gap-5 border border-black/10 bg-white p-4 transition-shadow hover:shadow-[0_16px_40px_rgba(40,54,28,0.10)] sm:grid-cols-[8rem_1fr] sm:p-5">
                  <div className="relative aspect-[0.72] bg-[#fff4d8]"><Image src={book.image} alt={book.alt} fill sizes="128px" className="object-contain" /></div>
                  <div className="self-center"><p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#286747]">Little Wild Explorers</p><h3 className="mt-2 text-xl font-medium tracking-[-0.04em]">{book.title}</h3><p className="mt-2 text-sm leading-5 text-black/55">{book.detail}</p></div>
                </a>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-5 border-t border-black/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xl text-sm leading-6 text-black/55">Digital PDF download. Print at home or use a compatible drawing app. Purchase and download through Etsy.</p>
              <a href={siteConfig.kids.etsy} target="_blank" rel="noreferrer" className="inline-flex min-h-12 w-fit items-center justify-center bg-[#286747] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#17452f]">Find the collection on Etsy <span aria-hidden="true" className="ml-3">↗</span></a>
            </div>
          </div>
        </section>

        <section className="bg-[#286747] py-14 text-white sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-7 px-5 sm:px-8 sm:grid-cols-[1fr_auto] sm:items-center lg:px-10">
            <div><p className="font-mono text-xs uppercase tracking-[0.2em] text-white/65">Keep the adventures coming</p><h2 className="mt-3 text-3xl font-light tracking-[-0.05em] sm:text-5xl">Find us on Etsy. Follow along on Instagram.</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-white/75">See the complete activity collection on Etsy and follow StoryLabDigital Kids for new pages and ideas.</p></div>
            <div className="flex flex-wrap gap-3">
              <a href={siteConfig.kids.etsy} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center bg-white px-5 py-3 text-sm font-semibold text-[#286747] transition-colors hover:bg-[#e7f2dd]">Visit Etsy ↗</a>
              <a href={siteConfig.kids.instagram} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center border border-white/75 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#286747]">Follow Instagram ↗</a>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-black/10 bg-[#fffdf8] py-8 text-xs text-black/45">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 sm:px-8 lg:px-10"><Link href="/revamp-preview" className="font-semibold text-[#0b0f17]">storylabdigital <span className="text-[#316bff]">●</span></Link><p>Concept preview · Purchases are completed on Etsy.</p><Link href="/revamp-preview" className="transition-colors hover:text-[#286747]">Back to the studio ↗</Link></div>
      </footer>
    </div>
  );
}
