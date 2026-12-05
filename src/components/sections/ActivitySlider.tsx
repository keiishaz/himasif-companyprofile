"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function ActivitySlider({ children, count }: { children: ReactNode; count: number }) {
  const track = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState({ first: 0, last: 0 });
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const slider = track.current;
    if (!slider) return;
    const update = () => {
      const { left, right } = slider.getBoundingClientRect();
      const indices = Array.from(slider.children).flatMap((item, index) => {
        const bounds = item.getBoundingClientRect();
        const middle = bounds.left + bounds.width / 2;
        return middle >= left && middle <= right ? [index] : [];
      });
      if (indices.length) setVisible({ first: indices[0], last: indices[indices.length - 1] });
      setAtEnd(slider.scrollWidth - slider.clientWidth - slider.scrollLeft < 2);
    };
    const observer = new ResizeObserver(update);
    observer.observe(slider);
    slider.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      slider.removeEventListener("scroll", update);
    };
  }, []);

  function goTo(index: number) {
    const slider = track.current;
    const item = slider?.children[Math.max(0, Math.min(index, count - 1))];
    if (!slider || !item) return;
    const left = item.getBoundingClientRect().left - slider.getBoundingClientRect().left + slider.scrollLeft;
    slider.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  const position = visible.first === visible.last ? visible.first + 1 : `${visible.first + 1}–${visible.last + 1}`;

  return (
    <div className="activities-carousel" role="group" aria-roledescription="karusel" aria-label="Kegiatan HIMASIF">
      <div
        className="activity-track"
        id="activity-track"
        ref={track}
        role="group"
        tabIndex={0}
        aria-label="Daftar kegiatan. Gunakan panah kiri dan kanan untuk menggeser."
        onKeyDown={(event) => {
          const targets: Record<string, number> = { ArrowLeft: visible.first - 1, ArrowRight: visible.first + 1, Home: 0, End: count - 1 };
          const target = targets[event.key];
          if (typeof target !== "number") return;
          event.preventDefault();
          goTo(target);
        }}
      >
        {children}
      </div>
      {count > 1 && <div className="activity-toolbar">
        <progress value={visible.last + 1} max={count} aria-label="Progres daftar kegiatan" />
        <p aria-live="polite" aria-atomic="true">{position} dari {count}</p>
        <div className="activity-controls">
          <button type="button" className="icon-button" aria-label="Kegiatan sebelumnya" aria-controls="activity-track" disabled={visible.first === 0} onClick={() => goTo(visible.first - 1)}>
            <ChevronLeft aria-hidden="true" />
          </button>
          <button type="button" className="icon-button" aria-label="Kegiatan berikutnya" aria-controls="activity-track" disabled={atEnd} onClick={() => goTo(visible.first + 1)}>
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>}
    </div>
  );
}
