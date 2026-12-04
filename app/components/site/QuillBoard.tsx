type Comment = { quote: string; name: string; role: string };

/**
 * Client comments as cards taped to Quill's whiteboard, with Quill beside it.
 * Cards pin up one by one as the board scrolls into view (see Reveal).
 */
export default function QuillBoard({
  title,
  aside,
  comments,
  quill = "notebook",
  single = false,
}: {
  title: string;
  aside: string;
  comments: readonly Comment[];
  quill?: "notebook" | "coffee";
  single?: boolean;
}) {
  const src = quill === "coffee" ? "/quill/quill-coffee.webp" : "/quill/quill-field-notes.webp";
  const alt =
    quill === "coffee"
      ? "Quill the llama, StoryLabDigital's Employee #1, holding his coffee mug"
      : "Quill the llama, StoryLabDigital's Employee #1, reading from his notebook";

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
        <span className="qboard__tray" aria-hidden="true">
          <i />
          <i />
        </span>
      </div>
      <div className="qboard__quill">
        <p className="qboard__aside">{aside}</p>
        <img src={src} alt={alt} width={1024} height={1536} loading="lazy" />
      </div>
    </div>
  );
}
