/**
 * ✨ PERSONALIZE THIS WORLD ✨
 * Every word on the site lives in this one file. Replace anything in [square brackets]
 * with your own words. To add a photo: put the image in /public/images/ and set
 * `image: "/images/your-photo.jpg"` on a memory below.
 */

export const site = {
  name: "Gayatri",
  tagline: "Every person has a world of their own. Here's a little corner dedicated to yours.",
  enterLabel: "Enter her world",
};

export const story = {
  title: "Her Story",
  intro: "Gayatri is my best friend — someone who genuinely cares and gives me her attention. [Add a few more lines about her in your own words.]",
  facts: [
    { label: "Hometown", value: "[Add a hometown]" },
    { label: "Currently", value: "[What is she up to these days?]" },
    { label: "To me", value: "My best friend" },
  ],
};

export const littleThings = {
  title: "Little Things",
  intro: "Small details that make a world feel like home.",
  items: [
    "[Add a little habit that makes her smile]",
    "[Add a comfort food or drink]",
    "[Add a favourite time of day]",
    "[Add a small thing she always notices]",
    "[Add a phrase she often says]",
    "[Add a simple joy]",
  ],
};

export const dreams = {
  title: "Dreams",
  intro: "Where her world is headed.",
  items: [
    { title: "[A place to visit]", text: "[Why this place matters]" },
    { title: "[Something to learn]", text: "[What draws her to it]" },
    { title: "[A big goal]", text: "[What achieving it would mean]" },
  ],
};

export const favourites = {
  title: "Favourites",
  intro: "A small collection of things she loves.",
  items: [
    { label: "Song", value: "[Add a favourite song]" },
    { label: "Book", value: "[Add a favourite book]" },
    { label: "Film", value: "[Add a favourite film]" },
    { label: "Colour", value: "[Add a favourite colour]" },
    { label: "Season", value: "[Add a favourite season]" },
    { label: "Place", value: "[Add a favourite place]" },
  ],
};

export type Memory = { title: string; caption: string; image?: string };
export const memories: { title: string; intro: string; items: Memory[] } = {
  title: "Memories",
  intro: "Moments worth keeping close.",
  items: [
    { title: "[Add a memory here]", caption: "[A short caption — when and where]" },
    { title: "[Add a memory here]", caption: "[A short caption — when and where]" },
    { title: "[Add a memory here]", caption: "[A short caption — when and where]" },
    { title: "[Add a memory here]", caption: "[A short caption — when and where]" },
  ],
};

export const funZone = {
  title: "Fun Zone",
  intro: "Tap a mystery star. Each one holds a little message.",
  starMessages: [
    "You make ordinary days feel a little brighter.",
    "Your kindness is noticed more than you know.",
    "Progress, not perfection — you're doing great.",
    "The world is better with your ideas in it.",
    "Take a breath. You've got this.",
    "Your curiosity is a superpower.",
    "Someone is grateful for you today.",
  ],
  cards: [
    { q: "A question to make her laugh", a: "[Add an inside-free, friendly joke or fun fact]" },
    { q: "A random compliment", a: "[Add a kind, genuine compliment]" },
    { q: "A tiny challenge for today", a: "Drink a glass of water and look at the sky for 10 seconds." },
  ],
};

export const note = {
  title: "A Little Note",
  heading: "Keep being you.",
  body: "Gayatri, thank you for being my best friend. Thank you for caring, and for the attention you give me — it means more than I usually say. I value our friendship deeply, and I hope it stays with us for life.",
  signature: "— [Your name]",
};

/** The six planets in the universe. `target` is the section id they scroll to. */
export const planets = [
  { id: "story", label: "Her Story", hint: "Who she is" },
  { id: "little-things", label: "Little Things", hint: "Small joys" },
  { id: "dreams", label: "Dreams", hint: "Where she's headed" },
  { id: "favourites", label: "Favourites", hint: "Things she loves" },
  { id: "memories", label: "Memories", hint: "Moments to keep" },
  { id: "note", label: "A Little Note", hint: "A few kind words" },
] as const;

export const chapters = [
  ...planets.slice(0, 5).map((p) => ({ id: p.id, label: p.label })),
  { id: "fun", label: "Fun Zone" },
  { id: "note", label: "Note" },
];

/**
 * Copy used by the expanded chapter pages. Keep personal details as placeholders
 * until they are supplied; do not invent facts about Gayatri.
 */
export const expandedPages = {
  about: {
    intro: "Every universe has a story. This is the beginning of hers.",
    extraHeading: "How her story unfolds",
    extraBody: "[Add how you became friends, a few moments that brought you closer, and what makes her story special.]",
  },
  personality: {
    intro: "A person is made of a thousand little details. Here are a few worth noticing.",
    traitsHeading: "The qualities that stand out",
    traits: ["[A quality you admire]", "[Something she is naturally good at]", "[A way she supports people]", "[Something that makes her unique]"],
  },
  favourites: {
    intro: "A small collection of songs, stories, colours, places and other things she loves.",
    extraNote: "[Add more categories or a short note explaining why a favourite matters to her.]",
  },
  dreams: {
    extraNote: "[Add a few words about how you will cheer her on as she works towards these goals.]",
  },
  memories: {
    intro: "Moments worth keeping close.",
    emptyPhotoLabel: "A photo will live here",
  },
  play: {
    intro: "A few tiny surprises are waiting. Tap around and see what you discover.",
  },
  letter: {
    intro: "Some things deserve their own little page.",
  },
};

export const journey = {
  title: "Milestones & Memories",
  intro: "A timeline of moments, milestones and memories worth keeping.",
  items: [
    { date: "[Add a date]", title: "[A first memorable moment]", text: "[Write a few lines about this moment.]" },
    { date: "[Add a date]", title: "[A milestone]", text: "[What happened, and why it matters.]" },
    { date: "[Add a date]", title: "[A moment to remember]", text: "[Add a small detail that brings the memory back.]" },
  ],
};

export const notes = {
  title: "Quotes & Notes",
  intro: "Little reminders, meaningful words and notes worth saving.",
  items: [
    { heading: "[A quote she loves]", body: "[Add the quote and, if you like, why it matters to her.]" },
    { heading: "[A reminder for a difficult day]", body: "[Write a kind, encouraging note in your own words.]" },
    { heading: "[A thought to keep]", body: "[Add a short note or a meaningful line.]" },
  ],
};
