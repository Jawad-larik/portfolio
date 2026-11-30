"use client";
import { useEffect, useState } from "react";
import { useEffectsEnabled } from "./useEffectsEnabled";

interface RotatingWordsProps {
  words: readonly string[];
}

/** Rotates through eyebrow phrases while keeping full text in the DOM from SSR. */
export default function RotatingWords({ words }: RotatingWordsProps) {
  const [index, setIndex] = useState(0);
  const { active } = useEffectsEnabled();

  useEffect(() => {
    if (!active || words.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, [active, words.length]);

  if (!active || words.length <= 1) {
    return <span>{words.join("  |  ")}</span>;
  }

  return (
    <span className="inline-flex items-center">
      <span className="sr-only">{words.join(" | ")}</span>
      <span aria-hidden="true" className="relative inline-grid overflow-hidden align-bottom">
        {words.map((word, i) => (
          <span
            key={word}
            className={`col-start-1 row-start-1 transition-all duration-500 ${
              i === index ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
            }`}
          >
            {word}
          </span>
        ))}
      </span>
    </span>
  );
}
