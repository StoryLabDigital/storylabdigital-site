import Link from "next/link";

export default function RevampPreviewHeader({ kids = false }: { kids?: boolean }) {
  return (
    <>
      <div className="bg-[#0b0f17] px-4 py-2 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-white/75 sm:text-xs">
        StoryLabDigital website refresh · concept preview
      </div>
      <header className="sticky top-0 z-40 border-b border-black/10 bg-[#f7f7f5]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8 lg:px-10">
          <Link
            href="/revamp-preview"
            aria-label="StoryLabDigital concept home"
            className="shrink-0 text-lg font-semibold tracking-[-0.055em] sm:text-xl"
          >
            storylabdigital<span className="ml-1 text-[#316bff]">●</span>
          </Link>

          <nav aria-label="Concept navigation" className="hidden items-center gap-5 text-sm xl:flex">
            <Link className="transition-colors hover:text-[#316bff]" href="/revamp-preview#studio">Studio</Link>
            <Link className="transition-colors hover:text-[#316bff]" href="/revamp-preview#services">What we do</Link>
            <Link className="transition-colors hover:text-[#316bff]" href="/revamp-preview#work">Our work</Link>
            <Link className="transition-colors hover:text-[#316bff]" href="/work/save-squad">Case studies</Link>
            <Link className={`transition-colors hover:text-[#316bff] ${kids ? "font-semibold text-[#286747]" : ""}`} href="/revamp-preview/kids">SLD Kids</Link>
            <Link className="transition-colors hover:text-[#316bff]" href="/field-notes">Field Notes</Link>
            <Link className="transition-colors hover:text-[#316bff]" href="/the-lab">The Lab</Link>
            <Link className="border border-[#0b0f17] px-4 py-2.5 font-semibold transition-colors hover:bg-[#0b0f17] hover:text-white" href="/contact">
              Start a conversation
            </Link>
          </nav>

          <nav aria-label="Mobile concept navigation" className="flex items-center gap-4 text-sm xl:hidden">
            <Link className="transition-colors hover:text-[#316bff]" href="/revamp-preview#services">Services</Link>
            <Link className={`font-semibold transition-colors hover:text-[#286747] ${kids ? "text-[#286747]" : ""}`} href="/revamp-preview/kids">Kids</Link>
            <Link className="hidden border border-[#0b0f17] px-3 py-2 font-semibold sm:inline-flex" href="/contact">Contact</Link>
          </nav>
        </div>
      </header>
    </>
  );
}
