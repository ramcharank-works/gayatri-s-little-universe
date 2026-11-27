import { createFileRoute } from "@tanstack/react-router";
import { Image as ImageIcon } from "lucide-react";
import { ChapterPage } from "@/components/world/ChapterPage";
import { Placeholder } from "@/components/world/Chapter";
import { story, site, ui, chapterHead } from "@/content";
export const Route = createFileRoute("/about")({ head: () => chapterHead(story.title, "An introduction, and a friendship worth appreciating."), component: AboutPage });
function AboutPage() {
  return <ChapterPage to="/about" title={story.title} intro="Every universe has a story. This is the beginning of hers.">
    <div className="grid items-start gap-10 md:grid-cols-[1fr_1.6fr]">
      <figure className="placeholder-frame flex aspect-[4/5] items-center justify-center overflow-hidden rounded-lg">
        {story.photo.image ? <img src={story.photo.image} alt={story.photo.alt} className="h-full w-full object-cover" /> : <div className="flex flex-col items-center gap-4 text-lilac"><ImageIcon className="size-10" strokeWidth={1} /><Placeholder text={ui.photo} /></div>}
      </figure>
      <div><h2 className="font-display text-5xl">{site.name}.</h2><p className="mt-5 font-display text-2xl leading-relaxed"><Placeholder text={story.intro} /></p>
        <dl className="mt-8 divide-y divide-border">{story.facts.map((f) => <div key={f.label} className="flex flex-wrap justify-between gap-3 py-4"><dt className="text-sm text-muted-foreground">{f.label}</dt><dd><Placeholder text={f.value} /></dd></div>)}</dl>
      </div>
    </div>
    <section className="mt-16 border-t border-border pt-10"><h2 className="font-display text-3xl">{ui.storyMore}</h2><p className="mt-5 max-w-2xl leading-relaxed"><Placeholder text={story.more} /></p></section>
    <section className="mt-12"><h2 className="font-display text-3xl">{ui.friendship}</h2><p className="mt-5 max-w-2xl leading-relaxed"><Placeholder text={story.friendship} /></p></section>
  </ChapterPage>;
}
