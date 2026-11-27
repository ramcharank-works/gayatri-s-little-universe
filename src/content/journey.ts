// Editable chapter content. Keep unknown personal facts in [square brackets].
import type { Memory } from "./gallery";
export const journey: { title: string; intro: string; items: (Omit<Memory, "caption"> & { text: string })[] } = {
  title: "Milestones & Memories",
  intro: "A timeline of moments, milestones and memories worth keeping.",
  items: [
    { alt: "[Describe the milestone photo]", date: "[Add a date]", title: "[A first memorable moment]", text: "[Write a few lines about this moment.]" },
    { alt: "[Describe the milestone photo]", date: "[Add a date]", title: "[A milestone]", text: "[What happened, and why it matters.]" },
    { alt: "[Describe the milestone photo]", date: "[Add a date]", title: "[A moment to remember]", text: "[Add a small detail that brings the memory back.]" },
  ],
};

