"use client";

import Link from "next/link";
import { useState } from "react";

type Film = {
  slug: string;
  title: string;
  client: string;
  kind: string;
  href: string;
  poster: string;
};

export default function WorkIndex({ films }: { films: Film[] }) {
  const [active, setActive] = useState(0);
  const film = films[active] ?? films[0];

  return (
    <div className="work">
      <div>
        <ul className="index">
          {films.map((item, i) => (
            <li key={item.slug}>
              <Link
                href={item.href}
                aria-current={i === active ? "true" : undefined}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <span className="index__title">{item.title}</span>
                <span className="index__meta">
                  {item.client}, {item.kind.toLowerCase()}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="index__more">
          <Link href="/work" className="link">
            All films and series
          </Link>
        </p>
      </div>

      <figure className="preview" style={{ margin: 0 }}>
        <div className="filmstrip">
        <div className="preview__frame" data-slot="work-preview" data-alt="A still from the film in focus" data-kind="product">
          <img key={film.poster} src={film.poster} alt={`A still from ${film.title} for ${film.client}`} loading="lazy" width={2932} height={1560} />
        </div>
        </div>
        <figcaption className="preview__cap">
          <span>{film.title}</span>
          <span>{film.client}</span>
        </figcaption>
      </figure>
    </div>
  );
}
