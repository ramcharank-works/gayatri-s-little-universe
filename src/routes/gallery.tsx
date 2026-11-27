import { createFileRoute } from "@tanstack/react-router";
import { ChapterPage } from "@/components/world/ChapterPage";
import { PhotoJournal } from "@/components/world/PhotoJournal";
import { ui, chapterHead } from "@/content";
export const Route = createFileRoute("/gallery")({ head: () => chapterHead("Photo Journal", ui.galleryIntro), component: GalleryPage });
function GalleryPage() { return <ChapterPage to="/gallery" title="Photo Journal" intro={ui.galleryIntro}><PhotoJournal /></ChapterPage>; }
