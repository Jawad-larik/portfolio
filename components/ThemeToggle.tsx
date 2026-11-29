"use client";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const [light, setLight] = useState(false);
  useEffect(() => setLight(document.documentElement.classList.contains("light")), []);
  function toggle() {
    const next = !light;
    document.documentElement.classList.toggle("light", next);
    try { localStorage.setItem("theme", next ? "light" : "dark"); } catch {}
    setLight(next);
  }
  return (
    <button onClick={toggle} aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
      className="grid h-10 w-10 place-items-center rounded-xl border border-line text-fg hover:border-acc">
      {light ? <Moon size={18} /> : <Sun size={18} />}
    </button>
  );
}
