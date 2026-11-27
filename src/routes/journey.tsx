import { createFileRoute } from "@tanstack/react-router";
import { ChapterPage } from "@/components/world/ChapterPage";
import { Placeholder } from "@/components/world/Chapter";
import { journey, chapterHead } from "@/content";
export const Route = createFileRoute("/journey")({ head: () => chapterHead(journey.title, journey.intro), component: JourneyPage });
function JourneyPage() {
  return <ChapterPage to="/journey" title={journey.title} intro={journey.intro}>
    <ol className="grid gap-8 border-l border-border pl-7 lg:flex lg:overflow-x-auto lg:border-l-0 lg:border-t lg:pl-0 lg:pt-8 lg:pb-6">{journey.items.map((item, i) => <li key={i} className="relative lg:w-80 lg:shrink-0">
      <span aria-hidden className="glow absolute top-2 -left-8 size-2 rounded-full bg-lilac lg:-top-9 lg:left-0" />
      <p className="text-xs tracking-widest text-lilac"><Placeholder text={item.date} /></p>
      <h2 className="mt-4 font-display text-3xl"><Placeholder text={item.title} /></h2><p className="mt-4 text-sm leading-relaxed text-muted-foreground"><Placeholder text={item.text} /></p>
      {item.image && <img src={item.image} alt={item.alt} loading="lazy" className="mt-5 aspect-[4/3] w-full rounded-lg object-cover" />}
    </li>)}</ol>
  </ChapterPage>;
}
