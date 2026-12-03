"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import type { WorkItem } from "@/data/work";

type WorkGalleryProps = {
  items: WorkItem[];
};

const still = (poster: string) => poster.replace("/posters/", "/home/rail/").replace(".jpeg", ".webp");

export default function WorkGallery({ items }: WorkGalleryProps) {
  const [activeItem, setActiveItem] = useState<WorkItem | null>(null);
  const [filter, setFilter] = useState<string>("All");
  const closeRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const categories = ["All", ...Array.from(new Set(items.map((i) => i.category)))];
  const shown = filter === "All" ? items : items.filter((i) => i.category === filter);

  useEffect(() => {
    if (!activeItem) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    void videoRef.current?.play().catch(() => undefined);
    const opener = openerRef.current;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveItem(null);
    };
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
      opener?.focus();
    };
  }, [activeItem]);

  return (
    <>
      <div className="filters" role="group" aria-label="Show films by kind">
        {categories.map((c) => (
          <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}>
            {c}
          </button>
        ))}
      </div>

      <h2 className="visually-hidden">The films</h2>
      <div className="films">
        {shown.map((item, index) => (
          <article id={item.slug} key={item.slug} className={index === 0 && filter === "All" ? "film film--lead" : "film"}>
            <div className="film__pic" data-slot={`work-${item.slug}`} data-alt={`${item.title} still`} data-kind="product">
              <img src={still(item.poster)} alt={`A still from ${item.title}`} loading={index < 2 ? "eager" : "lazy"} width={960} height={510} />
            </div>
            <div className="film__body">
              <h3 className="film__title">{item.title}</h3>
              <p className="film__meta">
                {item.client}, {item.category.toLowerCase()}
              </p>
              <p className="film__text">{item.description}</p>
              <div className="film__actions">
                <button
                  type="button"
                  className="btn btn--ticket"
                  onClick={(e) => {
                    openerRef.current = e.currentTarget;
                    setActiveItem(item);
                  }}
                  aria-label={`Play ${item.title}`}
                >
                  Play film
                </button>
                {item.caseStudy ? (
                  <Link href={item.caseStudy} className="link">
                    Read the case study
                  </Link>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </div>

      {activeItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeItem.title} video`}
          className="player"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveItem(null);
          }}
        >
          <div className="player__inner">
            <div className="player__head">
              <div>
                <h2 className="player__title">{activeItem.title}</h2>
                <p className="player__meta">
                  {activeItem.client}, {activeItem.category.toLowerCase()}
                </p>
              </div>
              <button ref={closeRef} type="button" onClick={() => setActiveItem(null)} className="btn btn--ticket">
                Close
              </button>
            </div>
            <div className="player__frame">
              <video ref={videoRef} key={activeItem.video} src={activeItem.video} poster={activeItem.poster} controls playsInline preload="metadata" />
            </div>
            <p className="player__text">{activeItem.description}</p>
          </div>
        </div>
      ) : null}
    </>
  );
}
