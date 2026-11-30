import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Image, Palette, FileText, FolderOpen } from "lucide-react";

export const Route = createFileRoute("/personalize")({
  head: () => ({
    meta: [
      { title: "Personalize Her World — Guide" },
      { name: "description", content: "A practical guide to editing the words, photos and chapters in Her World 2.0." },
      { property: "og:title", content: "Personalize Her World — Guide" },
      { property: "og:description", content: "A practical guide to editing the words, photos and chapters in Her World 2.0." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Guide,
});

const contentFiles = [
  { file: "src/content/site.ts", purpose: "Gayatri's display name, the homepage introduction and the Enter button label." },
  { file: "src/content/about.ts", purpose: "Her Story: introduction, profile photo, friendship story and profile facts." },
  { file: "src/content/personality.ts", purpose: "Personality qualities and the Little Things list." },
  { file: "src/content/favourites.ts", purpose: "Favourite songs, books, films, colours, seasons and places." },
  { file: "src/content/dreams.ts", purpose: "Dreams, goals and supportive notes." },
  { file: "src/content/journey.ts", purpose: "Milestones: dates, titles, descriptions and optional photos." },
  { file: "src/content/gallery.ts", purpose: "Photo Journal: image paths, titles, captions, dates and accessible image descriptions." },
  { file: "src/content/notes.ts", purpose: "Quotes and short notes." },
  { file: "src/content/play.ts", purpose: "Fun Zone messages, cards, wishes and mood picker." },
  { file: "src/content/letter.ts", purpose: "The closing note, heading and signature." },
];

function Guide() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-20">
      <Link to="/" className="inline-flex items-center gap-2 text-sm text-lilac hover:underline"><ArrowLeft className="size-4" /> Back to her world</Link>
      <p className="mt-10 text-xs tracking-[0.35em] text-lilac uppercase">Your editing guide</p>
      <h1 className="mt-4 font-display text-5xl font-light text-glow md:text-6xl">Personalize this world</h1>
      <p className="mt-5 leading-relaxed text-muted-foreground">All personal content is kept separate from the page layouts. Replace the square-bracket placeholders only with details Gayatri is happy to share. The site does not require accounts or a database.</p>

      <section className="mt-12">
        <div className="mb-5 flex items-center gap-3"><FileText className="size-5 text-lilac" /><h2 className="font-display text-3xl">Where each detail lives</h2></div>
        <div className="space-y-3">
          {contentFiles.map((item) => <article key={item.file} className="glass p-5">
            <code className="break-all text-sm text-lilac">{item.file}</code>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.purpose}</p>
          </article>)}
        </div>
      </section>

      <section className="mt-14">
        <div className="mb-5 flex items-center gap-3"><Image className="size-5 text-lilac" /><h2 className="font-display text-3xl">How to add photographs</h2></div>
        <ol className="glass list-decimal space-y-3 p-6 pl-10 text-sm leading-relaxed text-muted-foreground">
          <li>Place the image file inside <code className="text-lilac">public/images/</code>, for example <code className="text-lilac">public/images/memory-one.jpg</code>.</li>
          <li>Open <code className="text-lilac">src/content/gallery.ts</code> and set an item's <code className="text-lilac">image</code> value to <code className="text-lilac">/images/memory-one.jpg</code>.</li>
          <li>Write a real title, caption, date and useful alt description for the image.</li>
          <li>For the profile image, use <code className="text-lilac">story.photo</code> in <code className="text-lilac">src/content/about.ts</code>. For a milestone image, edit the matching item in <code className="text-lilac">src/content/journey.ts</code>.</li>
        </ol>
      </section>

      <section className="mt-14">
        <div className="mb-5 flex items-center gap-3"><FolderOpen className="size-5 text-lilac" /><h2 className="font-display text-3xl">Chapter order and visibility</h2></div>
        <div className="glass p-6 text-sm leading-relaxed text-muted-foreground">
          <p>Open <code className="text-lilac">src/content/index.ts</code> to edit chapter labels, order and visibility. Each chapter entry has a <code className="text-lilac">visible</code> setting. The same file controls which chapters appear in the navigation and planet scene.</p>
          <p className="mt-3">Keep the route paths and TypeScript structure intact when changing labels or visibility. If you want to add a brand-new chapter, its route and content export must also be added.</p>
        </div>
      </section>

      <section className="mt-14">
        <div className="mb-5 flex items-center gap-3"><Palette className="size-5 text-lilac" /><h2 className="font-display text-3xl">Colours and motion</h2></div>
        <div className="glass p-6 text-sm leading-relaxed text-muted-foreground">
          <p>Colours, glow, backgrounds and animation styles live in <code className="text-lilac">src/styles.css</code>. Fonts and global page setup live in <code className="text-lilac">src/routes/__root.tsx</code>.</p>
          <p className="mt-3">Visitors can use Calm Mode in the top navigation. It respects the device's reduced-motion preference and remembers the visitor's choice on that device.</p>
        </div>
      </section>

      <p className="mt-14 border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">A final reminder: keep unknown facts as placeholders until they are confirmed. Only add photographs, quotes and personal details that Gayatri is comfortable having on this website.</p>
    </main>
  );
}
