import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

type ChapterPageProps = {
  number: string;
  title: string;
  intro: string;
  children: ReactNode;
  previous?: { to: "/" | "/about" | "/personality" | "/favourites" | "/dreams" | "/memories" | "/journey" | "/notes" | "/gallery" | "/play" | "/letter"; label: string };
  next?: { to: "/" | "/about" | "/personality" | "/favourites" | "/dreams" | "/memories" | "/journey" | "/notes" | "/gallery" | "/play" | "/letter"; label: string };
};

export function ChapterPage({ number, title, intro, children, previous, next }: ChapterPageProps) {
  return (
    <main className="relative min-h-screen overflow-hidden px-5 pb-20 pt-24">
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,oklch(0.3_0.09_295_/_35%),transparent_60%)]" />
      <div className="mx-auto max-w-4xl">
        <Link to="/" className="text-sm text-lilac transition-colors hover:text-foreground">← Back to her universe</Link>
        <header className="py-16 md:py-20">
          <p className="text-xs tracking-[0.4em] text-lilac/80 uppercase">Chapter {number}</p>
          <h1 className="mt-4 font-display text-5xl font-light text-glow md:text-7xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">{intro}</p>
        </header>
        <div className="rise">{children}</div>
        <nav aria-label="Chapter navigation" className="mt-20 flex items-center justify-between gap-4 border-t border-border pt-6">
          {previous ? <Link to={previous.to} className="rounded-full border border-border px-5 py-3 text-sm transition-colors hover:bg-accent">← {previous.label}</Link> : <span />}
          {next ? <Link to={next.to} className="rounded-full border border-lilac/40 px-5 py-3 text-sm text-lilac transition-colors hover:bg-accent">{next.label} →</Link> : <Link to="/" className="rounded-full border border-border px-5 py-3 text-sm transition-colors hover:bg-accent">Back to the stars ↑</Link>}
        </nav>
      </div>
    </main>
  );
}
