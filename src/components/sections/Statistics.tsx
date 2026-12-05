"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { CalendarDays, ChartNoAxesColumn, UsersRound } from "lucide-react";
import type { Statistic } from "@/data/himasif";

export function Statistics({ items }: { items: Statistic[] }) {
  const region = useRef<HTMLDivElement>(null);
  const inView = useInView(region, { once: true, amount: 0.55 });
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    if (!inView || reducedMotion) return;
    const controls = animate(0, 1, {
      duration: 1.05,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: setProgress,
    });
    return () => controls.stop();
  }, [inView, reducedMotion]);

  return (
    <div className="statistics" ref={region}>
      <dl>
        {items.map(({ label, value, plus }, index) => {
          const Icon = /anggota|pengurus/i.test(label) ? UsersRound
            : /kegiatan|program/i.test(label) ? CalendarDays : ChartNoAxesColumn;
          const prefix = plus ? "+" : "";

          return (
            <div className="stat" key={`${label}-${index}`}>
              <dt>
                <span className="stat-icon"><Icon size={19} aria-hidden="true" /></span>
                <span>{label}</span>
              </dt>
              <dd>
                <span aria-hidden="true">{prefix}{Math.round(value * (reducedMotion ? 1 : progress))}</span>
                <span className="sr-only">{prefix}{value}</span>
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
