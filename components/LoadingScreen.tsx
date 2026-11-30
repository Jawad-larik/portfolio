"use client";
import { useEffect, useState } from "react";

/** Once-per-session loading overlay with a 1.2s max fail-safe fade-out. */
export default function LoadingScreen() {
  const [phase, setPhase] = useState<"show" | "fade" | "gone">("show");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem("jl_loaded") === "1";
    } catch {}

    if (reduced || alreadySeen) {
      try {
        sessionStorage.setItem("jl_loaded", "1");
      } catch {}
      setPhase("gone");
      return;
    }

    let done = false;
    let fadeTimer = 0;
    let removeTimer = 0;

    const finish = () => {
      if (done) return;
      done = true;
      try {
        sessionStorage.setItem("jl_loaded", "1");
      } catch {}
      setPhase("fade");
      removeTimer = window.setTimeout(() => setPhase("gone"), 320);
    };

    const onLoad = () => {
      fadeTimer = window.setTimeout(finish, 260);
    };

    if (document.readyState === "complete") {
      onLoad();
    } else {
      window.addEventListener("load", onLoad, { once: true });
    }

    // Fail-safe: guarantee removal within 1.2s max.
    const maxTimer = window.setTimeout(finish, 880);

    return () => {
      window.removeEventListener("load", onLoad);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
      window.clearTimeout(maxTimer);
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      id="site-loader"
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg text-fg transition-opacity duration-300 ${
        phase === "fade" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="relative grid h-20 w-20 place-items-center">
        <span className="loader-ring absolute inset-0 rounded-full border-[3px] border-acc/20 border-t-acc" />
        <span className="text-2xl font-bold tracking-tighter text-acc">JL</span>
      </div>
    </div>
  );
}
