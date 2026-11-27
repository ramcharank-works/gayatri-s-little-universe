import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChapterPage } from "@/components/world/ChapterPage";
import { Placeholder } from "@/components/world/Chapter";
import { favourites, chapterHead } from "@/content";
export const Route = createFileRoute("/favourites")({ head: () => chapterHead(favourites.title, favourites.intro), component: FavouritesPage });
function FavouritesPage() {
  const [category, setCategory] = useState("All");
  const items = favourites.items.filter((f) => category === "All" || f.category === category);
  return <ChapterPage to="/favourites" title={favourites.title} intro={favourites.intro}>
    <div role="group" aria-label="Favourite categories" className="mb-8 flex flex-wrap gap-2">{favourites.categories.map((c) => <Button key={c} variant={c === category ? "default" : "celestial"} className="rounded-full" aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</Button>)}</div>
    <dl aria-live="polite" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{items.map((f) => <div key={f.label} className="glass p-6"><dt className="font-display text-3xl text-lilac">{f.label}</dt><dd className="mt-4"><Placeholder text={f.value} /><p className="mt-4 text-sm text-muted-foreground"><Placeholder text={f.note} /></p>{/^https?:\/\//.test(f.link) && <Button asChild variant="link" className="mt-4 px-0"><a href={f.link} target="_blank" rel="noopener noreferrer" aria-label={`Open ${f.label}`}><ArrowUpRight /></a></Button>}</dd></div>)}</dl>
  </ChapterPage>;
}
