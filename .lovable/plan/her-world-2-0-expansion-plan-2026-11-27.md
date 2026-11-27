# Her World 2.0 — Expansion Plan

## Where things stand
- One long home page: starry entrance, six orbiting planets (a grid of tiles on phones), five chapters, Fun Zone, closing note.
- A separate "Personalize" guide page.
- All words live in one content file. The only real facts in it are the ones you gave: best friend, her care and attention, a friendship for life. Everything else is still a placeholder.

## Guiding rules
- Keep the midnight/lavender galaxy look, the fonts, the starfield, the orbit and the Fun Zone exactly as they are.
- Make up no facts about Gayatri. Every unknown stays a clearly marked placeholder.
- Keep the tone warm and friendship-focused, never romantic.
- Keep one place for content: every page reads from the same content folder.

## How the site will be organised

```text
/                Home: entrance, universe, short previews, closing note
/about           Her Story: full profile
/personality     Personality & Little Things
/favourites      Interests & Favourites
/dreams          Dreams & Goals
/journey         Milestones & Memories (timeline)
/gallery         Photo Journal
/notes           Quotes & Notes
/play            Fun Zone (expanded)
/letter          Closing letter ("Keep being you.")
/personalize     Editing guide (updated)
```

### What stays on the home page
- The entrance ("Gayatri." and "Enter Her World").
- The orbiting universe. The planets will open the new pages instead of scrolling down. There will be eight or nine planets, or six planets plus small moons, so the orbit doesn't get crowded.
- A short "Chapter previews" strip: one card per chapter with a teaser line and an "Explore" link.
- A small Fun Zone sample (three mystery stars) that links to the full Fun Zone.
- The closing note, kept short, with "Read the full letter" linking to the letter page.

### What becomes its own page
Each chapter page shares the same frame: a chapter number, the title, a short intro, the content, and "Previous / Next chapter" links at the bottom. Readers can go through the pages in order like a book.

- **Her Story:** a profile card (name, a "To me" line, placeholders for a photo, hometown and what she's doing now), a "how we became friends" placeholder, and a few highlighted short facts.
- **Personality & Little Things:** trait cards that flip to show an example. All traits are placeholders until you fill them in. Plus the existing little-things list.
- **Favourites:** sorted into groups (music, books, films, food, places, colours) with filter chips. Each item can have an optional note or link.
- **Dreams & Goals:** a constellation of goal stars. Clicking one opens a panel with "why it matters" and "how I'm cheering for you".
- **Milestones & Memories:** a timeline (vertical on phones, horizontal scrolling on wide screens) with a date, title, caption and an optional photo.
- **Photo Journal:** a photo grid with a full-screen viewer (arrow keys, swipe on phones, Esc to close) and captions. It will show tasteful empty frames until photos are added.
- **Quotes & Notes:** quote cards and short notes, plus a "random quote" button.
- **Fun Zone:** today's mystery stars, flip cards and the sparkle button, plus a "make a wish on a shooting star" moment and a small "Which planet are you today?" picker. Everything works without saving any data.
- **Letter:** the full friendship note, a signature, a back-to-the-stars link, and an optional "replay the entrance" button.

## Site-wide improvements
- **Top bar:** chapter links (a slide-out menu on phones), a reading-progress line, and a "current chapter" label.
- **Motion control:** a "Calm mode" switch in the top bar that stops the orbit and starfield and softens transitions. It follows the device's reduce-motion setting by default and remembers your choice on that device only.
- **Accessibility:** every interactive piece is a real button or link, focus outlines are visible, viewers and panels trap focus and close with Esc, live regions announce messages, and contrast is checked.
- **Phones:** designed for phone screens first. The orbit becomes a tile grid, large tap targets throughout, and swipe in the photo viewer.
- **Page details:** each page gets its own title and description for link previews.

## Content model (single source)
- The single file becomes a small content folder with one file per chapter, plus one index file that the whole site reads. Each file holds only text, lists and photo paths. Everything is typed, so a missing field shows up as an error instead of a broken page.
- Every field is either real text or a placeholder in square brackets, and placeholders keep their soft lilac style.
- **Photos:** go in the public images folder and are referenced by path. Each photo carries alt text (required) and an optional caption and date.
- **Hiding unused chapters:** each chapter has a `visible` switch, so an unfinished chapter can be hidden from the menu, the orbit and the previews.
- **Guide:** the Personalize page is rewritten as a chapter-by-chapter guide (which file and which fields), with notes on adding photos, hiding chapters and changing colours.

## Build sequence

1. **Foundation:** split the content into the chapter files with types and `visible` switches, add the shared chapter frame with previous/next links, the slide-out phone menu and the Calm mode switch. The home page looks and works exactly as it does now.
2. **Chapter pages, part 1:** Her Story, Personality & Little Things, Favourites (with filters), Dreams (constellation and panel). Planets on the home page link to these.
3. **Chapter pages, part 2:** the Milestones timeline, the Photo Journal with its full-screen viewer, and Quotes & Notes.
4. **Play and closing:** the expanded Fun Zone (shooting-star wish, planet picker), the full Letter page, and the home page reworked with previews and the shortened note.
5. **Polish and checks:** page titles and descriptions, a contrast and keyboard check, phone and desktop testing of every interaction, the updated Personalize guide, and small tests for previous/next order and the `visible` switch.
6. **Filling in real details (when you're ready):** you send Gayatri's details and photos, I put them only into the content files, and remove the matching placeholders.

## Technical details
- New pages are separate route files (about, personality, favourites, dreams, journey, gallery, notes, play, letter). The existing index and personalize routes are kept.
- Content moves to `src/content/` (one file per chapter plus `index.ts`). Chapter order and visibility come from `index.ts`, and the planets, menu, previews and previous/next links are all generated from it.
- Reused components: Starfield, Chapter (wrapped in a new ChapterLayout), Placeholder and FunZone (split into smaller parts). New ones: Lightbox, Timeline, FilterChips, MotionToggle, MobileMenu.
- Calm mode is a root-level context that adds a class to the page. The existing reduced-motion CSS is extended to respect it, and the setting is saved in localStorage (in an effect, so the page doesn't flicker on first load).
- No backend, accounts or tracking. Vitest tests cover chapter order and visibility filtering.
