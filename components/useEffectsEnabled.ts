"use client";
import { useEffect, useState } from "react";

export interface EffectsState {
  mounted: boolean;
  effectsOn: boolean;
  reducedMotion: boolean;
  active: boolean;
}

/** Subscribes to the header Effects toggle and OS reduced-motion preference. */
export function useEffectsEnabled(): EffectsState {
  const [mounted, setMounted] = useState(false);
  const [effectsOn, setEffectsOn] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => {
      setEffectsOn(!document.documentElement.classList.contains("effects-off"));
      setReducedMotion(mq.matches);
    };

    sync();
    setMounted(true);

    const onEffectsChange = () => sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    window.addEventListener("effects-change", onEffectsChange);
    mq.addEventListener("change", sync);

    return () => {
      observer.disconnect();
      window.removeEventListener("effects-change", onEffectsChange);
      mq.removeEventListener("change", sync);
    };
  }, []);

  return { mounted, effectsOn, reducedMotion, active: mounted && effectsOn && !reducedMotion };
}
