"use client";

import { useEffect, useState } from "react";

export function Motto({ text }: { text: string }) {
  const [visible, setVisible] = useState(text);

  useEffect(() => {
    const characters = Array.from(text);
    if (!characters.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let length = 0;
    let timer: ReturnType<typeof setTimeout>;
    function tick() {
      setVisible(characters.slice(0, length).join(""));
      if (length < characters.length) {
        length += 1;
        timer = setTimeout(tick, 43);
      }
    }

    timer = setTimeout(tick, 0);
    return () => clearTimeout(timer);
  }, [text]);

  return (
    <div className="hero-motto">
      <p className="motto-line">
        <span className="sr-only">{text}</span>
        <span className="motto-measure" aria-hidden="true">{text}</span>
        <span className="motto-letters" aria-hidden="true">{visible}</span>
      </p>
    </div>
  );
}
