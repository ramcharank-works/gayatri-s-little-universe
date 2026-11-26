import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { chapters } from "@/content/world";

export function TopNav() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? scrollY / max : 0);
      let cur = "";
      for (const c of chapters) {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top < innerHeight * 0.4) cur = c.id;
      }
      setActive(cur);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border/50 bg-background/60 backdrop-blur-md">
      <nav aria-label="Chapters" className="mx-auto flex max-w-6xl items-center gap-4 px-5 py-3">
        <a href="#top" className="font-display text-xl text-foreground">G.</a>
        <ul className="hidden flex-1 justify-center gap-1 md:flex">
          {chapters.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`} aria-current={active === c.id ? "true" : undefined}
                className={`rounded-full px-3 py-1.5 text-xs tracking-wide transition-colors hover:text-foreground ${active === c.id ? "bg-accent text-foreground" : "text-muted-foreground"}`}>
                {c.label}
              </a>
            </li>
          ))}
        </ul>
        <span className="flex-1 text-center text-xs text-muted-foreground md:hidden">
          {chapters.find((c) => c.id === active)?.label ?? "Her World"}
        </span>
        <Link to="/personalize" className="rounded-full border border-border px-3 py-1.5 text-xs text-lilac transition-colors hover:bg-accent">Personalize</Link>
      </nav>
      <div className="h-px bg-gradient-to-r from-glow to-lilac transition-[width] duration-150" style={{ width: `${progress * 100}%` }} role="progressbar" aria-label="Reading progress" aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100} />
    </header>
  );
}
