"use client";
import { useEffect, useRef } from "react";
import { useEffectsEnabled } from "./useEffectsEnabled";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  accent: boolean;
}

/** Fixed, theme-aware particle network background that pauses when hidden or disabled. */
export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { active } = useEffectsEnabled();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (!active) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];
    let raf = 0;
    const pointer = { x: -9999, y: -9999, active: false };
    let accRgb = "242, 92, 5";
    let mutRgb = "167, 180, 200";

    const readThemeColors = () => {
      const styles = getComputedStyle(document.documentElement);
      const parseTriplet = (val: string, fallback: string) => {
        const parts = val.trim().split(/\s+/);
        return parts.length >= 3 ? parts.slice(0, 3).join(", ") : fallback;
      };
      accRgb = parseTriplet(styles.getPropertyValue("--acc"), accRgb);
      mutRgb = parseTriplet(styles.getPropertyValue("--mut"), mutRgb);
    };

    const seed = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width >= 768 ? 45 : 18;
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.36,
        vy: (Math.random() - 0.5) * 0.36,
        r: Math.random() * 1.4 + 1.1,
        accent: i % 4 === 0,
      }));
    };

    const draw = () => {
      if (document.hidden) {
        raf = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const linkDist = width >= 768 ? 130 : 105;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 0 && dist < 120) {
            const push = (1 - dist / 120) * 0.14;
            p.x += (dx / dist) * push;
            p.y += (dy / dist) * push;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.accent ? `rgba(${accRgb}, 0.28)` : `rgba(${mutRgb}, 0.22)`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.12;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle =
              p.accent || q.accent ? `rgba(${accRgb}, ${alpha})` : `rgba(${mutRgb}, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      raf = window.requestAnimationFrame(draw);
    };

    const startLoop = () => {
      if (!raf && !document.hidden) {
        raf = window.requestAnimationFrame(draw);
      }
    };

    const onVisibility = () => {
      if (document.hidden && raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      } else if (!document.hidden) {
        startLoop();
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onMouseLeave = () => {
      pointer.active = false;
    };

    const themeObserver = new MutationObserver(readThemeColors);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    readThemeColors();
    seed();
    startLoop();

    window.addEventListener("resize", seed, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      themeObserver.disconnect();
      window.removeEventListener("resize", seed);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
