/** Single entry for every page. Edit personal copy in the chapter files; edit order and visibility here. */
export * from "./site";
export * from "./about";
export * from "./personality";
export * from "./favourites";
export * from "./dreams";
export * from "./journey";
export * from "./gallery";
export * from "./notes";
export * from "./play";
export * from "./letter";

export type ChapterPath = "/about" | "/personality" | "/favourites" | "/dreams" | "/journey" | "/gallery" | "/notes" | "/play" | "/letter";
export type ChapterInfo = { id: string; to: ChapterPath; label: string; hint: string; visible: boolean; planet: boolean };
export const chapters: ChapterInfo[] = [
  { id: "story", to: "/about", label: "Her Story", hint: "The beginning of her story", visible: true, planet: true },
  { id: "little-things", to: "/personality", label: "Little Things", hint: "The details that matter", visible: true, planet: true },
  { id: "favourites", to: "/favourites", label: "Favourites", hint: "A collection all her own", visible: true, planet: true },
  { id: "dreams", to: "/dreams", label: "Dreams", hint: "Room for what comes next", visible: true, planet: true },
  { id: "journey", to: "/journey", label: "Milestones", hint: "Moments along the way", visible: true, planet: false },
  { id: "memories", to: "/gallery", label: "Photo Journal", hint: "A moment, held in a frame", visible: true, planet: true },
  { id: "notes", to: "/notes", label: "Quotes & Notes", hint: "Words worth keeping", visible: true, planet: false },
  { id: "fun", to: "/play", label: "Fun Zone", hint: "A few little surprises", visible: true, planet: false },
  { id: "note", to: "/letter", label: "A Little Note", hint: "From one friend to another", visible: true, planet: true },
];
export function visibleChapters(items: readonly ChapterInfo[] = chapters) { return items.filter((c) => c.visible); }
export function chapterNeighbours(to: ChapterPath, items: readonly ChapterInfo[] = chapters) {
  const visible = visibleChapters(items);
  const i = visible.findIndex((c) => c.to === to);
  return i < 0 ? { previous: undefined, next: undefined } : { previous: visible[i - 1], next: visible[i + 1] };
}
export const planets = visibleChapters().filter((c) => c.planet);

export const ui = {
  brand: "Her World 2.0", home: "Her World", chapter: "Chapter", universe: "Her Universe",
  universeHint: "", previews: "Little corners of her universe", previewsLabel: "The chapters", explore: "Explore",
  back: "Back to her universe", previous: "Previous", next: "Next", replay: "Back to the stars", readLetter: "Read the full letter",
  menu: "Chapters", calm: "Calm mode", personalize: "Personalize", navigation: "Explore her universe",
  storyMore: "In her own words", friendship: "How we became friends", photo: "[Add a photo]",
  traits: "A little more beneath the surface", why: "Why it matters", support: "Cheering her on",
  random: "Another little reminder", allPhotos: "Photo details", galleryIntro: "Photographs and the stories they will hold.",
  letterIntro: "A few words, from one friend to another.", hidden: "This chapter is tucked away for now.",
  found: "stars discovered", sparkleAction: "Send a little sparkle", sparkleIdle: "A tiny bright spot.", sparkleSent: "sparkles sent into her world.",
  morePlay: "More little surprises", notesLabel: "A little reminder",
};
export function chapterHead(title: string, description: string) {
  return { meta: [
    { title: `${title} — Her World 2.0` }, { name: "description", content: description },
    { property: "og:title", content: `${title} — Her World 2.0` }, { property: "og:description", content: description },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] };
}
