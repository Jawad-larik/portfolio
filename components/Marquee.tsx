interface MarqueeStripProps {
  items: readonly string[];
  label: string;
  reverse?: boolean;
}

function MarqueeStrip({ items, label, reverse = false }: MarqueeStripProps) {
  return (
    <div className="marquee-viewport overflow-hidden" aria-label={label}>
      <div className={`marquee-track flex w-max ${reverse ? "marquee-reverse" : ""}`}>
        <ul className="marquee-group flex shrink-0 items-center gap-3 pr-3">
          {items.map((item) => (
            <li
              key={item}
              className="whitespace-nowrap rounded-full border border-line bg-card/80 px-4 py-1.5 text-xs font-medium text-mut"
            >
              {item}
            </li>
          ))}
        </ul>
        <ul className="marquee-duplicate flex shrink-0 items-center gap-3 pr-3" aria-hidden="true">
          {items.map((item) => (
            <li
              key={`dup-${item}`}
              className="whitespace-nowrap rounded-full border border-line bg-card/80 px-4 py-1.5 text-xs font-medium text-mut"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

interface MarqueeProps {
  tech: readonly string[];
  orgs: readonly string[];
}

/** Dual infinite marquee strips for tech stack and organization names. */
export default function Marquee({ tech, orgs }: MarqueeProps) {
  return (
    <section aria-label="Technologies and organizations" className="relative z-10 border-t border-line bg-bg2/60 py-8">
      <div className="mx-auto grid max-w-6xl gap-4 px-5">
        <MarqueeStrip items={tech} label="Tech stack" />
        <MarqueeStrip items={orgs} label="Organizations" reverse />
      </div>
    </section>
  );
}
