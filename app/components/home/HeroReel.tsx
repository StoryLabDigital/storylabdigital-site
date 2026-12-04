"use client";

import { useEffect, useRef, useState } from "react";

function greetingFor(hour: number) {
  if (hour >= 5 && hour < 12) return "Morning from Cape Town. Coffee's on and the reel is running.";
  if (hour >= 12 && hour < 17) return "Afternoon from Cape Town. Pull up a chair and watch a few frames.";
  if (hour >= 17 && hour < 22) return "Evening in Cape Town. I'm still at my desk, sorting tomorrow's frames.";
  return "Late one in Cape Town. The studio's quiet, but I'm still here.";
}

export function QuillNote() {
  const [line, setLine] = useState("Hello from Cape Town. Have a look around the studio.");

  useEffect(() => {
    const hour = Number(
      new Intl.DateTimeFormat("en-ZA", {
        hour: "numeric",
        hourCycle: "h23",
        timeZone: "Africa/Johannesburg",
      }).format(new Date())
    );
    if (Number.isNaN(hour)) return;
    const id = window.setTimeout(() => setLine(greetingFor(hour)), 0);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <p className="note" aria-live="off">
      {line}
      <span className="note__who">
        <strong>Quill</strong>, Employee #1
      </span>
    </p>
  );
}

export function ReelVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) {
      video.pause();
    }
    const sync = () => setPlaying(!video.paused);
    video.addEventListener("play", sync);
    video.addEventListener("pause", sync);
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
      else if (video.dataset.user !== "paused" && !reduce.matches) void video.play().catch(() => undefined);
    });
    io.observe(video);
    return () => {
      io.disconnect();
      video.removeEventListener("play", sync);
      video.removeEventListener("pause", sync);
    };
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      video.dataset.user = "";
      void video.play().catch(() => undefined);
    } else {
      video.dataset.user = "paused";
      video.pause();
    }
  };

  return (
    <>
      <div className="hero__reel" data-slot="hero-reel" data-alt="A muted reel cut from the studio's own films" data-kind="product">
        <video
          ref={ref}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/home/studio-reel-poster.jpg"
          aria-label="Moments from Save Squad, Kayak and Hippo, Reforms in the Roar, Clickbait Chaos and Seeds of Growth"
        >
          <source src="/home/studio-reel.webm" type="video/webm" />
          <source src="/home/studio-reel.mp4" type="video/mp4" />
        </video>
      </div>
      <button
        type="button"
        className="hero__pause"
        onClick={toggle}
        aria-label={playing ? "Pause the reel" : "Play the reel"}
        title={playing ? "Pause the reel" : "Play the reel"}
      >
        <span className={playing ? "hero__pause__icon hero__pause__icon--pause" : "hero__pause__icon hero__pause__icon--play"} aria-hidden="true" />
      </button>
    </>
  );
}
