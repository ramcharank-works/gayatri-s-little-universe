import { createFileRoute } from "@tanstack/react-router";
import { ChapterPage } from "@/components/world/ChapterPage";
import { Placeholder } from "@/components/world/Chapter";
import { memories, expandedPages } from "@/content/world";

export const Route = createFileRoute("/memories")({
  head: () => ({ meta: [{ title: "Memories — Gayatri's Little Universe" }, { name: "description", content: "Moments worth keeping close." }] }),
  component: MemoriesPage,
});

function MemoriesPage() {
  const copy = expandedPages.memories;
  return (
    <ChapterPage number="05" title={memories.title} intro={copy.intro} previous={{ to: "/dreams", label: "Dreams & Goals" }} next={{ to: "/play", label: "Fun Zone" }}>
      <div className="grid gap-5 sm:grid-cols-2">
        {memories.items.map((memory, i) => <figure key={i} className="glass overflow-hidden">
          {memory.image ? <img src={memory.image} alt={memory.title} loading="lazy" className="aspect-[4/3] w-full object-cover" /> : <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-secondary to-accent text-sm text-muted-foreground">{copy.emptyPhotoLabel}</div>}
          <figcaption className="p-5"><h2 className="font-display text-2xl"><Placeholder text={memory.title} /></h2><p className="mt-2 text-sm text-muted-foreground"><Placeholder text={memory.caption} /></p></figcaption>
        </figure>)}
      </div>
    </ChapterPage>
  );
}
