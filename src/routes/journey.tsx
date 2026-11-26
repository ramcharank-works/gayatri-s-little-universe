import { createFileRoute } from "@tanstack/react-router";
import { ChapterPage } from "@/components/world/ChapterPage";
import { Placeholder } from "@/components/world/Chapter";
import { journey } from "@/content/world";

export const Route = createFileRoute("/journey")({
  head: () => ({ meta: [{ title: "Milestones & Memories — Gayatri's Little Universe" }, { name: "description", content: "A timeline of moments worth keeping." }] }),
  component: JourneyPage,
});

function JourneyPage() {
  return (
    <ChapterPage number="06" title={journey.title} intro={journey.intro} previous={{ to: "/memories", label: "Memories" }} next={{ to: "/notes", label: "Quotes & Notes" }}>
      <ol className="relative space-y-8 border-l border-lilac/30 pl-8">
        {journey.items.map((item, i) => <li key={i} className="relative"><span aria-hidden className="absolute -left-[38px] top-2 h-4 w-4 rounded-full border-2 border-lilac bg-background shadow-[0_0_18px_var(--glow)]" /><article className="glass p-6 md:p-8"><p className="text-xs tracking-[0.25em] text-lilac uppercase"><Placeholder text={item.date} /></p><h2 className="mt-3 font-display text-3xl"><Placeholder text={item.title} /></h2><p className="mt-3 leading-relaxed text-muted-foreground"><Placeholder text={item.text} /></p></article></li>)}
      </ol>
    </ChapterPage>
  );
}
