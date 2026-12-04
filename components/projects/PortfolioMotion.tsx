"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion, useScroll } from "framer-motion";
import * as m from "framer-motion/m";
import type { CSSProperties } from "react";


function Count({ value, delay }: { value: number; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element || !inView || reduced) return;

    const animation = animate(0, value, {
      delay,
      duration: 0.85,
      ease: "easeOut",
      onUpdate: (current) => { element.textContent = String(Math.round(current)); },
    });

    return () => {
      animation.stop();
      element.textContent = String(value);
    };
  }, [value, delay, inView, reduced]);

  return <span ref={ref} aria-hidden="true" className="vp-statValue">{value}</span>;
}

export function PortfolioStats({ statistics, published }: { statistics: readonly string[]; published: boolean }) {
  return (
    <section aria-labelledby="portfolio-summary" className="vp-stats">
      <div className="vp-wrap">
        <header className="vp-sectionHeader"><h2 id="portfolio-summary">Portfolio at a glance</h2></header>
        <ul className="vp-statGrid">
          {statistics.map((statistic, index) => {
            const split = statistic.indexOf(" ");
            return (
              <li key={statistic} style={{ "--step": index } as CSSProperties}>
                <span className="sr-only">{statistic}</span>
                <Count value={Number(statistic.slice(0, split))} delay={index * 0.12} />
                <span aria-hidden="true">{statistic.slice(split + 1)}</span>
              </li>
            );
          })}
        </ul>
        {!published && <p className="vp-draft">Draft for review. Installation counts and delivery attribution are pending confirmation.</p>}
      </div>
    </section>
  );
}

export function ScopeTimeline({ scope }: { scope: readonly string[] }) {
  const timeline = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: timeline, offset: ["start 82%", "end 70%"] });

  return (
    <div ref={timeline} className="vp-timeline">
      <ol>
        {scope.map((item, index) => (
          <li key={item} className="vp-reveal" style={{ "--step": index } as CSSProperties}>
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{item}
          </li>
        ))}
      </ol>
      <div aria-hidden="true" className="vp-timelineTrack">
        <m.span data-timeline-progress style={{ scaleY: reduced ? 1 : scrollYProgress }} />
      </div>
    </div>
  );
}
