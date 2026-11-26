import { createFileRoute, Link } from "@tanstack/react-router";
import { FunZone } from "@/components/world/FunZone";

export const Route = createFileRoute("/play")({
  head: () => ({ meta: [{ title: "Fun Zone — Gayatri's Little Universe" }, { name: "description", content: "A little corner for surprises and smiles." }] }),
  component: PlayPage,
});

function PlayPage() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-5 pb-20 pt-20">
      <div className="mb-8 flex items-center justify-between">
        <Link to="/" className="text-sm text-lilac hover:text-foreground">← Back to her universe</Link>
        <Link to="/letter" className="rounded-full border border-lilac/40 px-5 py-3 text-sm text-lilac hover:bg-accent">A Little Letter →</Link>
      </div>
      <FunZone />
      <div className="mt-8 border-t border-border pt-6">
        <Link to="/gallery" className="text-sm text-muted-foreground hover:text-lilac">← Photo Journal</Link>
      </div>
    </main>
  );
}
