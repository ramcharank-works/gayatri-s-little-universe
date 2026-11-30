import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { chapters, planets, visibleChapters, ui } from "@/content";

const sizes = ["h-14 w-14", "h-11 w-11", "h-16 w-16", "h-12 w-12", "h-14 w-14", "h-10 w-10"];
const tints = ["from-lilac to-glow", "from-glow to-accent", "from-lilac to-secondary", "from-primary to-glow", "from-lilac to-accent", "from-primary to-lilac"];

export function Universe() {
  const [hover, setHover] = useState<string | null>(null);
  const [visited, setVisited] = useState<string[]>([]);
  const [reveal, setReveal] = useState(false);
  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem("her-world-explored-chapters") || "[]");
      if (Array.isArray(saved)) setVisited(saved.filter((item): item is string => typeof item === "string"));
    } catch {
      setVisited([]);
    }
  }, []);
  const explored = chapters.filter((chapter) => visited.includes(chapter.to)).length;
  const complete = explored === chapters.length;
  const current = planets.find((p) => p.id === hover);
  const stage = explored === 0 ? 0 : explored === chapters.length ? 3 : explored >= 4 ? 2 : 1;
  const orbitPoints = planets.map((planet, index) => {
    const radius = index % 2 === 0 ? 36 : 50;
    const angle = (360 / planets.length) * index * (Math.PI / 180);
    return { to: planet.to, x: 50 + radius * Math.sin(angle), y: 50 - radius * Math.cos(angle) };
  });
  const mobilePoints = planets.map((planet, index) => ({
    to: planet.to,
    x: 25 + index * 50,
    y: index % 2 === 0 ? 66 : 25,
  }));
  return (
    <section id="universe" aria-labelledby="universe-title" data-galaxy-stage={stage} className="relative mx-auto max-w-6xl scroll-mt-16 overflow-hidden px-5 py-24">
      <div className={`living-galaxy-atmosphere galaxy-stage-${stage}`} aria-hidden="true" />
      <h2 id="universe-title" className="relative z-10 text-center font-display text-4xl font-light md:text-5xl">{ui.universe}</h2>
      <div className="relative z-10 mx-auto mt-6 max-w-xl rounded-2xl border border-lilac/20 bg-card/50 p-4 text-center backdrop-blur-sm">
        <div className="flex items-center justify-center gap-2 text-xs tracking-[0.25em] text-lilac uppercase">
          <span aria-hidden>✧</span> Universe passport <span aria-hidden>✧</span>
        </div>
        <div className="mt-3 flex items-baseline justify-center gap-2">
          <span className="font-display text-3xl text-glow tabular-nums">{explored}</span>
          <span className="text-sm text-muted-foreground">of {chapters.length} chapters explored</span>
        </div>
        <div className="mx-auto mt-3 h-1.5 max-w-sm overflow-hidden rounded-full bg-secondary">
          <div className="h-full rounded-full bg-gradient-to-r from-glow to-lilac transition-[width] duration-700 ease-out" style={{ width: `${(explored / chapters.length) * 100}%` }} />
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-2" aria-label="Chapter exploration stamps">
          {chapters.map((chapter, index) => (
            <span key={chapter.to} title={`${chapter.label}: ${visited.includes(chapter.to) ? "explored" : "not explored yet"}`} aria-label={`${chapter.label}: ${visited.includes(chapter.to) ? "explored" : "not explored"}`} className={`flex h-8 w-8 items-center justify-center rounded-full border text-xs transition-all duration-500 ${visited.includes(chapter.to) ? "border-lilac/60 bg-lilac/15 text-lilac shadow-[0_0_14px_hsl(var(--glow)/.25)]" : "border-border/70 text-muted-foreground/40"}`}>
              {visited.includes(chapter.to) ? "✦" : String(index + 1).padStart(2, "0")}
            </span>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">{complete ? "Every corner explored. A little surprise is waiting." : "Every chapter you visit adds a star to your passport."}</p>
        {complete && <div className="mt-3">
          <button type="button" onClick={() => setReveal((value) => !value)} aria-expanded={reveal} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-lilac/50 px-5 py-2 text-xs tracking-[0.2em] text-lilac uppercase transition-all hover:bg-accent">
            <span aria-hidden>✧</span> {reveal ? "Close your surprise" : "Reveal the hidden star"} <span aria-hidden>✧</span>
          </button>
          {reveal && <p className="mx-auto mt-4 max-w-md font-display text-xl leading-relaxed text-glow">You found every little corner of this universe. The best part is that every visit can reveal something new. ✨</p>}
        </div>}
      </div>
      

      {/* Desktop orbit */}
      <div onMouseEnter={() => setHover("orbit")} onMouseLeave={() => setHover(null)} className={`living-galaxy relative z-10 mx-auto mt-10 hidden aspect-square w-full max-w-[640px] md:block galaxy-stage-${stage} ${hover ? "orbit-paused" : ""}`}>
        <div className="living-nebula" aria-hidden="true" />
        {[0.42, 0.72, 1].map((s) => (
          <div key={s} aria-hidden className="absolute top-1/2 left-1/2 rounded-full border border-border" style={{ width: `${s * 100}%`, height: `${s * 100}%`, transform: "translate(-50%,-50%)" }} />
        ))}
        <svg className="constellation-network absolute inset-0 z-0 h-full w-full overflow-visible" viewBox="0 0 100 100" aria-hidden="true">
          {orbitPoints.map((point, index) => {
            const next = orbitPoints[(index + 1) % orbitPoints.length];
            if (!next) return null;
            const connected = visited.includes(point.to) && visited.includes(next.to);
            return <line key={`edge-${point.to}`} x1={point.x} y1={point.y} x2={next.x} y2={next.y} className={connected ? "constellation-line is-connected" : "constellation-line"} style={{ animationDelay: `${index * 160}ms` }} />;
          })}
          {orbitPoints.map((point) => visited.includes(point.to) ? (
            <line key={`spoke-${point.to}`} x1="50" y1="50" x2={point.x} y2={point.y} className="constellation-spoke" />
          ) : null)}
        </svg>
        <div className="absolute top-1/2 left-1/2 z-10 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-foreground via-lilac to-glow core-star glow" aria-hidden>
        </div>
        <p aria-live="polite" className="pointer-events-none absolute top-1/2 left-1/2 z-10 mt-20 w-48 -translate-x-1/2 text-center font-display text-lg text-lilac">
          {current ? current.hint : ""}
        </p>
        <ul>
          {planets.map((p, i) => {
            const radius = i % 2 === 0 ? 36 : 50;
            const dur = i % 2 === 0 ? 70 : 100;
            const angle = (360 / planets.length) * i;
            return (
              <li key={p.id} className="orbit-ring pointer-events-none absolute inset-0 z-10" style={{ ["--dur" as string]: `${dur}s`, rotate: `${angle}deg` }}>
                <div className="absolute left-1/2" style={{ top: `${50 - radius}%`, transform: "translate(-50%,-50%)" }}>
                  <div className="orbit-counter" style={{ ["--dur" as string]: `${dur}s` }}>
                    <div style={{ rotate: `${-angle}deg` }}>
                      <Link onMouseEnter={() => setHover(p.id)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(p.id)} onBlur={() => setHover(null)}
                        aria-label={`${p.label} — ${p.hint}. Open chapter`}
                        to={p.to}
                        className="pointer-events-auto group flex flex-col items-center gap-2 rounded-full">
                        <span className={`planet-star block rounded-full bg-gradient-to-br ${tints[i]} ${sizes[i]} shadow-[var(--shadow-glow)] transition-transform duration-300 group-hover:scale-125 group-focus-visible:scale-125 ${visited.includes(p.to) ? "planet-star-lit" : ""}`} />
                        <span className="whitespace-nowrap rounded-full bg-background/70 px-2 py-0.5 text-xs text-foreground">{p.label}{visited.includes(p.to) ? " ✦" : ""}</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Mobile constellation */}
      <div className="relative z-10 mx-auto mt-8 max-w-sm md:hidden" aria-hidden="true">
        <svg viewBox="0 0 300 92" className="h-auto w-full overflow-visible">
          {mobilePoints.slice(0, -1).map((point, index) => {
            const next = mobilePoints[index + 1];
            if (!next) return null;
            const connected = visited.includes(point.to) && visited.includes(next.to);
            return <line key={`mobile-edge-${point.to}`} x1={point.x} y1={point.y} x2={next.x} y2={next.y} className={connected ? "mobile-constellation-line is-connected" : "mobile-constellation-line"} />;
          })}
          {mobilePoints.map((point) => <circle key={`mobile-node-${point.to}`} cx={point.x} cy={point.y} r={visited.includes(point.to) ? 4 : 2.6} className={visited.includes(point.to) ? "mobile-constellation-node is-lit" : "mobile-constellation-node"} />)}
        </svg>
      </div>
      <ul className="relative z-10 mt-4 grid grid-cols-2 gap-4 md:hidden">
        {planets.map((p, i) => (
          <li key={p.id}>
            <Link to={p.to} aria-label={`${p.label} — ${p.hint}. Open chapter`}
              className="glass flex w-full flex-col items-center gap-3 p-5 text-center transition-colors hover:bg-accent focus-visible:rounded-2xl">
              <span className={`planet-star block h-10 w-10 rounded-full bg-gradient-to-br ${tints[i]} glow ${visited.includes(p.to) ? "planet-star-lit" : ""}`} />
              <span className="font-display text-xl">{p.label}{visited.includes(p.to) ? " ✦" : ""}</span>
              <span className="text-xs text-muted-foreground">{p.hint}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="relative z-10 mt-14 flex flex-wrap justify-center gap-x-8 gap-y-4">
        {visibleChapters().filter((c) => !c.planet).map((c) => <Link key={c.to} to={c.to} className={`chapter-constellation-link flex min-h-11 items-center gap-2 text-sm text-lilac transition-colors hover:text-foreground ${visited.includes(c.to) ? "chapter-star-lit" : ""}`}><span className="chapter-star" aria-hidden>✧</span>{c.label} <span aria-hidden>↗</span></Link>)}
      </div>
    </section>
  );
}
