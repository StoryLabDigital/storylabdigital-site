"use client";

import { useRef, useState } from "react";

import type { SaveSquadEpisode } from "@/data/save-squad";

type SaveSquadEpisodeGalleryProps = {
  episodes: SaveSquadEpisode[];
};

export default function SaveSquadEpisodeGallery({
  episodes,
}: SaveSquadEpisodeGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const playerRef = useRef<HTMLDivElement>(null);
  const activeEpisode = episodes[activeIndex];

  const selectEpisode = (index: number) => {
    setActiveIndex(index);

    if (index !== activeIndex) {
      window.setTimeout(() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        playerRef.current?.scrollIntoView({
          behavior: reduce ? "auto" : "smooth",
          block: "center",
        });
      }, 0);
    }
  };

  return (
    <div className="episodes">
      <div ref={playerRef} className="episodes__player">
        <div className="episodes__now">
          <div>
            <h3>{activeEpisode.title}</h3>
            <p className="episodes__num">Episode {activeEpisode.number} of {episodes.length}</p>
          </div>
          <a href={`https://www.youtube.com/watch?v=${activeEpisode.youtubeId}`} target="_blank" rel="noreferrer" className="link">
            Watch on YouTube
          </a>
        </div>
        <div className="filmstrip">
          <div className="frame16">
            <iframe
              key={activeEpisode.youtubeId}
              src={`https://www.youtube-nocookie.com/embed/${activeEpisode.youtubeId}?rel=0`}
              title={`Save Squad Episode ${activeEpisode.number}: ${activeEpisode.title}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>
      </div>

      <ol className="episodes__list">
        {episodes.map((episode, index) => {
          const isActive = index === activeIndex;
          return (
            <li key={episode.youtubeId}>
              <button type="button" onClick={() => selectEpisode(index)} aria-pressed={isActive}>
                <span className="episodes__thumb">
                  <img src={episode.image} alt={episode.alt} loading="lazy" width={1400} height={768} />
                </span>
                <span className="episodes__label">
                  <span className="episodes__n">{episode.number}</span>
                  {episode.title}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
