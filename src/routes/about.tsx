import { createFileRoute } from "@tanstack/react-router";
import { ChapterPage } from "@/components/world/ChapterPage";
import { Placeholder } from "@/components/world/Chapter";
import { story } from "@/content/world";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "Her Story — Gayatri's Little Universe" }, { name: "description", content: "A little introduction to Gayatri." }] }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <ChapterPage number="01" title={story.title} intro="Every universe has a story. This is the beginning of hers." next={{ to: "/personality", label: "Personality & Little Things" }}>
      <p className="max-w-3xl font-display text-2xl leading-relaxed md:text-3xl"><Placeholder text={story.intro} /></p>
      <dl className="mt-12 grid gap-4 sm:grid-cols-3">
        {story.facts.map((fact) => <div key={fact.label} className="glass p-6"><dt className="text-xs tracking-widest text-muted-foreground uppercase">{fact.label}</dt><dd className="mt-3 text-lg"><Placeholder text={fact.value} /></dd></div>)}
      </dl>
      <section className="glass mt-8 p-7 md:p-9">
        <p className="text-xs tracking-[0.3em] text-lilac uppercase">A little more about her</p>
        <h2 className="mt-3 font-display text-3xl">How her story unfolds</h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">[Add how you became friends, a few moments that brought you closer, and what makes her story special.]</p>
      </section>
    </ChapterPage>
  );
}
