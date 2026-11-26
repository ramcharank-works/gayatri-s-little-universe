import { createFileRoute } from "@tanstack/react-router";
import { Starfield } from "@/components/world/Starfield";
import { TopNav } from "@/components/world/TopNav";
import { Universe } from "@/components/world/Universe";
import { FunZone } from "@/components/world/FunZone";
import { Chapter, Placeholder } from "@/components/world/Chapter";
import { site, story, littleThings, dreams, favourites, memories, note } from "@/content/world";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Her World 2.0 — A little corner for Gayatri" },
      { name: "description", content: "A cinematic, personal appreciation space made for Gayatri." },
      { property: "og:title", content: "Her World 2.0 — Gayatri" },
      { property: "og:description", content: "Every person has a world of their own. Here's a little corner dedicated to yours." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div id="top">
      <TopNav />
      <main>
        <section className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 text-center">
          <Starfield />
          <div aria-hidden className="absolute top-1/2 left-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow/20 blur-3xl" />
          <p className="rise text-xs tracking-[0.5em] text-lilac uppercase">Her World 2.0</p>
          <h1 className="rise mt-6 font-display text-7xl font-light text-glow sm:text-8xl md:text-[10rem]" style={{ animationDelay: "0.15s" }}>{site.name}.</h1>
          <p className="rise mt-6 max-w-md text-base text-muted-foreground md:text-lg" style={{ animationDelay: "0.35s" }}>{site.tagline}</p>
          <a href="#universe" className="rise relative mt-12 rounded-full border border-lilac/50 px-8 py-4 text-xs tracking-[0.35em] text-foreground uppercase glow transition-colors hover:bg-accent" style={{ animationDelay: "0.55s" }}>
            {site.enterLabel}
          </a>
        </section>

        <Universe />

        <section aria-labelledby="more-chapters" className="mx-auto max-w-5xl px-5 pb-16">
          <p className="text-center text-xs tracking-[0.35em] text-lilac/80 uppercase">More to explore</p>
          <h2 id="more-chapters" className="mt-3 text-center font-display text-3xl md:text-4xl">Little corners of her universe</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <a href="/journey" className="glass p-6 transition-transform hover:-translate-y-1"><span className="text-lilac">✧ 06</span><h3 className="mt-3 font-display text-2xl">Milestones</h3><p className="mt-2 text-sm text-muted-foreground">A timeline of moments worth keeping.</p></a>
            <a href="/notes" className="glass p-6 transition-transform hover:-translate-y-1"><span className="text-lilac">✧ 07</span><h3 className="mt-3 font-display text-2xl">Quotes & Notes</h3><p className="mt-2 text-sm text-muted-foreground">Little reminders and meaningful words.</p></a>
            <a href="/gallery" className="glass p-6 transition-transform hover:-translate-y-1"><span className="text-lilac">✧ 08</span><h3 className="mt-3 font-display text-2xl">Photo Journal</h3><p className="mt-2 text-sm text-muted-foreground">A gallery for photographs and stories.</p></a>
          </div>
        </section>

        <Chapter id="story" index="01" title={story.title}>
          <p className="max-w-2xl font-display text-2xl leading-relaxed md:text-3xl"><Placeholder text={story.intro} /></p>
          <dl className="mt-10 grid gap-4 sm:grid-cols-3">
            {story.facts.map((f) => (
              <div key={f.label} className="glass p-5">
                <dt className="text-xs tracking-widest text-muted-foreground uppercase">{f.label}</dt>
                <dd className="mt-2"><Placeholder text={f.value} /></dd>
              </div>
            ))}
          </dl>
        </Chapter>

        <Chapter id="little-things" index="02" title={littleThings.title} intro={littleThings.intro}>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {littleThings.items.map((t, i) => (
              <li key={i} className="glass flex items-start gap-3 p-5 transition-colors hover:bg-accent">
                <span aria-hidden className="text-lilac">✦</span><Placeholder text={t} />
              </li>
            ))}
          </ul>
        </Chapter>

        <Chapter id="dreams" index="03" title={dreams.title} intro={dreams.intro}>
          <ol className="space-y-4 border-l border-border pl-6">
            {dreams.items.map((d, i) => (
              <li key={i} className="relative">
                <span aria-hidden className="absolute top-2 -left-[29px] h-2.5 w-2.5 rounded-full bg-lilac glow" />
                <h3 className="font-display text-2xl"><Placeholder text={d.title} /></h3>
                <p className="mt-1 text-sm text-muted-foreground"><Placeholder text={d.text} /></p>
              </li>
            ))}
          </ol>
        </Chapter>

        <Chapter id="favourites" index="04" title={favourites.title} intro={favourites.intro}>
          <dl className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {favourites.items.map((f) => (
              <div key={f.label} className="glass p-5 transition-transform hover:-translate-y-1">
                <dt className="font-display text-3xl text-lilac">{f.label}</dt>
                <dd className="mt-2 text-sm"><Placeholder text={f.value} /></dd>
              </div>
            ))}
          </dl>
        </Chapter>

        <Chapter id="memories" index="05" title={memories.title} intro={memories.intro}>
          <ul className="grid gap-5 sm:grid-cols-2">
            {memories.items.map((m, i) => (
              <li key={i}>
                <figure className="glass overflow-hidden">
                  {m.image ? (
                    <img src={m.image} alt={m.title} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  ) : (
                    <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-secondary to-accent text-sm text-muted-foreground">[Add a photo]</div>
                  )}
                  <figcaption className="p-5">
                    <p className="font-display text-xl"><Placeholder text={m.title} /></p>
                    <p className="mt-1 text-sm text-muted-foreground"><Placeholder text={m.caption} /></p>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Chapter>

        <FunZone />

        <section id="note" aria-labelledby="note-title" className="relative scroll-mt-20 overflow-hidden px-5 py-32 text-center">
          <Starfield className="opacity-60" />
          <p className="text-xs tracking-[0.35em] text-lilac/80 uppercase">{note.title}</p>
          <h2 id="note-title" className="mt-6 font-display text-6xl font-light text-glow md:text-8xl">{note.heading}</h2>
          <p className="mx-auto mt-8 max-w-xl text-lg"><Placeholder text={note.body} /></p>
          <p className="mt-6 font-display text-2xl text-lilac"><Placeholder text={note.signature} /></p>
          <a href="#top" className="relative mt-14 inline-block rounded-full border border-border px-6 py-3 text-xs tracking-[0.3em] uppercase transition-colors hover:bg-accent">↑ Back to the stars</a>
        </section>
      </main>
    </div>
  );
}
