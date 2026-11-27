import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, Sparkles, Pause, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { visibleChapters, ui } from "@/content";
import { useMotion } from "./Motion";

export function TopNav() {
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { calm, setCalm } = useMotion();
  const all = visibleChapters();
  const active = all.find((c) => c.to === pathname);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? scrollY / max : 0);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [pathname]);
  useEffect(() => setMenuOpen(false), [pathname]);
  return <header className="fixed inset-x-0 top-0 z-40 border-b border-border/50 bg-background/75 backdrop-blur-md">
    <nav aria-label="Main navigation" className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
      <Link to="/" aria-label="Her World home" className="font-display text-2xl">G.</Link>
      <div className="hidden min-w-0 flex-1 justify-center gap-5 xl:flex">
        {all.filter((c) => c.planet).map((c) => <Link key={c.to} to={c.to} activeProps={{ className: "text-lilac" }} className="text-xs text-muted-foreground transition-colors hover:text-foreground">{c.label}</Link>)}
      </div>
      <span className="min-w-0 flex-1 truncate text-center text-xs text-muted-foreground xl:hidden">{active?.label ?? ui.home}</span>
      <Button variant="celestial" size="icon" title={ui.calm} aria-label={ui.calm} aria-pressed={calm} onClick={() => setCalm(!calm)}>{calm ? <Pause /> : <Sparkles />}</Button>
      <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
        <DialogTrigger asChild><Button variant="celestial" size="icon" aria-label={ui.menu} title={ui.menu}><Menu /></Button></DialogTrigger>
        <DialogContent className="chapter-menu">
          <DialogTitle className="font-display text-3xl font-normal">{ui.navigation}</DialogTitle>
          <DialogDescription className="sr-only">Choose a chapter.</DialogDescription>
          <div className="grid gap-1">
            {all.map((c, i) => <Button key={c.to} asChild variant="ghost" className="h-auto min-h-11 justify-start whitespace-normal py-3"><Link to={c.to} onClick={() => setMenuOpen(false)} aria-current={pathname === c.to ? "page" : undefined}><span className="w-7 text-xs text-lilac">{String(i + 1).padStart(2, "0")}</span>{c.label}<ArrowUpRight className="ml-auto" /></Link></Button>)}
            <Button asChild variant="celestial"><Link to="/personalize" onClick={() => setMenuOpen(false)}>{ui.personalize}</Link></Button>
          </div>
        </DialogContent>
      </Dialog>
      <Button asChild variant="celestial" size="sm" className="hidden sm:inline-flex"><Link to="/personalize">{ui.personalize}</Link></Button>
    </nav>
    <div className="h-px bg-gradient-to-r from-glow to-lilac" style={{ width: `${progress * 100}%` }} role="progressbar" aria-label="Reading progress" aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100} />
  </header>;
}
