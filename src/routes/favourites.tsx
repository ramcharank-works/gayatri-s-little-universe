import { createFileRoute } from "@tanstack/react-router";
import { ChapterPage } from "@/components/world/ChapterPage";
import { Placeholder } from "@/components/world/Chapter";
import { favourites, expandedPages } from "@/content/world";

export const Route = createFileRoute("/favourites")({
  head: () => ({ meta: [{ title: "Favourites — Gayatri's Little Universe" }, { name: "description", content: "A collection of Gayatri's favourite things." }] }),
  component: FavouritesPage,
});

function FavouritesPage() {
  const copy = expandedPages.favourites;
  return (
    <ChapterPage number="03" title={favourites.title} intro={copy.intro} previous={{ to: "/personality", label: "Personality" }} next={{ to: "/dreams", label: "Dreams & Goals" }}>
      <dl className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {favourites.items.map((item) => <div key={item.label} className="glass min-h-36 p-6"><dt className="font-display text-3xl text-lilac">{item.label}</dt><dd className="mt-3 text-base"><Placeholder text={item.value} /></dd></div>)}
      </dl>
      <p className="mt-8 text-sm text-muted-foreground"><Placeholder text={copy.extraNote} /></p>
    </ChapterPage>
  );
}
