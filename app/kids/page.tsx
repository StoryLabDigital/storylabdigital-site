import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "StoryLabDigital Kids | Little Wild Explorers",
  description:
    "Explore printable animal activity books for curious kids: colour, trace, discover and play with StoryLabDigital Kids and Little Wild Explorers.",
  alternates: {
    canonical: "/kids",
  },
  openGraph: {
    title: "StoryLabDigital Kids | Big adventures for little minds",
    description:
      "Printable animal activity books made for curious young explorers and the grown-ups who join them.",
    url: "/kids",
    images: ["/kids/safari-adventures.webp"],
  },
};

const books = [
  {
    title: "On the Farm",
    detail: "Meet familiar farm animals through colouring, tracing and discovery.",
    image: "/kids/on-the-farm.webp",
    alt: "Little Wild Explorers On the Farm activity book cover",
  },
  {
    title: "Into the Wild",
    detail: "Take a first safari with friendly wildlife and hands-on activities.",
    image: "/kids/into-the-wild.webp",
    alt: "Little Wild Explorers Into the Wild activity book cover",
  },
  {
    title: "Africa",
    detail: "Explore African wildlife with animal facts, tracks and challenges.",
    image: "/kids/africa-cover.webp",
    alt: "Little Wild Explorers Africa activity book cover",
  },
] as const;

export default function KidsPage() {
  return (
    <div className="min-h-screen bg-[#f7f7f5] text-[#0b0f17]">
      <Header />

      <main id="main-content">
        <section className="overflow-hidden border-b border-black/10 bg-[#fff4d8]">
          <div className="sld-container grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-24">
            <div>
              <p className="sld-label text-[#286747]">StoryLabDigital Kids</p>
              <h1 className="mt-7 max-w-3xl text-5xl font-light leading-[0.96] tracking-[-0.065em] sm:text-7xl lg:text-[5.5rem]">
                Big adventures for
                <br />
                <span className="font-medium text-[#286747]">little minds.</span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-8 text-black/65 sm:text-lg">
                Little Wild Explorers turns animal curiosity into a hands-on
                adventure. Printable activity books invite children to colour,
                trace, discover and play, with room for grown-ups to join in.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href={siteConfig.kids.etsy}
                  target="_blank"
                  rel="noreferrer"
                  className="sld-button inline-flex items-center justify-center border border-[#286747] bg-[#286747] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#17452f] hover:bg-[#17452f]"
                >
                  Shop the Kids collection
                </a>
                <a
                  href={siteConfig.kids.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="sld-button inline-flex items-center justify-center border border-[#0b0f17]/45 px-6 py-3 text-sm font-semibold text-[#0b0f17] transition-colors hover:border-[#0b0f17] hover:bg-white"
                >
                  Follow the adventures
                </a>
              </div>
              <p className="mt-5 text-sm leading-6 text-black/48">
                Digital downloads, ready to print at home or in the classroom.
              </p>
            </div>

            <div className="relative overflow-hidden border border-black/10 bg-white p-2 shadow-[0_22px_70px_rgba(66,54,25,0.14)] sm:p-3">
              <div className="relative aspect-[3/1] overflow-hidden bg-[#fff8e9]">
                <Image
                  src="/kids/safari-adventures.webp"
                  alt="StoryLabDigital Kids Little Wild Explorers animals with printable activity pages"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-contain"
                />
              </div>
              <p className="px-4 py-3 text-center font-mono text-xs uppercase tracking-[0.16em] text-black/50 sm:py-4">
                Colour · Trace · Discover · Play
              </p>
            </div>
          </div>
        </section>

        <section className="sld-section bg-white">
          <div className="sld-container">
            <div className="grid gap-7 border-b border-black/15 pb-9 sm:grid-cols-[0.7fr_1.3fr] sm:items-end">
              <p className="sld-label text-[#286747]">The Starter Collection</p>
              <div>
                <h2 className="text-4xl font-light leading-[1.02] tracking-[-0.055em] sm:text-6xl">
                  Three books. One very wild start.
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-7 text-black/58 sm:text-lg">
                  The Little Wild Explorers Starter Collection brings together
                  On the Farm, Into the Wild and Africa: three complete books
                  with 81 pages and 60 activities to explore.
                </p>
              </div>
            </div>

            <a
              href={siteConfig.kids.etsy}
              target="_blank"
              rel="noreferrer"
              aria-label="Shop the Little Wild Explorers Starter Collection on Etsy"
              className="group mt-10 block overflow-hidden border border-black/10 bg-[#fff8e9] transition-shadow hover:shadow-[0_20px_60px_rgba(30,49,31,0.12)]"
            >
              <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
                <div className="relative aspect-[1.25] overflow-hidden bg-[#f4ecd8]">
                  <Image
                    src="/kids/starter-collection.webp"
                    alt="Little Wild Explorers Starter Collection: On the Farm, Into the Wild and Africa; 81 pages and 60 activities"
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-contain transition-transform duration-500 group-hover:scale-[1.015]"
                  />
                </div>
                <div className="flex flex-col justify-between gap-10 p-7 sm:p-10 lg:p-12">
                  <div>
                    <p className="sld-label text-[#286747]">The complete starter set</p>
                    <h3 className="mt-5 text-3xl font-light leading-tight tracking-[-0.045em] sm:text-5xl">
                      More adventures.
                      <br />
                      More to discover.
                    </h3>
                    <p className="mt-5 max-w-lg leading-7 text-black/58">
                      Three themed books bring together 20 animals per book,
                      hands-on pages and plenty of reasons to reach for the
                      crayons again.
                    </p>
                    <p className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-black/48">
                      3 complete books · 81 pages · 60 activities
                    </p>
                  </div>
                  <span className="sld-button inline-flex w-fit items-center justify-center border border-[#286747] bg-[#286747] px-6 py-3 text-sm font-semibold text-white transition-colors group-hover:border-[#17452f] group-hover:bg-[#17452f]">
                    Find the Starter Collection on Etsy
                  </span>
                </div>
              </div>
            </a>
          </div>
        </section>

        <section id="books" className="sld-section border-y border-black/10 bg-[#f7f7f5]">
          <div className="sld-container">
            <p className="sld-label text-[#286747]">Pick an adventure</p>
            <div className="mt-5 grid gap-5 sm:grid-cols-[1fr_auto] sm:items-end">
              <h2 className="max-w-3xl text-4xl font-light leading-[1.02] tracking-[-0.055em] sm:text-6xl">
                Small hands. Big discoveries.
              </h2>
              <a
                href={siteConfig.kids.etsy}
                target="_blank"
                rel="noreferrer"
                className="sld-button inline-flex w-fit items-center justify-center border border-[#286747] px-5 py-3 text-sm font-semibold text-[#286747] transition-colors hover:bg-[#286747] hover:text-white"
              >
                Browse the Etsy shop
              </a>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {books.map((book) => (
                <a
                  key={book.title}
                  href={siteConfig.kids.etsy}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full flex-col border border-black/10 bg-white transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(30,49,31,0.10)]"
                >
                  <div className="relative grid aspect-[3/4] place-items-center overflow-hidden bg-[#fff8e9] p-4 sm:p-6">
                    <Image
                      src={book.image}
                      alt={book.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.025]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <p className="sld-label text-[#286747]">Little Wild Explorers</p>
                    <h3 className="mt-4 text-2xl font-medium tracking-[-0.035em]">{book.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-6 text-black/58">{book.detail}</p>
                    <span className="mt-7 border-t border-black/10 pt-4 text-sm font-semibold text-[#286747]">
                      View on Etsy
                    </span>
                  </div>
                </a>
              ))}
            </div>
            <p className="mt-5 text-xs leading-5 text-black/45">
              Each book is a digital download. Check the Etsy listing for its
              current file details before you buy.
            </p>
          </div>
        </section>

        <section className="bg-[#286747] py-16 text-white sm:py-20">
          <div className="sld-container grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className="sld-label text-white/65">For parents, carers and teachers</p>
              <h2 className="mt-5 max-w-3xl text-4xl font-light leading-[1.02] tracking-[-0.055em] sm:text-6xl">
                Make room for a little exploring.
              </h2>
              <p className="mt-5 max-w-2xl leading-7 text-white/75">
                Print a page, pick an animal and let curiosity take it from
                there. Find the activity books on Etsy, or follow StoryLabDigital
                Kids for new ideas and previews.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={siteConfig.kids.etsy}
                target="_blank"
                rel="noreferrer"
                className="sld-button inline-flex items-center justify-center border border-white bg-white px-5 py-3 text-sm font-semibold text-[#286747] transition-colors hover:bg-[#e7f2dd]"
                style={{ color: "#286747" }}
              >
                Visit the Etsy shop
              </a>
              <a
                href={siteConfig.kids.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Follow StoryLabDigital Kids on Instagram"
                className="sld-button inline-flex items-center justify-center border border-white bg-white px-5 py-3 text-sm font-semibold text-[#286747] transition-colors hover:bg-[#e7f2dd]"
                style={{ color: "#286747" }}
              >
                Follow on Instagram
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
