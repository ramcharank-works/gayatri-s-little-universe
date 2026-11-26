import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChapterPage } from "@/components/world/ChapterPage";
import { Placeholder } from "@/components/world/Chapter";
import { notes } from "@/content/world";

export const Route = createFileRoute("/notes")({
  head: () => ({ meta: [{ title: "Quotes & Notes — Gayatri's Little Universe" }, { name: "description", content: "Little reminders and notes worth saving." }] }),
  component: NotesPage,
});

function NotesPage() {
  const [active, setActive] = useState(0);
  const item = notes.items[active];
  return (
    <ChapterPage number="07" title={notes.title} intro={notes.intro} previous={{ to: "/journey", label: "Milestones" }} next={{ to: "/play", label: "Fun Zone" }}>
      <div className="grid gap-4 md:grid-cols-3">
        {notes.items.map((note, i) => <button type="button" key={i} onClick={() => setActive(i)} aria-pressed={active === i} className={`glass p-6 text-left transition-all hover:-translate-y-1 ${active === i ? "border-lilac/70 bg-accent" : ""}`}><span className="text-xs tracking-widest text-lilac uppercase">Note 0{i + 1}</span><h2 className="mt-3 font-display text-2xl"><Placeholder text={note.heading} /></h2></button>)}
      </div>
      {item && <article aria-live="polite" className="glass mt-6 p-8 md:p-10"><p className="text-xs tracking-[0.3em] text-lilac uppercase">A little reminder</p><p className="mt-5 font-display text-2xl leading-relaxed md:text-3xl"><Placeholder text={item.body} /></p></article>}
    </ChapterPage>
  );
}
