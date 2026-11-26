import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/personalize")({
  head: () => ({
    meta: [
      { title: "Personalize Her World — Guide" },
      { name: "description", content: "A simple guide to editing text, photos and sections in Her World 2.0." },
      { property: "og:title", content: "Personalize Her World" },
      { property: "og:description", content: "Learn where to edit words, add photos and change sections." },
    ],
  }),
  component: Guide,
});

const steps = [
  { t: "All the words live in one file", d: "Open src/content/world.ts. Every title, list and note on the site is there. Replace anything in [square brackets] with your own words — placeholders show in soft italic lilac until you change them." },
  { t: "Add your photos", d: "Put images into the public/images folder (e.g. public/images/beach.jpg). Then in the memories list, add image: \"/images/beach.jpg\" to a memory." },
  { t: "Add or remove items", d: "Lists like Little Things, Favourites and Fun Zone messages are simple arrays. Copy a line to add one; delete a line to remove one." },
  { t: "Rename planets", d: "The planets list at the bottom of world.ts controls the six planets — change label and hint to rename them." },
  { t: "Sign the note", d: "The closing \"Keep being you.\" note is in src/content/world.ts inside the note section. Change note.body to rewrite the message, note.heading for the big title, and note.signature to add your name." },
  { t: "Change colours & fonts", d: "Colours and glow live in src/styles.css under :root (e.g. --lilac, --glow, --background). Fonts are loaded in src/routes/__root.tsx." },
];

function Guide() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-20">
      <Link to="/" className="text-sm text-lilac hover:underline">← Back to her world</Link>
      <h1 className="mt-6 font-display text-5xl font-light text-glow md:text-6xl">Personalize this world</h1>
      <p className="mt-4 text-muted-foreground">Everything here is meant to be yours to change. No coding experience needed.</p>
      <ol className="mt-12 space-y-4">
        {steps.map((s, i) => (
          <li key={s.t} className="glass flex gap-4 p-6">
            <span className="font-display text-3xl text-lilac">{i + 1}</span>
            <div><h2 className="font-display text-2xl">{s.t}</h2><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p></div>
          </li>
        ))}
      </ol>
    </main>
  );
}
