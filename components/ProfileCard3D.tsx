"use client";
import { useEffect, useRef, useState } from "react";
import { useEffectsEnabled } from "./useEffectsEnabled";

interface ProfileCard3DProps {
  name: string;
  status: string;
  facts: readonly (readonly string[])[];
}

/** Glassy 3D rotating profile card with desktop pointer tilt and About facts. */
export default function ProfileCard3D({ name, status, facts }: ProfileCard3DProps) {
  const { active } = useEffectsEnabled();
  const [finePointer, setFinePointer] = useState(false);
  const tiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setFinePointer(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!active || !finePointer || !tiltRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const rotY = (px * 14).toFixed(2);
    const rotX = (-py * 14).toFixed(2);
    tiltRef.current.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  }

  function onMouseLeave() {
    if (tiltRef.current) {
      tiltRef.current.style.transform = "rotateX(0deg) rotateY(0deg)";
    }
  }

  return (
    <div
      className="[perspective:950px]"
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      <div
        ref={tiltRef}
        className="transition-transform duration-300 ease-out [transform-style:preserve-3d]"
      >
        <div
          className={`rounded-2xl border border-line bg-card/80 p-6 shadow-xl backdrop-blur-md [transform-style:preserve-3d] ${
            active ? "profile-card-3d" : ""
          }`}
        >
          <div className="flex items-start gap-4 border-b border-line pb-5">
            <div
              className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-acc/50 bg-acc/15 text-lg font-extrabold tracking-tight text-acc ${
                active ? "avatar-glow-pulse" : ""
              }`}
              aria-hidden="true"
            >
              JL
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-base font-bold text-fg">{name}</p>
              <p className="text-sm font-medium text-acc">BSIT Student &amp; Python/AI Developer</p>
              <p className="text-xs text-mut">University of Sindh, Jamshoro</p>
              <span className="mt-2.5 inline-flex items-center gap-2 rounded-full border border-acc/35 bg-acc/10 px-3 py-1 text-xs font-medium text-fg">
                <span className="h-2 w-2 rounded-full bg-acc" aria-hidden="true" />
                {status}
              </span>
            </div>
          </div>

          <dl className="pt-2">
            {facts.map(([k, v]) => (
              <div key={k} className="border-b border-line py-3 last:border-0 last:pb-0">
                <dt className="text-sm font-semibold text-acc">{k}</dt>
                <dd className="text-sm text-mut">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
