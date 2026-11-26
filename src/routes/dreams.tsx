import { createFileRoute } from "@tanstack/react-router";
import { ChapterPage } from "@/components/world/ChapterPage";
import { Placeholder } from "@/components/world/Chapter";
import { dreams } from "@/content/world";

export const Route = createFileRoute("/dreams")({
  head: () => ({ meta: [{ title: "Dreams & Goals — Gayatri's Little Universe" }, { name: "description", content: "A constellation of dreams and goals." }] }),
  component: DreamsPage,
});

function DreamsPage() {
  return (
    <ChapterPage number="04" title="Dreams & Goals" intro={dreams.intro} previous={{ to: "/favourites", label: "Favourites" }} next={{ to: "/memories", label: "Memories" }}>
      <div className="relative space-y-5 border-l border-lilac/30 pl-7">
        {dreams.items.map((dream, i) => <article key={i} className="glass relative p-6"><span aria-hidden className="absolute -left-[34px] top-7 h-3 w-3 rounded-full bg-lilac shadow-[0_0_18px_var(--glow)]" /><p className="text-xs tracking-widest text-lilac uppercase">Dream 0{i + 1}</p><h2 className="mt-2 font-display text-3xl"><Placeholder text={dream.title} /></h2><p className="mt-3 leading-relaxed text-muted-foreground"><Placeholder text={dream.text} /></p></article>)}
      </div>
      <p className="mt-8 text-sm text-muted-foreground">[Add a few words about how you will cheer her on as she works towards these goals.]</p>
    </ChapterPage>
  );
}
