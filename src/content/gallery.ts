// Editable chapter content. Keep unknown personal facts in [square brackets].
export type Memory = { title: string; caption: string; alt: string; date: string; image?: string };
export const memories: { title: string; intro: string; items: Memory[] } = {
  title: "Memories",
  intro: "Moments worth keeping close.",
  items: [
    { alt: "[Describe the photo]", date: "[Add a date]", title: "[Add a memory here]", caption: "[A short caption — when and where]" },
    { alt: "[Describe the photo]", date: "[Add a date]", title: "[Add a memory here]", caption: "[A short caption — when and where]" },
    { alt: "[Describe the photo]", date: "[Add a date]", title: "[Add a memory here]", caption: "[A short caption — when and where]" },
    { alt: "[Describe the photo]", date: "[Add a date]", title: "[Add a memory here]", caption: "[A short caption — when and where]" },
  ],
};

