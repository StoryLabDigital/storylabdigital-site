type Comment = { quote: string; name: string; role: string };

/**
 * Client comments as cards taped to Quill's whiteboard, with Quill beside it.
 * Cards pin up one by one as the board scrolls into view (see Reveal).
 */
export default function QuillBoard({
  title,
  aside,
  comments,
  quill = "clapping",
  single = false,
}: {
  title: string;
  aside: string;
  comments: readonly Comment[];
  quill?: "clapping" | "celebrating";
  single?: boolean;
}) {
  const pose =
    quill === "celebrating"
      ? { src: "/quill/quill-celebrating.webp", w: 996, h: 1520, alt: "Quill the llama, StoryLabDigital's Employee #1, jumping for joy in a shower of confetti" }
      : { src: "/quill/quill-clapping.webp", w: 1013, h: 2048, alt: "Quill the llama, StoryLabDigital's Employee #1, clapping" };

  return (
    <div className={single ? "qboard qboard--single" : "qboard"}>
      <div className="qboard__board">
        <p className="qboard__title">{title}</p>
        <div className="qboard__cards">
          {comments.map((c, i) => (
            <figure key={c.name} className="qcard" data-reveal style={{ ["--i" as string]: i * 3 + 2 }}>
              <blockquote>&ldquo;{c.quote}&rdquo;</blockquote>
              <figcaption>
                <strong>{c.name}</strong>, {c.role}
              </figcaption>
            </figure>
          ))}
        </div>
        <span className="qboard__cap qboard__cap--tl" aria-hidden="true" />
        <span className="qboard__cap qboard__cap--tr" aria-hidden="true" />
        <span className="qboard__cap qboard__cap--bl" aria-hidden="true" />
        <span className="qboard__cap qboard__cap--br" aria-hidden="true" />
        <span className="qboard__tray" aria-hidden="true">
          <img className="qboard__eraser" src="/quill/board-eraser.webp" alt="" width={300} height={67} loading="lazy" />
          <img className="qboard__markers" src="/quill/board-markers.webp" alt="" width={600} height={34} loading="lazy" />
        </span>
      </div>
      <div className="qboard__quill">
        <p className="qboard__aside">{aside}</p>
        <img src={pose.src} alt={pose.alt} width={pose.w} height={pose.h} loading="lazy" />
      </div>
    </div>
  );
}
