import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { dreams, ui } from "@/content";
import { Placeholder } from "./Chapter";

export function Goals() {
  return <ul className="goal-field grid gap-8 py-10 sm:grid-cols-3">
    {dreams.items.map((goal, i) => <li key={i} className={i % 2 ? "sm:mt-20" : ""}>
      <Dialog>
        <DialogTrigger asChild><Button variant="ghost" className="group flex h-auto min-h-44 w-full flex-col gap-5 whitespace-normal p-5 text-center" aria-label={`Open dream ${i + 1}`}>
          <Sparkles className="size-12 text-lilac drop-shadow-[var(--shadow-glow)] transition-transform group-hover:scale-110" strokeWidth={1} />
          <span className="font-display text-2xl font-normal"><Placeholder text={goal.title} /></span>
          <span aria-hidden className="text-xs text-lilac">0{i + 1} ↗</span>
        </Button></DialogTrigger>
        <DialogContent className="max-h-[85svh] overflow-y-auto">
          <DialogTitle className="font-display text-3xl font-normal"><Placeholder text={goal.title} /></DialogTitle>
          <DialogDescription className="sr-only">A dream and a little encouragement.</DialogDescription>
          <p className="mt-5 text-xs tracking-widest text-lilac uppercase">{ui.why}</p><p><Placeholder text={goal.text} /></p>
          <p className="mt-5 text-xs tracking-widest text-lilac uppercase">{ui.support}</p><p><Placeholder text={goal.support} /></p>
        </DialogContent>
      </Dialog>
    </li>)}
  </ul>;
}
