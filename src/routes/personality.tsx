import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChapterPage } from "@/components/world/ChapterPage";
import { Placeholder } from "@/components/world/Chapter";
import { personality, littleThings, chapterHead } from "@/content";
export const Route = createFileRoute("/personality")({ head: () => chapterHead(personality.title, personality.intro), component: PersonalityPage });
function PersonalityPage() {
  const [open, setOpen] = useState<Set<number>>(new Set());
  return <ChapterPage to="/personality" title={personality.title} intro={personality.intro}>
    <h2 className="font-display text-3xl">{personality.traitsHeading}</h2>
    <ul className="mt-6 grid gap-4 sm:grid-cols-2">{personality.traits.map((trait, i) => <li key={i} className="glass p-6">
      <Button variant="ghost" className="h-auto min-h-16 w-full justify-between whitespace-normal p-0 text-left" aria-expanded={open.has(i)} aria-controls={`trait-${i}`} onClick={() => setOpen((old) => { const n = new Set(old); if (n.has(i)) n.delete(i); else n.add(i); return n; })}>
        <span className="font-display text-2xl font-normal"><Placeholder text={trait.title} /></span>{open.has(i) ? <Minus /> : <Plus />}
      </Button>
      <p id={`trait-${i}`} hidden={!open.has(i)} className="mt-5 border-t border-border pt-5 text-sm"><Placeholder text={trait.example} /></p>
    </li>)}</ul>
    <h2 className="mt-16 font-display text-3xl">{littleThings.title}</h2><p className="mt-3 text-muted-foreground">{littleThings.intro}</p>
    <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{littleThings.items.map((t, i) => <li key={i} className="glass flex gap-3 p-6"><span aria-hidden className="text-lilac">✧</span><Placeholder text={t} /></li>)}</ul>
  </ChapterPage>;
}
