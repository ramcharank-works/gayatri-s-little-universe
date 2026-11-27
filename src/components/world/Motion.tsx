import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const MotionContext = createContext({ calm: true, setCalm: (_value: boolean) => {} });
export function MotionProvider({ children }: { children: ReactNode }) {
  // Start quietly during SSR; hydrate the device preference without a content mismatch.
  const [calm, update] = useState(true);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stored: string | null = null;
    try { stored = localStorage.getItem("her-world-calm"); } catch { /* Storage can be unavailable. */ }
    update(media.matches || stored === "true");
    const change = () => { if (media.matches) update(true); };
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("calm-mode", calm);
    return () => document.documentElement.classList.remove("calm-mode");
  }, [calm]);
  const setCalm = (value: boolean) => {
    update(value);
    try { localStorage.setItem("her-world-calm", String(value)); } catch { /* Device preference only. */ }
  };
  return <MotionContext.Provider value={{ calm, setCalm }}>{children}</MotionContext.Provider>;
}
export const useMotion = () => useContext(MotionContext);
