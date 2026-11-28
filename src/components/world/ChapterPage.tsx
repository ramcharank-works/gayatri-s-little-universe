import { useEffect, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { chapters, visibleChapters, chapterNeighbours, ui, type ChapterPath } from "@/content";

export function ChapterPage({ to, title, intro, children }: { to: ChapterPath; title: string; intro: string; children: ReactNode }) {
  const current = chapters.find((c) => c.to === to);
  const visible = visibleChapters();
  const number = visible.findIndex((c) => c.to === to) + 1;
  const { previous, next } = chapterNeighbours(to);
  useEffect(() => {
    try {
      const key = "her-world-explored-chapters";
      const saved: unknown = JSON.parse(localStorage.getItem(key) || "[]");
      const visited = Array.isArray(saved) ? saved.filter((item): item is string => typeof item === "string") : [];
      if (!visited.includes(to)) localStorage.setItem(key, JSON.stringify([...visited, to]));
    } catch {
      // Exploration progress is optional; the chapters remain fully usable without storage.
    }
  }, [to]);
  return <main id="top" className="chapter-page min-h-screen px-5 pt-28 pb-20">
    <div className="mx-auto max-w-5xl">
      <Button asChild variant="link" className="px-0"><Link to="/"><ArrowLeft />{ui.back}</Link></Button>
      {current?.visible ? <>
        <header className="py-14 md:py-20">
          <p className="text-xs tracking-[0.35em] text-lilac uppercase">{ui.chapter} {String(number).padStart(2, "0")} <span className="mx-3 text-muted-foreground">/</span> {String(visible.length).padStart(2, "0")}</p>
          <h1 className="mt-4 font-display text-5xl font-light text-glow sm:text-6xl md:text-7xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-muted-foreground md:text-lg">{intro}</p>
        </header>
        <div className="rise">{children}</div>
        <nav aria-label="Chapter navigation" className="mt-20 grid grid-cols-2 gap-6 border-t border-border pt-6">
          <div>{previous && <Link to={previous.to} className="group block"><span className="flex items-center gap-2 text-xs text-muted-foreground"><ArrowLeft className="size-4" />{ui.previous}</span><span className="mt-2 block font-display text-2xl text-lilac group-hover:text-foreground">{previous.label}</span></Link>}</div>
          <div className="text-right">{next ? <Link to={next.to} className="group block"><span className="flex items-center justify-end gap-2 text-xs text-muted-foreground">{ui.next}<ArrowRight className="size-4" /></span><span className="mt-2 block font-display text-2xl text-lilac group-hover:text-foreground">{next.label}</span></Link> : <Button asChild variant="celestial" className="h-auto min-h-11 whitespace-normal"><Link to="/">{ui.replay}</Link></Button>}</div>
        </nav>
      </> : <h1 className="py-20 font-display text-4xl">{ui.hidden}</h1>}
    </div>
  </main>;
}
