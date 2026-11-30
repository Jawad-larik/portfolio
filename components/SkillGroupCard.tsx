"use client";
import { useEffect, useRef, useState } from "react";

interface SkillGroupCardProps {
  group: string;
  items: readonly string[];
}

/** Skill group card whose chips pop in with staggered scale/fade on scroll. */
export default function SkillGroupCard({ group, items }: SkillGroupCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="rounded-2xl border border-line bg-card p-5 transition-transform duration-300 hover:-translate-y-1">
      <h3 className="mb-3 font-semibold">{group}</h3>
      <ul className="flex flex-wrap gap-2">
        {items.map((item, idx) => (
          <li
            key={item}
            style={{ transitionDelay: visible ? `${idx * 45}ms` : "0ms" }}
            className={`skill-chip rounded-lg border border-line px-3 py-1.5 text-sm text-mut transition-[opacity,transform] duration-500 ease-out will-change-[opacity,transform] ${
              visible ? "scale-100 opacity-100" : "scale-75 opacity-0"
            }`}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
