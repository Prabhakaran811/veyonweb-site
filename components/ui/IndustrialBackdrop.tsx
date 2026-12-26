"use client";

import { useRef } from "react";
import Image from "next/image";
import { useReducedMotion, useScroll, useTransform } from "framer-motion";
import * as m from "framer-motion/m";

export type IndustrialBackground = "factory" | "engineering" | "connected";

const backgrounds: Record<IndustrialBackground, string> = {
  factory: "/images/backgrounds/manufacturing-floor.webp",
  engineering: "/images/backgrounds/engineering-workbench.webp",
  connected: "/images/backgrounds/connected-controls.webp",
};

export default function IndustrialBackdrop({ scene, preload = true }: { scene: IndustrialBackground; preload?: boolean }) {
  const backdrop = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: backdrop, offset: ["start 90%", "end 10%"] });
  const camera = useTransform(scrollYProgress, [0, 0.5, 1], [
    "perspective(1200px) translateY(-7%) rotateX(7deg) rotateY(-5deg) scale(1.25)",
    "perspective(1200px) translateY(0%) rotateX(0deg) rotateY(0deg) scale(1.12)",
    "perspective(1200px) translateY(7%) rotateX(-7deg) rotateY(5deg) scale(1.25)",
  ]);

  return (
    <div ref={backdrop} aria-hidden="true" className="industrial-backdrop">
      <m.div className="industrial-backdrop-image absolute inset-0" style={{ transform: reducedMotion ? "none" : camera }}>
        <Image src={backgrounds[scene]} alt="" fill sizes="100vw" preload={preload} className="object-cover object-[68%_center]" />
      </m.div>
      <div className="industrial-backdrop-overlay" />
    </div>
  );
}
