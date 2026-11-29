import { Download } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { site } from "@/data/site";

const links = ["Home", "About", "Projects", "Skills", "Experience", "Education", "Certifications", "Contact"];
const href = (l: string) => `#${l.toLowerCase()}`;

export default function Header() {
  return (
    <header className="dark-scope sticky top-0 z-50 border-b border-line bg-bg/90 text-fg backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-5">
        <a href="#home" className="flex items-center gap-3 font-semibold">
          <span className="text-2xl font-bold tracking-tighter text-acc" aria-hidden>JL</span>
          <span className="hidden sm:inline">{site.name}</span>
        </a>
        <nav aria-label="Primary" className="ml-auto hidden gap-6 text-sm text-mut lg:flex">
          {links.map((l) => <a key={l} href={href(l)} className="border-b-2 border-transparent py-1 hover:border-acc hover:text-fg">{l}</a>)}
        </nav>
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <ThemeToggle />
          <a href={site.resume} download className="btn border-acc px-4 py-2 text-acc hover:bg-acc hover:text-white"><Download size={16} />Resume</a>
          <details className="relative lg:hidden">
            <summary className="grid h-10 w-10 cursor-pointer list-none place-items-center rounded-xl border border-line" aria-label="Menu">☰</summary>
            <div className="absolute right-0 mt-2 grid w-48 gap-1 rounded-xl border border-line bg-bg2 p-2 text-sm">
              {links.map((l) => <a key={l} href={href(l)} className="rounded-lg px-3 py-2 hover:bg-card">{l}</a>)}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
