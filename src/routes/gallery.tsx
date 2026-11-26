import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChapterPage } from "@/components/world/ChapterPage";
import { Placeholder } from "@/components/world/Chapter";
import { memories } from "@/content/world";

export const Route = createFileRoute("/gallery")({
  head: () => ({ meta: [{ title: "Photo Journal — Gayatri's Little Universe" }, { name: "description", content: "A gallery of moments worth keeping." }] }),
  component: GalleryPage,
});

function GalleryPage() {
  const [selected, setSelected] = useState<number | null>(null);
  const photos = memories.items;
  const current = selected === null ? null : photos[selected];
  const close = () => setSelected(null);
  return (
    <ChapterPage number="08" title="Photo Journal" intro="A little gallery for photographs and the stories behind them." previous={{ to: "/notes", label: "Quotes & Notes" }} next={{ to: "/play", label: "Fun Zone" }}>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {photos.map((photo, i) => <button type="button" key={i} onClick={() => setSelected(i)} className="glass group overflow-hidden text-left"><div className="aspect-square overflow-hidden bg-gradient-to-br from-secondary to-accent">{photo.image ? <img src={photo.image} alt={photo.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /> : <div className="flex h-full items-center justify-center text-xs text-muted-foreground">Photo {i + 1}</div>}</div><div className="p-4"><p className="font-display text-lg"><Placeholder text={photo.title} /></p><p className="mt-1 line-clamp-2 text-xs text-muted-foreground"><Placeholder text={photo.caption} /></p></div></button>)}
      </div>
      {current && <div role="dialog" aria-modal="true" aria-label="Photo details" className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 p-5" onClick={close} onKeyDown={(event) => { if (event.key === "Escape") close(); }}><div className="glass relative w-full max-w-2xl p-5 md:p-8" onClick={(event) => event.stopPropagation()}><button type="button" onClick={close} aria-label="Close photo" className="absolute right-4 top-4 rounded-full border border-border px-3 py-1 text-sm">Close ×</button>{current.image ? <img src={current.image} alt={current.title} className="mt-8 max-h-[60vh] w-full rounded-xl object-contain" /> : <div className="mt-8 flex aspect-video items-center justify-center rounded-xl bg-gradient-to-br from-secondary to-accent text-muted-foreground">Add a photo in the content file</div>}<h2 className="mt-5 font-display text-2xl"><Placeholder text={current.title} /></h2><p className="mt-2 text-sm text-muted-foreground"><Placeholder text={current.caption} /></p><div className="mt-5 flex justify-between"><button type="button" onClick={() => setSelected((selected! + photos.length - 1) % photos.length)} className="rounded-full border border-border px-4 py-2 text-sm">← Previous</button><button type="button" onClick={() => setSelected((selected! + 1) % photos.length)} className="rounded-full border border-border px-4 py-2 text-sm">Next →</button></div></div></div>}
    </ChapterPage>
  );
}
