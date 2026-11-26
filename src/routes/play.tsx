import { createFileRoute } from "@tanstack/react-router";
import { ChapterPage } from "@/components/world/ChapterPage";
import { FunZone } from "@/components/world/FunZone";
import { expandedPages } from "@/content/world";

export const Route = createFileRoute("/play")({
  head: () => ({ meta: [{ title: "Fun Zone — Gayatri's Little Universe" }, { name: "description", content: "A little corner for surprises and smiles." }] }),
  component: PlayPage,
});

function PlayPage() {
  return (
    <ChapterPage number="06" title="Fun Zone" intro={expandedPages.play.intro} previous={{ to: "/memories", label: "Memories" }} next={{ to: "/letter", label: "A Little Letter" }}>
      <FunZone />
    </ChapterPage>
  );
}
