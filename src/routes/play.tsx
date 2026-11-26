import { createFileRoute } from "@tanstack/react-router";
import { ChapterPage } from "@/components/world/ChapterPage";
import { FunZone } from "@/components/world/FunZone";

export const Route = createFileRoute("/play")({
  head: () => ({ meta: [{ title: "Fun Zone — Gayatri's Little Universe" }, { name: "description", content: "A little corner for surprises and smiles." }] }),
  component: PlayPage,
});

function PlayPage() {
  return (
    <ChapterPage number="06" title="A little fun" intro="A few tiny surprises are waiting. Tap around and see what you discover." previous={{ to: "/memories", label: "Memories" }} next={{ to: "/letter", label: "A Little Letter" }}>
      <FunZone />
    </ChapterPage>
  );
}
