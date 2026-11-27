import { createFileRoute } from "@tanstack/react-router";
import { ChapterPage } from "@/components/world/ChapterPage";
import { FunZone } from "@/components/world/FunZone";
import { funZone, chapterHead } from "@/content";

export const Route = createFileRoute("/play")({
  head: () => chapterHead(funZone.title, funZone.intro),
  component: PlayPage,
});

function PlayPage() {
  return (
    <ChapterPage to="/play" title={funZone.title} intro={funZone.intro}>
      <FunZone embedded={false} />
    </ChapterPage>
  );
}
