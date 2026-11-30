"use client";
import { useEffect, useRef, useState } from "react";
import { useEffectsEnabled } from "./useEffectsEnabled";

/** Orange glowing cursor dot + eased trailing ring for fine-pointer desktops. */
export default function CustomCursor() {
  const { active } = useEffectsEnabled();
  const [finePointer, setFinePointer] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setFinePointer(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!active || !finePointer) {
      setVisible(false);
      return;
    }

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let raf = 0;

    const interactiveSelector = "a, button, summary, [role='button'], input, textarea";

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }
      const target = e.target instanceof Element ? e.target.closest(interactiveSelector) : null;
      setHovering(Boolean(target));
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      if (!document.hidden) {
        ringX += (targetX - ringX) * 0.18;
        ringY += (targetY - ringY) * 0.18;
        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${hovering ? 1.55 : 1})`;
        }
      }
      raf = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [active, finePointer, hovering]);

  if (!active || !finePointer) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[90] h-2 w-2 rounded-full bg-acc shadow-[0_0_12px_rgb(var(--acc)/0.85)] transition-opacity duration-200 will-change-transform ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[90] h-8 w-8 rounded-full border border-acc/70 shadow-[0_0_16px_rgb(var(--acc)/0.25)] transition-opacity duration-200 will-change-transform ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
}
