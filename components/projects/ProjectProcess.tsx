"use client";

import type { projectProcesses } from "@/data/project-processes";
import { useState } from "react";
import "./project-process.css";

export default function ProjectProcess({ id, title, stages }: (typeof projectProcesses)[string]) {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section id={id} className="vp-copy scroll-mt-24" aria-labelledby={id + "-heading"}>
      <div className="vp-wrap">
        <h2 id={id + "-heading"} className="text-3xl font-bold text-primary">{title}</h2>
        <p className="mt-3 max-w-2xl text-slate-700">
          Select a stage to see what the automation controls. This 3D model is a simplified process illustration.
        </p>
        <div className="project-process-scene mt-6 rounded-t-2xl" aria-hidden="true">
          <div className="project-process-line">
            {stages.map(({ name, surface }, index) => (
              <div key={name} className="project-process-block" data-active={index === activeStage} data-surface={surface}>
                <span />
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-b-2xl border border-primary/15 bg-white p-4 sm:p-6">
          <div role="group" aria-label="Process stages" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {stages.map(({ name }, index) => (
              <button key={name} type="button" aria-pressed={activeStage === index}
                onClick={() => setActiveStage(index)}
                className="min-h-11 rounded-lg border border-primary/25 px-2 py-2 text-sm font-semibold text-primary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">
                {name}
              </button>
            ))}
          </div>
          <p className="mt-4 text-slate-700" aria-live="polite">{stages[activeStage].control}</p>
        </div>
      </div>
    </section>
  );
}
