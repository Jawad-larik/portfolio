"use client";
import { useEffect, useState } from "react";

interface NavLinksProps {
  links: readonly string[];
}

/** Primary header links with active-section tracking via IntersectionObserver. */
export default function NavLinks({ links }: NavLinksProps) {
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const sections = links
      .map((label) => ({ label, el: document.getElementById(label.toLowerCase()) }))
      .filter((item): item is { label: string; el: HTMLElement } => item.el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const match = sections.find((s) => s.el === visible[0].target);
          if (match) setActive(match.label);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] }
    );

    sections.forEach((s) => observer.observe(s.el));
    return () => observer.disconnect();
  }, [links]);

  return (
    <nav aria-label="Primary" className="ml-auto hidden gap-6 text-sm text-mut lg:flex">
      {links.map((label) => {
        const isActive = active === label;
        return (
          <a
            key={label}
            href={`#${label.toLowerCase()}`}
            aria-current={isActive ? "true" : undefined}
            className={`border-b-2 py-1 transition-colors hover:border-acc hover:text-fg ${
              isActive ? "border-acc text-fg" : "border-transparent"
            }`}
          >
            {label}
          </a>
        );
      })}
    </nav>
  );
}
