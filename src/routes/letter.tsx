import { createFileRoute } from "@tanstack/react-router";
import { ChapterPage } from "@/components/world/ChapterPage";
import { Placeholder } from "@/components/world/Chapter";
import { note, ui, chapterHead } from "@/content/world";

export const Route = createFileRoute("/letter")({
  head: () => chapterHead(note.heading, ui.letterIntro),
  component: LetterPage,
});

function LetterPage() {
  return (
    <ChapterPage to="/letter" title={note.heading} intro={ui.letterIntro}>
      <article className="glass mx-auto max-w-2xl p-8 md:p-12">
        <p className="text-xs tracking-[0.35em] text-lilac uppercase">{note.title}</p>
        <p className="mt-8 whitespace-pre-line font-display text-2xl leading-relaxed md:text-3xl"><Placeholder text={note.body} /></p>
        <p className="mt-8 text-right font-display text-2xl text-lilac"><Placeholder text={note.signature} /></p>
      </article>
    </ChapterPage>
  );
}
