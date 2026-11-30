import { createFileRoute, Link } from "@tanstack/react-router";
import { Starfield } from "@/components/world/Starfield";
import { Universe } from "@/components/world/Universe";
import { site, ui, note } from "@/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Her World 2.0 — A little corner for Gayatri" },
      { name: "description", content: "A cinematic, personal appreciation space made for Gayatri." },
      { property: "og:title", content: "Her World 2.0 — Gayatri" },
      { property: "og:description", content: "Every person has a world of their own. Here's a little corner dedicated to yours." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main id="top">
      <section className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 pt-16 text-center">
        <Starfield />
        <div aria-hidden className="absolute top-1/2 left-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow/20 blur-3xl" />
        <p className="rise relative text-xs tracking-[0.5em] text-lilac uppercase">Her World 2.0</p>
        <h1 className="rise relative mt-6 font-display text-7xl font-light text-glow sm:text-8xl md:text-[10rem]" style={{ animationDelay: "0.15s" }}>{site.name}.</h1>
        <p className="rise relative mt-6 max-w-md text-base text-muted-foreground md:text-lg" style={{ animationDelay: "0.35s" }}>{site.tagline}</p>
        <a href="#universe" className="rise relative mt-12 rounded-full border border-lilac/50 px-8 py-4 text-xs tracking-[0.35em] text-foreground uppercase glow transition-colors hover:bg-accent" style={{ animationDelay: "0.55s" }}>
          {site.enterLabel}
        </a>
        <p className="absolute bottom-8 text-[10px] tracking-[0.3em] text-muted-foreground/70 uppercase">A little universe, made with care</p>
      </section>

      <Universe />

      <footer className="relative overflow-hidden border-t border-border/50 px-5 py-20 text-center">
        <Starfield className="opacity-35" />
        <div className="relative mx-auto max-w-xl">
          <p className="text-xs tracking-[0.35em] text-lilac uppercase">One last little corner</p>
          <h2 className="mt-4 font-display text-4xl font-light text-glow md:text-5xl">{note.heading}</h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">{ui.letterIntro}</p>
          <Link to="/letter" className="mt-8 inline-flex min-h-11 items-center justify-center rounded-full border border-lilac/40 px-7 py-3 text-xs tracking-[0.25em] text-foreground uppercase transition-colors hover:bg-accent">
            {ui.readLetter}
          </Link>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-muted-foreground">
            <Link to="/" className="transition-colors hover:text-lilac">Back to the stars ↑</Link>
            <Link to="/personalize" className="transition-colors hover:text-lilac">{ui.personalize}</Link>
          </div>
          <p className="mt-8 text-[10px] tracking-[0.2em] text-muted-foreground/60">HER WORLD 2.0 · MADE WITH CARE</p>
        </div>
      </footer>
    </main>
  );
}
