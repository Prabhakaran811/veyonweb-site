"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";

export default function HeroBackgroundVideo({ src, poster }: { src: string; poster: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const update = () => setEnabled(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  async function togglePlayback() {
    const player = video.current;
    if (!player) return;
    if (!player.paused) {
      player.pause();
      return;
    }
    try {
      await player.play();
    } catch {
      setPlaying(false);
    }
  }

  return (
    <>
      <div className="industrial-backdrop" aria-hidden="true">
        <Image src={poster} alt="" fill sizes="100vw" preload className="object-cover object-[68%_center]" />
        {enabled && (
          <video
            ref={video}
            className={`absolute inset-0 h-full w-full object-cover object-[68%_center] ${hasPlayed ? "visible" : "invisible"}`}
            src={src}
            muted
            autoPlay
            loop
            playsInline
            preload="none"
            onPlaying={() => {
              setHasPlayed(true);
              setPlaying(true);
            }}
            onPause={() => setPlaying(false)}
          />
        )}
        <div className="industrial-backdrop-overlay" />
      </div>
      {enabled && (
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={playing ? "Pause background video" : "Play background video"}
          className="absolute bottom-3 right-4 z-10 grid size-11 place-items-center rounded-full border border-white/50 bg-primary text-white hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {playing ? <Pause aria-hidden size={18} /> : <Play aria-hidden size={18} />}
        </button>
      )}
    </>
  );
}
