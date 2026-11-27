import { createFileRoute, redirect } from "@tanstack/react-router";
import { chapterHead, ui } from "@/content";
// Preserve the old gallery entry URL without duplicating the chapter order.
export const Route = createFileRoute("/memories")({ head: () => chapterHead("Memories", ui.galleryIntro), beforeLoad: () => { throw redirect({ to: "/gallery" }); } });
