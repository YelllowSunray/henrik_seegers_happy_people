"use client";

import { useEffect, useRef, useState } from "react";

const POSTER = "/videos/hendrik-bio-v1.webp";
const SRC = "/videos/hendrik-bio-v1.mp4";

export function SeminarHeroVideo({ className = "" }: { className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [needsTap, setNeedsTap] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const inView = () => {
      const el = video.parentElement ?? video;
      const rect = el.getBoundingClientRect();
      return rect.bottom > 80 && rect.top < window.innerHeight - 40;
    };

    const tryPlay = () => {
      if (!inView()) {
        if (!video.paused) video.pause();
        return;
      }
      video.muted = true;
      video.defaultMuted = true;
      video.loop = true;
      video.playsInline = true;
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");
      video.setAttribute("webkit-playsinline", "true");
      const attempt = video.play();
      if (!attempt) return;
      void attempt.then(() => setNeedsTap(false)).catch(() => setNeedsTap(true));
    };

    tryPlay();

    const root = video.parentElement;
    const io = new IntersectionObserver(() => tryPlay(), {
      threshold: [0, 0.25, 0.6],
    });
    if (root) io.observe(root);

    window.addEventListener("scroll", tryPlay, { passive: true });
    window.addEventListener("pointerdown", tryPlay, { passive: true });
    window.addEventListener("resize", tryPlay);
    const onPlaying = () => setNeedsTap(false);
    video.addEventListener("playing", onPlaying);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", tryPlay);
      window.removeEventListener("pointerdown", tryPlay);
      window.removeEventListener("resize", tryPlay);
      video.removeEventListener("playing", onPlaying);
    };
  }, []);

  return (
    <div
      className={`relative aspect-[4/5] min-h-[16rem] w-full overflow-hidden bg-ink/5 ${className}`}
    >
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover object-top"
        poster={POSTER}
        muted
        loop
        playsInline
        autoPlay
        preload="metadata"
        aria-label="Hendrik Seegers"
      >
        <source src={SRC} type="video/mp4" />
      </video>

      {needsTap ? (
        <button
          type="button"
          className="absolute inset-0 h-full w-full"
          onClick={() => {
            const video = videoRef.current;
            if (!video) return;
            video.muted = true;
            video.loop = true;
            void video.play().then(() => setNeedsTap(false)).catch(() => setNeedsTap(true));
          }}
          aria-label="Hendrik Seegers — afspelen"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={POSTER}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-ink shadow-lg">
              <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-current" aria-hidden>
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </span>
        </button>
      ) : null}
    </div>
  );
}
