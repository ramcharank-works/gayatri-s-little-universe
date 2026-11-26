import { createFileRoute } from "@tanstack/react-router";
import { ChapterPage } from "@/components/world/ChapterPage";
import { Placeholder } from "@/components/world/Chapter";
import { note } from "@/content/world";

export const Route = createFileRoute("/letter")({
  head: () => ({ meta: [{ title: "A Little Letter — Gayatri's Little Universe" }, { name: "description", content: "A few words of appreciation for a best friend." }] }),
  component: LetterPage,
});

function LetterPage() {
  return (
    <ChapterPage number="07" title={note.heading} intro="Some things deserve their own little page." previous={{ to: "/play", label: "Fun Zone" }}>
      <article className="glass mx-auto max-w-2xl p-8 md:p-12">
        <p className="text-xs tracking-[0.35em] text-lilac uppercase">{note.title}</p>
        <p className="mt-8 whitespace-pre-line font-display text-2xl leading-relaxed md:text-3xl"><Placeholder text={note.body} /></p>
        <p className="mt-8 text-right font-display text-2xl text-lilac"><Placeholder text={note.signature} /></p>
      </article>
    </ChapterPage>
  );
}
