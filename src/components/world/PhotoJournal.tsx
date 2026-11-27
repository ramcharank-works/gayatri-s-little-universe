import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { memories, ui } from "@/content";
import { Placeholder } from "./Chapter";

export function PhotoJournal() {
  const [selected, setSelected] = useState<number | null>(null);
  const touchStart = useRef<number | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const photos = memories.items;
  const current = selected === null ? undefined : photos[selected];
  const change = (delta: number) => setSelected((i) => i === null || photos.length === 0 ? null : (i + delta + photos.length) % photos.length);
  return <>
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {photos.map((photo, i) => <li key={i}>
        <Button variant="tile" className="group block w-full overflow-hidden p-0" aria-label={`Open photo ${i + 1}`} onClick={(event) => { lastTrigger.current = event.currentTarget; setSelected(i); }}>
          <div className="placeholder-frame flex aspect-[4/3] items-center justify-center overflow-hidden">
            {photo.image ? <img src={photo.image} alt={photo.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /> : <div className="flex flex-col items-center gap-3 text-muted-foreground"><ImageIcon className="size-8" strokeWidth={1} /><span className="text-xs"><Placeholder text={ui.photo} /></span></div>}
          </div>
          <div className="p-5"><span className="block font-display text-2xl"><Placeholder text={photo.title} /></span><span className="mt-2 block text-xs font-normal text-muted-foreground"><Placeholder text={photo.caption} /></span></div>
        </Button>
      </li>)}
    </ul>
    <Dialog open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}>
      <DialogContent className="photo-viewer" onCloseAutoFocus={(e) => { e.preventDefault(); lastTrigger.current?.focus(); }} onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); change(1); } if (e.key === "ArrowLeft") { e.preventDefault(); change(-1); } }} onTouchStart={(e) => { touchStart.current = e.changedTouches[0]?.clientX ?? null; }} onTouchEnd={(e) => { const end = e.changedTouches[0]?.clientX; if (end !== undefined && touchStart.current !== null && Math.abs(end - touchStart.current) > 50) change(end < touchStart.current ? 1 : -1); touchStart.current = null; }}>
        <div className="mx-auto w-full max-w-5xl">
          <DialogTitle className="sr-only">{ui.allPhotos}</DialogTitle>
          <DialogDescription className="sr-only">Photo journal with captions.</DialogDescription>
          {current && <>
            <div className="placeholder-frame flex h-[48svh] items-center justify-center overflow-hidden sm:h-[60svh]">
              {current.image ? <img src={current.image} alt={current.alt} className="h-full w-full object-contain" /> : <span className="font-display text-3xl text-lilac"><Placeholder text={ui.photo} /></span>}
            </div>
            <div className="mt-5 flex items-center justify-between gap-4">
              <Button variant="celestial" size="icon" aria-label="Previous photo" title="Previous photo" onClick={() => change(-1)}><ArrowLeft /></Button>
              <div aria-live="polite" className="min-w-0 flex-1 text-center"><p className="font-display text-2xl"><Placeholder text={current.title} /></p><p className="mt-2 text-sm text-muted-foreground"><Placeholder text={current.caption} /></p><p className="mt-2 text-xs text-lilac">{(selected ?? 0) + 1} / {photos.length}</p></div>
              <Button variant="celestial" size="icon" aria-label="Next photo" title="Next photo" onClick={() => change(1)}><ArrowRight /></Button>
            </div>
          </>}
        </div>
      </DialogContent>
    </Dialog>
  </>;
}
