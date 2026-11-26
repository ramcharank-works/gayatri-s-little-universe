import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { chapters } from "@/content/world";

const extraLinks = [
  { href: "/about", label: "Her Story" },
  { href: "/personality", label: "Personality & Little Things" },
  { href: "/favourites", label: "Favourites" },
  { href: "/dreams", label: "Dreams & Goals" },
  { href: "/memories", label: "Memories" },
  { href: "/journey", label: "Milestones" },
  { href: "/notes", label: "Quotes & Notes" },
  { href: "/gallery", label: "Photo Journal" },
  { href: "/play", label: "Fun Zone" },
  { href: "/letter", label: "A Little Letter" },
];

export function TopNav() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [calm, setCalm] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      let cur = "";
      for (const c of chapters) {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) cur = c.id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("calm-mode", calm);
    return () => document.documentElement.classList.remove("calm-mode");
  }, [calm]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border/50 bg-background/75 backdrop-blur-md">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 md:px-5">
        <Link to="/" className="shrink-0 font-display text-xl text-foreground" onClick={closeMenu}>G.</Link>

        <ul className="hidden flex-1 justify-center gap-1 lg:flex">
          {chapters.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`} aria-current={active === c.id ? "location" : undefined}
                className={`rounded-full px-3 py-1.5 text-xs tracking-wide transition-colors hover:text-foreground ${active === c.id ? "bg-accent text-foreground" : "text-muted-foreground"}`}>
                {c.label}
              </a>
            </li>
          ))}
          <li><a href="#more-chapters" className="rounded-full px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground">More</a></li>
        </ul>

        <span className="min-w-0 flex-1 truncate text-center text-xs text-muted-foreground lg:hidden">
          {chapters.find((c) => c.id === active)?.label ?? "Her World"}
        </span>

        <button type="button" onClick={() => setCalm((value) => !value)} aria-pressed={calm}
          className={`shrink-0 rounded-full border px-3 py-2 text-xs transition-colors ${calm ? "border-lilac/60 bg-accent text-lilac" : "border-border text-muted-foreground hover:bg-accent"}`}>
          {calm ? "Calm on" : "Calm mode"}
        </button>

        <button type="button" onClick={() => setMenuOpen((value) => !value)} aria-expanded={menuOpen} aria-controls="chapter-menu"
          className="shrink-0 rounded-full border border-border px-3 py-2 text-xs text-foreground transition-colors hover:bg-accent lg:hidden">
          {menuOpen ? "Close" : "Chapters"}
        </button>

        <Link to="/personalize" className="hidden shrink-0 rounded-full border border-border px-3 py-2 text-xs text-lilac transition-colors hover:bg-accent sm:inline-flex">Personalize</Link>
      </nav>

      {menuOpen && (
        <div id="chapter-menu" className="max-h-[70svh] overflow-y-auto border-t border-border bg-background/95 px-4 py-4 shadow-xl backdrop-blur-xl lg:hidden">
          <p className="mb-3 px-2 text-[10px] tracking-[0.3em] text-lilac uppercase">Explore her universe</p>
          <div className="grid grid-cols-2 gap-2">
            <a href="/" onClick={closeMenu} className="rounded-xl border border-border px-3 py-3 text-sm hover:bg-accent">Home</a>
            {extraLinks.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu} className="rounded-xl border border-border px-3 py-3 text-sm hover:bg-accent">{item.label}</a>
            ))}
            <Link to="/personalize" onClick={closeMenu} className="rounded-xl border border-lilac/40 px-3 py-3 text-sm text-lilac hover:bg-accent">Personalize this world</Link>
          </div>
        </div>
      )}

      <div className="h-px bg-gradient-to-r from-glow to-lilac transition-[width] duration-150" style={{ width: `${progress * 100}%` }} role="progressbar" aria-label="Reading progress" aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100} />
    </header>
  );
}
