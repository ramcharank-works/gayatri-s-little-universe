import { useState } from "react";
import { funZone } from "@/content/world";
import { Chapter, Placeholder } from "./Chapter";

const spots = [[10, 20], [30, 65], [48, 25], [62, 70], [78, 35], [88, 75], [20, 85]];

export function FunZone({ embedded = true }: { embedded?: boolean }) {
  const [msg, setMsg] = useState<string | null>(null);
  const [found, setFound] = useState<Set<number>>(new Set());
  const [open, setOpen] = useState<number | null>(null);
  const [sparks, setSparks] = useState(0);
  const content = (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs tracking-[0.25em] text-lilac uppercase">Star collection</p>
          <p className="mt-1 font-display text-2xl">A little constellation to discover</p>
        </div>
        <div className="rounded-full border border-lilac/30 bg-lilac/10 px-4 py-2 text-sm text-lilac" aria-live="polite">
          <span className="font-semibold tabular-nums">{found.size}</span>
          <span className="text-muted-foreground"> / {funZone.starMessages.length} found</span>
        </div>
      </div>
      <div className="glass relative h-72 overflow-hidden md:h-80">
        {funZone.starMessages.map((m, i) => {
          const [x, y] = spots[i % spots.length]!;
          return (
            <button key={i} type="button" aria-label={`Mystery star ${i + 1}${found.has(i) ? " (opened)" : ""}`}
              onClick={() => { setMsg(m); setFound((f) => new Set(f).add(i)); }}
              aria-pressed={found.has(i)}
              className={`absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center text-2xl transition-transform hover:scale-125 ${found.has(i) ? "star-found text-lilac" : "text-lilac text-glow"}`}
              style={{ left: `${x}%`, top: `${y}%` }}>
              ✦
            </button>
          );
        })}
        <p aria-live="polite" className="pointer-events-none absolute inset-x-0 bottom-5 px-6 text-center font-display text-2xl">
          {msg ?? <span className="text-muted-foreground">…</span>}
        </p>
      </div>
      <div className="mt-4" aria-label={`${found.size} of ${funZone.starMessages.length} stars discovered`}>
        <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
          <span>Stars discovered</span>
          <span className="tabular-nums">{Math.round((found.size / Math.max(funZone.starMessages.length, 1)) * 100)}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-secondary">
          <div className="h-full rounded-full bg-gradient-to-r from-glow to-lilac transition-[width] duration-500 ease-out" style={{ width: `${(found.size / Math.max(funZone.starMessages.length, 1)) * 100}%` }} />
        </div>
        <p className="mt-2 text-sm text-muted-foreground" aria-live="polite">{found.size === funZone.starMessages.length ? "Every little star has been found ✨" : `Find ${funZone.starMessages.length - found.size} more little star${funZone.starMessages.length - found.size === 1 ? "" : "s"} to complete the constellation.`}</p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {funZone.cards.map((c, i) => (
          <div key={i} className="glass p-5">
            <button type="button" aria-expanded={open === i} aria-controls={`card-${i}`} onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between gap-3 text-left focus-visible:rounded-md">
              <span className="font-display text-xl">{c.q}</span>
              <span aria-hidden className={`text-lilac transition-transform ${open === i ? "rotate-45" : ""}`}>+</span>
            </button>
            {open === i && <p id={`card-${i}`} className="rise mt-3 text-sm"><Placeholder text={c.a} /></p>}
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-center gap-3">
        <button type="button" onClick={() => setSparks((s) => s + 1)} className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground glow transition-transform hover:scale-105 active:scale-95">
          Send a little sparkle ✨
        </button>
        <p aria-live="polite" className="rounded-full border border-lilac/20 px-4 py-2 text-sm text-muted-foreground">
          {sparks === 0 ? "Go on, tap it." : <><span className="font-semibold tabular-nums text-lilac">{sparks}</span> sparkle{sparks > 1 ? "s" : ""} sent into her world.</>}
        </p>
      </div>
    </>
  );
  return embedded ? <Chapter id="fun" index="06" title={funZone.title} intro={funZone.intro}>{content}</Chapter> : content;
}
