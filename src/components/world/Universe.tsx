import { useState } from "react";
import { planets } from "@/content/world";

const destinations: Record<string, string> = { story: "/about", "little-things": "/personality", dreams: "/dreams", favourites: "/favourites", memories: "/memories", note: "/letter" };
const sizes = ["h-14 w-14", "h-11 w-11", "h-16 w-16", "h-12 w-12", "h-14 w-14", "h-10 w-10"];
const tints = ["from-lilac to-glow", "from-glow to-accent", "from-lilac to-secondary", "from-primary to-glow", "from-lilac to-accent", "from-primary to-lilac"];

export function Universe() {
  const [hover, setHover] = useState<string | null>(null);
  const current = planets.find((p) => p.id === hover);
  return (
    <section id="universe" aria-labelledby="universe-title" className="relative mx-auto max-w-6xl scroll-mt-16 px-5 py-24">
      <h2 id="universe-title" className="text-center font-display text-4xl font-light md:text-5xl">Her Universe</h2>
      <p className="mt-3 text-center text-sm text-muted-foreground">Choose a planet to explore a chapter.</p>

      {/* Desktop orbit */}
      <div className={`relative mx-auto mt-10 hidden aspect-square w-full max-w-[640px] md:block ${hover ? "orbit-paused" : ""}`}>
        {[0.42, 0.72, 1].map((s) => (
          <div key={s} aria-hidden className="absolute top-1/2 left-1/2 rounded-full border border-border" style={{ width: `${s * 100}%`, height: `${s * 100}%`, transform: "translate(-50%,-50%)" }} />
        ))}
        <div className="absolute top-1/2 left-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-foreground via-lilac to-glow core-star glow" aria-hidden>
        </div>
        <p aria-live="polite" className="pointer-events-none absolute top-1/2 left-1/2 mt-20 w-48 -translate-x-1/2 text-center font-display text-lg text-lilac">
          {current ? current.hint : ""}
        </p>
        <ul>
          {planets.map((p, i) => {
            const radius = i % 2 === 0 ? 36 : 50;
            const dur = i % 2 === 0 ? 70 : 100;
            const angle = (360 / planets.length) * i;
            return (
              <li key={p.id} className="orbit-ring absolute inset-0" style={{ ["--dur" as string]: `${dur}s`, rotate: `${angle}deg` }}>
                <div className="absolute left-1/2" style={{ top: `${50 - radius}%`, transform: "translate(-50%,-50%)" }}>
                  <div className="orbit-counter" style={{ ["--dur" as string]: `${dur}s` }}>
                    <div style={{ rotate: `${-angle}deg` }}>
                      <a onMouseEnter={() => setHover(p.id)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(p.id)} onBlur={() => setHover(null)}
                        aria-label={`${p.label} — ${p.hint}. Open chapter`}
                        href={destinations[p.id] ?? "/"}
                        className="group flex flex-col items-center gap-2 rounded-full">
                        <span className={`block rounded-full bg-gradient-to-br ${tints[i]} ${sizes[i]} shadow-[var(--shadow-glow)] transition-transform duration-300 group-hover:scale-125 group-focus-visible:scale-125`} />
                        <span className="whitespace-nowrap rounded-full bg-background/70 px-2 py-0.5 text-xs text-foreground">{p.label}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Mobile constellation */}
      <ul className="mt-10 grid grid-cols-2 gap-4 md:hidden">
        {planets.map((p, i) => (
          <li key={p.id}>
            <a href={destinations[p.id] ?? "/"} aria-label={`${p.label} — ${p.hint}. Open chapter`}
              className="glass flex w-full flex-col items-center gap-3 p-5 text-center transition-colors hover:bg-accent focus-visible:rounded-2xl">
              <span className={`block h-10 w-10 rounded-full bg-gradient-to-br ${tints[i]} glow`} />
              <span className="font-display text-xl">{p.label}</span>
              <span className="text-xs text-muted-foreground">{p.hint}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
