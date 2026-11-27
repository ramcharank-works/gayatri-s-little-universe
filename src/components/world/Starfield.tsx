import { useEffect, useRef } from "react";
import { useMotion } from "./Motion";

export function Starfield({ className = "" }: { className?: string }) {
  const { calm } = useMotion();
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const reduce = calm;
    const color = getComputedStyle(document.documentElement).getPropertyValue("--lilac").trim();
    let w = 0, h = 0, raf = 0;
    let stars: { x: number; y: number; r: number; p: number; s: number }[] = [];
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      w = c.offsetWidth; h = c.offsetHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: Math.round((w * h) / 5000) }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.3 + 0.2,
        p: Math.random() * Math.PI * 2, s: Math.random() * 0.02 + 0.005,
      }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      for (const s of stars) {
        if (!reduce) { s.p += s.s; s.y -= s.r * 0.03; if (s.y < 0) s.y = h; }
        ctx.globalAlpha = 0.25 + 0.6 * Math.abs(Math.sin(s.p));
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    resize(); draw();
    const onR = () => { resize(); if (reduce) draw(); };
    window.addEventListener("resize", onR);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onR); };
  }, [calm]);
  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
