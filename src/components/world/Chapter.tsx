import type { ReactNode } from "react";

export function Chapter({ id, index, title, intro, children }: { id: string; index: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-5xl scroll-mt-20 px-5 py-24 md:py-32">
      <p className="text-xs tracking-[0.35em] text-lilac/80 uppercase">Chapter {index}</p>
      <h2 id={`${id}-title`} className="mt-3 font-display text-5xl font-light text-glow md:text-6xl">{title}</h2>
      {intro && <p className="mt-4 max-w-xl text-muted-foreground">{intro}</p>}
      <div className="mt-12">{children}</div>
    </section>
  );
}

export function Placeholder({ text, className = "" }: { text: string; className?: string }) {
  return <span className={className}>{text.split(/(\[[^\]]*\])/g).map((part, i) =>
    part.startsWith("[") && part.endsWith("]")
      ? <span key={i} className="italic text-lilac" title="Editable placeholder — see Personalize">{part}</span>
      : <span key={i}>{part}</span>)}</span>;
}
