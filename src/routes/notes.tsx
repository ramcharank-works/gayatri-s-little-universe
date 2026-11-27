import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Shuffle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChapterPage } from "@/components/world/ChapterPage";
import { Placeholder } from "@/components/world/Chapter";
import { notes, ui, chapterHead } from "@/content";
export const Route = createFileRoute("/notes")({ head: () => chapterHead(notes.title, notes.intro), component: NotesPage });
function NotesPage() {
  const [active, setActive] = useState(0);
  const current = notes.items[active];
  return <ChapterPage to="/notes" title={notes.title} intro={notes.intro}>
    <div className="grid gap-4 sm:grid-cols-3">{notes.items.map((n, i) => <Button key={i} variant={active === i ? "default" : "tile"} aria-pressed={i === active} onClick={() => setActive(i)} className="h-auto min-h-28 whitespace-normal p-6 text-left font-display text-2xl font-normal"><Placeholder text={n.heading} /></Button>)}</div>
    {current && <blockquote aria-live="polite" className="my-12 border-l border-lilac/50 py-4 pl-8"><p className="text-xs tracking-widest text-lilac uppercase">{ui.notesLabel}</p><p className="mt-5 font-display text-3xl leading-relaxed md:text-4xl"><Placeholder text={current.body} /></p></blockquote>}
    <Button variant="celestial" disabled={notes.items.length < 2} onClick={() => setActive((a) => (a + 1 + Math.floor(Math.random() * (notes.items.length - 1))) % notes.items.length)}><Shuffle />{ui.random}</Button>
  </ChapterPage>;
}
