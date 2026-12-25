"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useMyceliaReduceMotion } from "@/app/components/motion/useMyceliaReduceMotion";
import { usePrefersReducedMotion } from "@/app/components/motion/usePrefersReducedMotion";

const POSTER_SRC = "/assets/video/liminal-sin-prototype-poster.webp";
const LOOP_WEBM = "/assets/video/liminal-sin-prototype-loop.webm";
const LOOP_MP4 = "/assets/video/liminal-sin-prototype-loop.mp4";
const FULL_WEBM = "/assets/video/liminal-sin-prototype-full.webm";
const FULL_MP4 = "/assets/video/liminal-sin-prototype-full.mp4";
const FRAME_CLASS =
  "relative aspect-video w-full overflow-hidden rounded-xl border border-[color:var(--theme-inset-border)] shadow-sm";

function isDecorativeClone(node: HTMLElement | null): boolean {
  return Boolean(node?.closest("[inert], [aria-hidden='true']"));
}

export function LiminalSinPrototypeVideo() {
  const rootRef = useRef<HTMLDivElement>(null);
  const loopRef = useRef<HTMLVideoElement>(null);
  const { reduceMotion, prefsReady } = useMyceliaReduceMotion();
  const osReduceMotion = usePrefersReducedMotion();
  const reduced = reduceMotion || osReduceMotion;
  const [clone, setClone] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [showFull, setShowFull] = useState(false);

  useLayoutEffect(() => {
    setClone(isDecorativeClone(rootRef.current));
  }, []);

  useEffect(() => {
    if (clone || showFull) return;
    const video = loopRef.current;
    if (!video || !prefsReady) return;

    if (reduced) {
      video.pause();
      return;
    }

    let cancelled = false;
    void video.play().then(
      () => {
        if (!cancelled) setPlaying(true);
      },
      () => {
        if (!cancelled) setPlaying(false);
      },
    );
    return () => {
      cancelled = true;
    };
  }, [clone, prefsReady, reduced, showFull]);

  const toggleLoop = () => {
    const video = loopRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      return;
    }
    video.pause();
  };

  if (clone) {
    return (
      <div ref={rootRef} className={FRAME_CLASS}>
        {/* Decorative glitch clones must not mount a second video decoder. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={POSTER_SRC}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div ref={rootRef} id="prototype-video" className="space-y-3">
      {showFull ? (
        <div className={`${FRAME_CLASS} bg-black`} data-card-media="">
          <video
            key="liminal-sin-prototype-full"
            className="absolute inset-0 h-full w-full object-contain"
            controls
            playsInline
            preload="metadata"
            poster={POSTER_SRC}
            data-card-media=""
            aria-label="Full Liminal Sin prototype video from the Gemini Live Agent Challenge 2026 submission"
          >
            <source src={FULL_WEBM} type="video/webm" />
            <source src={FULL_MP4} type="video/mp4" />
          </video>
        </div>
      ) : (
        <div className={FRAME_CLASS} data-card-media="">
          <video
            key="liminal-sin-prototype-loop"
            ref={loopRef}
            className="absolute inset-0 h-full w-full object-cover"
            muted
            loop
            playsInline
            preload="metadata"
            poster={POSTER_SRC}
            data-card-media=""
            aria-label="Liminal Sin prototype highlight from the Gemini Live Agent Challenge 2026 submission"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          >
            <source src={LOOP_WEBM} type="video/webm" />
            <source src={LOOP_MP4} type="video/mp4" />
          </video>
        </div>
      )}
      <div className="flex flex-wrap gap-3">
        {showFull ? (
          <button
            type="button"
            className="inline-flex min-h-11 items-center rounded-lg border border-[color:var(--theme-chrome-border)] bg-[color:var(--theme-control-bg)] px-4 text-sm font-medium text-studio-text hover:bg-[color:var(--theme-control-bg-active)]"
            data-card-media=""
            onClick={() => setShowFull(false)}
          >
            Back to the looping highlight
          </button>
        ) : (
          <>
            <button
              type="button"
              className="inline-flex min-h-11 items-center rounded-lg border border-[color:var(--theme-chrome-border)] bg-[color:var(--theme-control-bg)] px-4 text-sm font-medium text-studio-text hover:bg-[color:var(--theme-control-bg-active)]"
              data-card-media=""
              aria-pressed={playing}
              onClick={toggleLoop}
            >
              {playing ? "Pause" : "Play"}
            </button>
            <button
              type="button"
              className="inline-flex min-h-11 items-center rounded-lg bg-studio-accent px-4 text-sm font-medium text-[color:var(--studio-accent-fg)] hover:bg-[var(--color-studio-accent-hover)]"
              data-card-media=""
              onClick={() => {
                loopRef.current?.pause();
                setPlaying(false);
                setShowFull(true);
              }}
            >
              Watch the full prototype video (4:03)
            </button>
          </>
        )}
      </div>
    </div>
  );
}
