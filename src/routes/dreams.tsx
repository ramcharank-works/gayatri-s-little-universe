import { createFileRoute } from "@tanstack/react-router";
import { ChapterPage } from "@/components/world/ChapterPage";
import { Goals } from "@/components/world/Goals";
import { dreams, chapterHead } from "@/content";
export const Route = createFileRoute("/dreams")({ head: () => chapterHead("Dreams & Goals", dreams.intro), component: DreamsPage });
function DreamsPage() { return <ChapterPage to="/dreams" title="Dreams & Goals" intro={dreams.intro}><Goals /></ChapterPage>; }
