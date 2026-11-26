import { createFileRoute } from "@tanstack/react-router";
import { ChapterPage } from "@/components/world/ChapterPage";
import { Placeholder } from "@/components/world/Chapter";
import { littleThings, expandedPages } from "@/content/world";

export const Route = createFileRoute("/personality")({
  head: () => ({ meta: [{ title: "Personality & Little Things — Gayatri's Little Universe" }, { name: "description", content: "The little details and qualities that make Gayatri herself." }] }),
  component: PersonalityPage,
});

function PersonalityPage() {
  const copy = expandedPages.personality;
  return (
    <ChapterPage number="02" title="Personality & Little Things" intro={copy.intro} previous={{ to: "/about", label: "Her Story" }} next={{ to: "/favourites", label: "Favourites" }}>
      <h2 className="font-display text-3xl">{copy.traitsHeading}</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {copy.traits.map((trait, i) => <article key={i} className="glass p-6"><span className="text-lilac">✦ 0{i + 1}</span><p className="mt-3 text-lg"><Placeholder text={trait} /></p></article>)}
      </div>
      <h2 className="mt-14 font-display text-3xl">{littleThings.title}</h2>
      <p className="mt-2 text-muted-foreground">{littleThings.intro}</p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {littleThings.items.map((item, i) => <li key={i} className="glass flex gap-3 p-5"><span className="text-lilac">✧</span><Placeholder text={item} /></li>)}
      </ul>
    </ChapterPage>
  );
}
