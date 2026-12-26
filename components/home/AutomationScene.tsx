"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useScroll, useTransform, type MotionValue } from "framer-motion";
import * as m from "framer-motion/m";
import "./automation-scene.css";

const stages = [
  {
    title: "Control the machine",
    text: "PLCs coordinate machine sequences. HMI screens give operators direct control and status feedback.",
    href: "/services/plc-automation",
    link: "Explore PLC automation",
    image: "/images/backgrounds/engineering-workbench.webp",
    alt: "Industrial automation components on an engineering workbench",
  },
  {
    title: "See the process",
    text: "SCADA brings equipment status, alarms, and process trends into one operator view.",
    href: "/control-panels",
    link: "Explore control panels",
    image: "/images/projects/ced-plant-automation/ced-line.webp",
    alt: "Illustrative CED coating line with an HMI cabinet and overhead conveyor",
  },
  {
    title: "Connect the plant",
    text: "IIoT brings machine data into production monitoring so teams can track performance across equipment.",
    href: "/services/iiot-solutions",
    link: "Explore IIoT solutions",
    image: "/images/backgrounds/connected-controls.webp",
    alt: "Connected industrial controllers and network cabling",
  },
] as const;

function SceneLayer({ stage, index, progress }: {
  stage: (typeof stages)[number];
  index: number;
  progress: MotionValue<number>;
}) {
  const center = (index + 0.5) / stages.length;
  const opacity = useTransform(progress, [center - 0.23, center - 0.1, center + 0.1, center + 0.23], [
    index === 0 ? 1 : 0, 1, 1, index === stages.length - 1 ? 1 : 0,
  ]);
  const transform = useTransform(progress, [center - 0.23, center, center + 0.23], [
    "perspective(900px) translateX(-7%) rotateY(-13deg) scale(1.24)",
    "perspective(900px) translateX(0%) rotateY(0deg) scale(1.07)",
    "perspective(900px) translateX(7%) rotateY(13deg) scale(1.24)",
  ]);

  return (
    <m.div className="absolute inset-0" style={{ opacity, transform }}>
      <Image src={stage.image} alt="" fill sizes="(min-width: 1280px) 700px, 55vw" className="object-cover" />
    </m.div>
  );
}

export default function AutomationScene() {
  const sequence = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sequence, offset: ["start center", "end center"] });

  return (
    <section aria-labelledby="automation-scene-heading" className="bg-[#102d24] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <h2 id="automation-scene-heading" className="max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
          From machine control to plant visibility
        </h2>
        <div ref={sequence} className="vey-automation-sequence mt-8 lg:mt-12">
          <div aria-hidden="true" className="vey-automation-stage">
            <div className="vey-automation-frame relative w-full overflow-hidden rounded-2xl border border-white/20 bg-primary">
              {stages.map((stage, index) => <SceneLayer key={stage.title} stage={stage} index={index} progress={scrollYProgress} />)}
            </div>
          </div>
          <ol className="vey-automation-steps">
            {stages.map((stage) => (
              <li key={stage.title} className="vey-automation-step">
                <div className="vey-automation-inline relative aspect-video overflow-hidden bg-primary">
                  <Image src={stage.image} alt={stage.alt} fill sizes="(min-width: 768px) 33vw, 95vw" className="object-cover" />
                </div>
                <div className="vey-automation-copy">
                  <h3 className="text-2xl font-bold tracking-tight lg:text-3xl">{stage.title}</h3>
                  <p className="mt-3 max-w-sm leading-relaxed text-white/80">{stage.text}</p>
                  <Link href={stage.href} className="mt-5 inline-flex min-h-11 w-fit items-center font-semibold text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">{stage.link}</Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
