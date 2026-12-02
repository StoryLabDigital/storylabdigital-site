import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import ClientLogoGrid from "@/app/components/ClientLogoGrid";
import FeaturedWork from "@/app/components/FeaturedWork";
import FieldNotesFeature from "@/app/components/FieldNotesFeature";
import RevampPreviewHeader from "@/app/components/RevampPreviewHeader";
import Testimonials from "@/app/components/Testimonials";

export const metadata: Metadata = {
  title: "Website Refresh Concept | StoryLabDigital",
  description: "A reviewable concept for the StoryLabDigital website refresh.",
  robots: { index: false, follow: false },
};

const services = [
  {
    number: "01",
    title: "Film & campaign content",
    text: "Brand films, campaigns and stories built around something worth saying.",
    tags: "FILM · CAMPAIGNS · BRANDED STORIES",
    href: "#work",
  },
  {
    number: "02",
    title: "Animated learning",
    text: "Complex ideas turned into learning people actually want to finish.",
    tags: "SAVE SQUAD · TRAINING · ACADEMIES",
    href: "/work/save-squad",
  },
  {
    number: "03",
    title: "Explainers & awareness",
    text: "Cyber awareness, change and internal communication made human.",
    tags: "AWARENESS · CHANGE · INTERNAL COMMS",
    href: "/work",
  },
  {
    number: "04",
    title: "AI-assisted production",
    text: "Concept art, characters, voice and rapid content, with the craft still in human hands.",
    tags: "CONCEPT ART · CHARACTERS · VOICE",
    href: "/the-lab",
  },
] as const;

const books = [
  { title: "On the Farm", image: "/kids/on-the-farm.webp", alt: "Little Wild Explorers On the Farm cover" },
  { title: "Into the Wild", image: "/kids/into-the-wild.webp", alt: "Little Wild Explorers Into the Wild cover" },
  { title: "Africa", image: "/kids/africa-cover.webp", alt: "Little Wild Explorers Africa cover" },
] as const;

export default function RevampHomePreview() {
  return (
    <div className="min-h-screen bg-[#f7f7f5] text-[#0b0f17]">
      <RevampPreviewHeader />
      <main id="main-content">
        <section className="relative overflow-hidden border-b border-black/10">
          <div aria-hidden="true" className="absolute -right-24 top-8 h-80 w-80 rounded-full bg-[#316bff]/10 blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:py-24">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#316bff]">StoryLabDigital · Creative studio</p>
              <h1 className="mt-7 max-w-4xl text-5xl font-light leading-[0.94] tracking-[-0.065em] sm:text-7xl lg:text-[5.6rem]">
                Make the complex
                <br />
                <span className="font-medium">impossible to forget.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-8 text-black/60 sm:text-lg">
                We turn important ideas into films, animation, learning experiences and digital tools that help people understand, remember and act.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="#work" className="inline-flex min-h-12 items-center justify-center bg-[#0b0f17] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#316bff]">See the work <span aria-hidden="true" className="ml-3">↗</span></Link>
                <Link href="/contact" className="inline-flex min-h-12 items-center justify-center border border-black/25 px-6 py-3 text-sm font-semibold transition-colors hover:border-[#316bff] hover:text-[#316bff]">Start a conversation</Link>
              </div>
              <p className="mt-6 text-xs uppercase tracking-[0.16em] text-black/40">Cape Town · Working worldwide · The creative studio of 40 Plus Consulting</p>
            </div>

            <Link href="/work/save-squad" aria-label="Explore the Save Squad case study" className="group relative block overflow-hidden bg-[#0b0f17] shadow-[0_28px_80px_rgba(11,15,23,0.20)]">
              <div className="relative aspect-[1.16] sm:aspect-[1.25]">
                <Image src="/save-squad/hero.webp" alt="The animated Save Squad characters created for Alexforbes" fill priority sizes="(max-width: 1024px) 100vw, 48vw" className="object-contain transition-transform duration-500 group-hover:scale-[1.015]" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b0f17]/95 via-[#0b0f17]/55 to-transparent px-5 pb-5 pt-16 text-white sm:px-7 sm:pb-7">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9ab5ff]">Featured case study · Alexforbes</p>
                  <p className="mt-2 text-2xl font-light tracking-[-0.03em] sm:text-3xl">Save Squad: ten stories about money choices.</p>
                  <p className="mt-2 text-sm text-white/65">Animated learning, built as a complete series.</p>
                </div>
              </div>
            </Link>
          </div>
          <div className="relative border-t border-black/10 bg-white/70">
            <div className="mx-auto grid max-w-7xl gap-4 px-5 py-5 text-xs uppercase tracking-[0.12em] text-black/50 sm:grid-cols-3 sm:px-8 lg:px-10">
              <span>Ideas before deliverables</span><span>Human-led, AI-assisted</span><span>Strategy → story → production</span>
            </div>
          </div>
        </section>

        <section id="services" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid gap-6 border-b border-black/10 pb-9 sm:grid-cols-[1fr_0.8fr] sm:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#316bff]">Quill’s special showcase · What we actually do</p>
                <h2 className="mt-4 text-4xl font-light leading-[1.02] tracking-[-0.06em] sm:text-6xl">Different problems.<br />Different ways to tell the story.</h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-black/55">From a single short film to a full learning platform, the format follows the idea. Here’s where we can help.</p>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_0.8fr_1fr] lg:items-center">
              <div className="grid gap-5">
                {services.filter((_, index) => index % 2 === 0).map((service) => (
                  <Link key={service.number} href={service.href} className="group flex min-h-56 flex-col justify-between rounded-2xl border border-black/10 bg-[#fbfbfa] p-6 shadow-[0_8px_30px_rgba(11,15,23,0.04)] transition-all hover:-translate-y-1 hover:border-[#316bff]/35 hover:shadow-[0_18px_45px_rgba(49,107,255,0.11)] sm:p-7">
                    <div className="flex items-start justify-between gap-4"><span className="font-mono text-sm text-[#316bff]">{service.number}</span><span className="grid h-9 w-9 place-items-center rounded-full bg-[#316bff]/10 text-lg text-[#316bff] transition-colors group-hover:bg-[#316bff] group-hover:text-white" aria-hidden="true">↗</span></div>
                    <div><h3 className="max-w-xs text-2xl font-medium leading-tight tracking-[-0.04em]">{service.title}</h3><p className="mt-3 max-w-sm text-sm leading-6 text-black/55">{service.text}</p><p className="mt-5 border-t border-black/10 pt-4 font-mono text-[9px] uppercase tracking-[0.14em] text-black/40 sm:text-[10px]">{service.tags}</p></div>
                  </Link>
                ))}
              </div>

              <figure className="relative mx-auto flex w-full max-w-xs flex-col items-center justify-end overflow-hidden rounded-[2rem] bg-[radial-gradient(ellipse_at_50%_35%,#e5edff_0%,#f6f8ff_45%,#fff_76%)] px-4 pt-8 lg:min-h-[31rem] lg:max-w-none">
                <div className="relative aspect-[0.72] w-full max-w-[18rem]">
                  <Image src="/quill/quill-coffee.webp" alt="Quill, StoryLabDigital’s curious llama mascot" fill sizes="(max-width: 1024px) 288px, 28vw" className="object-contain object-bottom" />
                </div>
                <figcaption className="relative z-10 -mt-2 pb-5 text-center"><p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#316bff]">Quill · Employee #1</p><p className="mt-1 text-xs text-black/50">Chief Curiosity Officer</p></figcaption>
              </figure>

              <div className="grid gap-5">
                {services.filter((_, index) => index % 2 === 1).map((service) => (
                  <Link key={service.number} href={service.href} className="group flex min-h-56 flex-col justify-between rounded-2xl border border-black/10 bg-[#fbfbfa] p-6 shadow-[0_8px_30px_rgba(11,15,23,0.04)] transition-all hover:-translate-y-1 hover:border-[#316bff]/35 hover:shadow-[0_18px_45px_rgba(49,107,255,0.11)] sm:p-7">
                    <div className="flex items-start justify-between gap-4"><span className="font-mono text-sm text-[#316bff]">{service.number}</span><span className="grid h-9 w-9 place-items-center rounded-full bg-[#316bff]/10 text-lg text-[#316bff] transition-colors group-hover:bg-[#316bff] group-hover:text-white" aria-hidden="true">↗</span></div>
                    <div><h3 className="max-w-xs text-2xl font-medium leading-tight tracking-[-0.04em]">{service.title}</h3><p className="mt-3 max-w-sm text-sm leading-6 text-black/55">{service.text}</p><p className="mt-5 border-t border-black/10 pt-4 font-mono text-[9px] uppercase tracking-[0.14em] text-black/40 sm:text-[10px]">{service.tags}</p></div>
                  </Link>
                ))}
              </div>
            </div>

            <Link href="/the-lab" className="group mt-6 grid gap-6 rounded-2xl bg-[#f3f6ff] p-6 transition-colors hover:bg-[#eaf0ff] sm:grid-cols-[0.7fr_1.3fr] sm:items-center sm:p-8 lg:grid-cols-[1fr_1.2fr_1.8fr_auto]">
              <span className="font-mono text-sm text-[#316bff]">05 · LEARNING EXPERIENCES</span>
              <h3 className="text-2xl font-medium tracking-[-0.04em] sm:text-3xl">Strategy, content, platform, learning.</h3>
              <p className="max-w-2xl text-sm leading-6 text-black/55">From onboarding and internal training to complete digital academies. We shape the story and build the learning experience around it.</p>
              <span className="grid h-11 w-11 place-items-center rounded-full bg-[#316bff] text-xl text-white transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
            </Link>

            <p className="mt-7 text-sm leading-6 text-black/45">Also available: websites, e-commerce and no-code automation, shaped around the way your customers and teams need to move.</p>
          </div>
        </section>

        <section id="work" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid gap-6 sm:grid-cols-[1fr_0.8fr] sm:items-end">
              <div><p className="font-mono text-xs uppercase tracking-[0.2em] text-[#316bff]">Selected work</p><h2 className="mt-4 text-4xl font-light leading-[1.02] tracking-[-0.06em] sm:text-6xl">Proof lives in the work.</h2></div>
              <p className="max-w-xl text-base leading-7 text-black/55">A few different challenges. A few different formats. The same focus on making the message land.</p>
            </div>
            <div className="mt-10"><FeaturedWork excludeSlugs={["save-squad"]} /></div>
          </div>
        </section>

        <section id="kids" className="scroll-mt-24 border-y border-[#286747]/10 bg-[#fff4d8] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#286747]">A little more adventure · StoryLabDigital Kids</p>
              <h2 className="mt-5 max-w-xl text-4xl font-light leading-[1.02] tracking-[-0.06em] sm:text-6xl">Big adventures for little minds.</h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-black/60">Printable activity books that turn animal curiosity into time to colour, trace, discover and play.</p>
              <Link href="/revamp-preview/kids" className="mt-7 inline-flex min-h-12 items-center justify-center bg-[#286747] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#17452f]">Explore StoryLabDigital Kids <span aria-hidden="true" className="ml-3">↗</span></Link>
              <p className="mt-4 text-xs text-black/45">A dedicated Kids destination · Etsy-first sales · Adult products stay off this site</p>
            </div>
            <div className="grid grid-cols-3 gap-3 sm:gap-5">
              {books.map((book) => (
                <Link key={book.title} href="/revamp-preview/kids" className="group overflow-hidden border border-black/10 bg-white p-2 shadow-[0_12px_35px_rgba(49,60,31,0.09)] sm:p-3">
                  <div className="relative aspect-[0.72]"><Image src={book.image} alt={book.alt} fill sizes="(max-width: 640px) 30vw, 20vw" className="object-contain transition-transform duration-300 group-hover:scale-[1.025]" /></div>
                  <p className="pt-2 text-center text-[10px] font-semibold text-[#286747] sm:pt-3 sm:text-xs">{book.title}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="studio" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid gap-6 sm:grid-cols-[1fr_0.8fr] sm:items-end"><div><p className="font-mono text-xs uppercase tracking-[0.2em] text-[#316bff]">Trusted to think · Trusted to deliver</p><h2 className="mt-4 text-4xl font-light leading-[1.02] tracking-[-0.06em] sm:text-6xl">Good work gets remembered.</h2></div><p className="max-w-xl text-base leading-7 text-black/55">Experience across business, technology and creative delivery, with clients involved in the thinking from day one.</p></div>
            <div className="mt-10 grid gap-4 border-y border-black/10 py-7 sm:grid-cols-[0.5fr_1.5fr] sm:items-start sm:gap-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#316bff]">The studio</p>
              <div><h3 className="text-2xl font-light tracking-[-0.04em] sm:text-3xl">Led by Chris. Built around the question behind the brief.</h3><p className="mt-3 max-w-3xl text-sm leading-6 text-black/55">StoryLabDigital combines more than 25 years across business, technology and digital delivery with hands-on creative production. Clients work directly with the person shaping the idea and steering the work.</p></div>
            </div>
            <ClientLogoGrid className="mt-12" />
            <div className="mt-12 border-t border-black/10 pt-10"><Testimonials className="mt-6" /></div>
          </div>
        </section>

        <section className="border-y border-black/10 bg-[#f7f7f5] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><div className="mb-9 grid gap-5 sm:grid-cols-[1fr_0.8fr] sm:items-end"><div><p className="font-mono text-xs uppercase tracking-[0.2em] text-[#316bff]">Field Notes</p><h2 className="mt-3 text-3xl font-light tracking-[-0.05em] sm:text-5xl">Ideas from the workbench.</h2></div><p className="max-w-lg text-sm leading-6 text-black/50">A place for observations, experiments and lessons worth passing on.</p></div><FieldNotesFeature /></div>
        </section>

        <section className="bg-[#0b0f17] py-16 text-white sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-end lg:px-10">
            <div><p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9ab5ff]">Bring the problem, or the half-formed idea</p><h2 className="mt-5 max-w-4xl text-4xl font-light leading-[1.02] tracking-[-0.06em] sm:text-6xl">Let’s make something worth remembering.</h2><p className="mt-5 max-w-2xl leading-7 text-white/60">Start with a conversation. We’ll work out what the story needs to do, then shape the right way to make it.</p></div>
            <Link href="/contact" className="inline-flex min-h-12 w-fit items-center justify-center bg-[#316bff] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#0b0f17]">Start a conversation <span aria-hidden="true" className="ml-3">→</span></Link>
          </div>
        </section>
      </main>
      <footer className="border-t border-black/10 bg-white">
        <div className="mx-auto grid max-w-7xl gap-7 px-5 py-9 sm:grid-cols-[1fr_auto] sm:items-center sm:px-8 lg:px-10">
          <div><Link href="/revamp-preview" className="text-lg font-semibold tracking-[-0.05em]">storylabdigital<span className="ml-1 text-[#316bff]">●</span></Link><p className="mt-2 text-xs text-black/45">Independent Creative Studio · Ideas Worth Remembering.</p></div>
          <nav aria-label="Concept footer navigation" className="flex flex-wrap gap-x-5 gap-y-3 text-xs text-black/55"><Link href="/revamp-preview#services" className="hover:text-[#316bff]">What we do</Link><Link href="/revamp-preview#work" className="hover:text-[#316bff]">Our work</Link><Link href="/revamp-preview/kids" className="hover:text-[#286747]">StoryLabDigital Kids</Link><Link href="/field-notes" className="hover:text-[#316bff]">Field Notes</Link><Link href="/the-lab" className="hover:text-[#316bff]">The Lab</Link><Link href="/contact" className="hover:text-[#316bff]">Contact</Link></nav>
          <p className="text-[10px] uppercase tracking-[0.16em] text-black/35 sm:col-span-2">Concept preview · Existing pages remain unchanged</p>
        </div>
      </footer>
    </div>
  );
}
