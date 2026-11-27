# Build prompt: "Authentic Vedic Concepts Explorer"

Paste this whole document into your AI builder (Claude Code, Lovable, v0, Cursor). Attach `vedic_terms_v2.json` alongside it.

---

## 1. Role and goal

You are the design lead and front-end engineer for a content-led website about ten foundational Vedic concepts: ṛta, satya, tapas, vāk, prāṇa, ātman, brahman, māyā, karman, manas. The content lives in `vedic_terms_v2.json`. Do not rewrite the content. Render it, and design around it.

**Primary job of the site:** let a skeptical international reader (an American yoga teacher, a European history student, a secular podcast listener) see what these words meant in the earliest texts, how they changed, and which modern claims the texts do not support.

**Tone of the product:** a well-edited museum catalogue crossed with a good explainer. Precise, calm, curious. It is not a wellness site, not a spiritual-marketing site, and not an academic database.

## 2. The one big design idea: "The Inward Turn"

The story of the content is a shift from the outer world (sky, fire, ritual, hymns) to the inner world (breath, mind, Self). Make the interface enact that shift.

- The **earliest layers** (Rigveda, Samhitas) live on **light, open "sky" surfaces**.
- The **bridge layers** (Brahmanas, Aranyakas) live on a **dusk** tone in between.
- The **Upanishadic layers** live on **deep indigo "ink" surfaces**.
- On every concept page, scrolling downward moves from light to dark in clear steps, so the page itself travels inward. This is the site's one signature moment. Spend your boldness here and keep everything else quiet.

Use stepped colour bands, not a decorative gradient wash. The change of colour is information (it encodes which era you are reading).

## 3. Anti-goals (what this site must NOT look like)

The skeptical audience distrusts wellness aesthetics. Do not use:
- Chakra rainbows, neon glowing Om symbols, lotus clip art, mandala wallpaper, stock silhouettes of yogis at sunset.
- Generic "spiritual" gold gradients, glitter, or lens flares.
- Identical rounded cards with the same soft grey shadow everywhere.
- A warm cream background with a terracotta accent (a common default), or a near-black background with a single acid accent.
- ALL-CAPS tracked eyebrows over every heading, "01 / 02 / 03" numbering on content that is not a sequence, arrows appended to every link, one word in a headline picked out in italic or colour.
- Fade-and-slide-up animation on every section, and hover transitions on every card.

## 4. Design tokens

### 4.1 Colour (core palette, 6 named values)

| Token | Hex | Use |
|---|---|---|
| `--midnight-ink` | `#161A3D` | Body text on light; background of Upanishadic sections |
| `--chalk-lilac` | `#EDEBF3` | Main reading surface (Rigveda-era sections) |
| `--dawn-horizon` | `#F0A9A0` | Hero horizon band and Rigveda-era accents only; never body background |
| `--dusk` | `#3A3F7A` | Bridge sections (Brahmanas, Aranyakas) |
| `--verdigris` | `#2E7D78` | "Supported by text" verdicts, verified badges |
| `--madder` | `#A8323E` | "Myth / not supported" verdicts |

Also: `--saffron-thread` `#D99A00` for links and the thin vertical "thread" that runs down each concept page (see 6.3).

**Per-concept accents.** Each concept has `ui.accent_hex` in the JSON. Use it only for: the concept's large glyph, its motif (section 7), its link in the relationship graph, and a 4px accent rule under its title. Do not use it for body text or backgrounds.

Contrast: all body text must reach WCAG AA (4.5:1). Test accent colours on both light and dark surfaces; where an accent fails on one surface, use `--midnight-ink` or `--chalk-lilac` for the text and keep the accent as a graphic element only.

### 4.2 Typography

Three scripts need to work together: Devanagari, Latin with IAST diacritics, and a UI sans.

- **Serif (body + display Latin):** a book-quality serif with optical sizes, e.g. Literata. Body 18–20px, line-height 1.65, max line length about 68 characters.
- **Devanagari:** Tiro Devanagari Sanskrit (or Noto Serif Devanagari as fallback). Set it about 10–15% larger than adjacent Latin text so it appears optically equal. Line-height at least 1.7 (matras above and below get clipped otherwise). **Never apply letter-spacing to Devanagari.**
- **UI sans:** a highly legible sans for labels, chips, verdict badges, buttons (e.g. Atkinson Hyperlegible). Sentence case; no all-caps labels.
- **IAST check (mandatory):** before committing to any font, render this test string and confirm no glyph falls back to a different font: `ṛ ṝ ḷ ṃ ḥ ṅ ñ ṭ ḍ ṇ ś ṣ ā ī ū  ṛta satya tapas vāk prāṇa ātman brahman māyā karman manas`. If coverage fails, switch the Latin serif to Gentium Plus, Charis SIL or Noto Serif.
- Markup: set `lang="sa"` on Devanagari spans and `lang="sa-Latn"` on IAST spans (screen readers and hyphenation depend on it). Use real Unicode combining characters, never images of text.
- Type scale (desktop): 14 / 16 / 18 / 20 / 24 / 32 / 48 / 88. Use 88px only for the concept's Devanagari glyph on its page hero.
- When type is a visual element (the hero glyph), let it be large and uncluttered. Everywhere else, type is a quiet carrier of content.

### 4.3 Shape, space and elevation

- Spacing base 8px; section padding 96px desktop, 56px mobile.
- Border radius is **meaningful, not uniform**: verse strips use a gentle 4px; verdict stamps are fully round; buttons 999px; everything else 0. Do not put one radius on everything.
- No drop-shadow card stacks. Separate content with colour-band changes and one-pixel rules in `--midnight-ink` at 12% opacity.
- Structural devices (rules, numbering, labels) must encode real information. Number items only where the content is a true sequence (the four bridge steps, the five bridges, reading-path order).

## 5. Information architecture and pages

```
/                         Home
/timeline                 The six text layers + "the big jump"
/concepts                 Concept explorer (graph + filters)
/concepts/[id]            Concept detail (10 pages, generated from JSON)
/paths/[id]               Reading paths (3)
/pronunciation            Pronunciation guide with audio
/glossary                 Glossary (incl. "loaded English words")
/method                   Method, sources, dating caveat, changelog, skeptic audit
```

Global navigation: a slim top bar (Timeline, Concepts, Paths, Glossary, Method) and a persistent **Skeptic mode** toggle (see 8.1). On mobile: a bottom tab bar with 4 items (Timeline, Concepts, Paths, More).

### 5.1 Home

Open with the most characteristic thing in this subject's world: **a single hero word with its meaning changing under your cursor**.

- Hero layout: left-aligned, one very large Devanagari glyph (the concept's `term_devanagari` from the JSON, e.g. माया) with its IAST and a one-line `tldr` beneath. A simple control lets the reader step through the ten words (previous/next and keyboard arrows). Do **not** auto-rotate.
- Background: `--dawn-horizon` as a thin horizon band at the bottom of the hero over `--chalk-lilac`.
- Below the hero, one sentence that frames the site's promise in plain language: "Ten words you have probably heard. What they meant first, what they meant later, and what they never meant." (Edit lightly if you need to, keep it plain.)
- Next: a compact three-column "start here" with the three `reading_paths` (yoga teacher, history student, curious skeptic), each showing its `why` and the first word.
- Next: a teaser of **The Inward Turn**: a one-screen preview of the light-to-dark scroll.
- Footer: Method, Sources, Changelog.

**Motion on load (the only automatic motion on the home page):** the hero glyph resolves from soft blur to sharp over about 900ms, like sunrise. Respect `prefers-reduced-motion` by showing it sharp immediately.

### 5.2 Timeline page (`timeline` and `the_big_jump`)

Purpose: answer "does the jump from Rigveda to Upanishads feel too fast?"

- A horizontal scroll-snap strip of the six `timeline` layers. Each layer is a band with: name, `approx_dates`, `genre`, `plain_description`, `certainty` badge, and the concept chips present in that layer (`concepts_here`).
- **Honest uncertainty:** draw each layer's date range as a bar with soft, feathered ends (not hard edges), and shade overlapping layers. Add a legend: "Soft edges mean the dates are estimates".
- Colour the bands light → dusk → ink to match section 2.
- Below the strip: **The Big Jump** from `the_big_jump`: `question`, `short_answer`, then the `five_bridges` as a true numbered sequence (this is a real sequence, so numbering is allowed), each with its `refs` as small inline citations.
- A collapsible "What we don't know" panel from `what_we_dont_know`.

### 5.3 Concept explorer

- Primary view: a **relationship graph** built from `related_concepts` (nodes = 10 concepts, edges = relations). Nodes use each concept's `accent_hex` and Devanagari glyph. Hover or focus highlights a node's connections. Keyboard accessible; provide a list view toggle for screen readers and for small screens.
- Filters by `category` (Cosmos, Ethics, Metaphysics, Discipline, Mind & Body, Language). Filtering dims non-matching nodes instead of removing them, so the graph does not reshuffle.
- Do not render the 10 concepts as 10 identical rounded cards. On mobile use a vertical list where each row is a different-width "word strip" (glyph, IAST, tldr).

### 5.4 Concept detail page (the core template)

Generated from `concepts[i]`. Sections appear in this order and move from light to dark as the reader scrolls (annotated below).

| # | Section | JSON source | Surface | Component |
|---|---|---|---|---|
| 1 | Hero | `term_devanagari`, `term_iast`, `pronunciation_and_tldr` | Sky (light) | Large glyph + audio button + tl;dr |
| 2 | Say it plainly | `plain_language` | Sky | Two-column "avoid / say instead" |
| 3 | Etymology | `etymology` | Sky | Root-tree diagram |
| 4 | Earliest context | `earliest_vedic_context` | Sky | Verse strip (palm-leaf style) |
| 5 | Bridge | `bridge_to_upanishads` | Dusk | Vertical stepper (4 steps) |
| 6 | Upanishadic evolution | `upanishadic_evolution` | Ink | Then/Now comparison |
| 7 | Story | `story_or_dialogue` | Ink | Reading panel |
| 8 | Myth vs fact | `myths_and_fact_checks` | Ink | Verdict stamps |
| 9 | Skeptic's corner | `skeptics_corner`, `modern_usage_check`, `scholarly_debates`, `evidence_strength` | Ink, lifted | Question/answer panel |
| 10 | Global parallels | `global_comparative_notes` | Ink | Quiet list with caution line |
| 11 | Keep reading | `related_concepts`, `further_reading` | Ink | Related glyph links + sources |

Detail per section:

**1. Hero.** Devanagari at 88px, IAST at 48px, `phonetic_simple` in a distinct sans label, an audio button (see 8.4), and the `tldr` as a single readable paragraph. Add `common_mispronunciation` as a small note under the audio button. Show the concept's `quote_card` as a pull-quote at the end of the hero. A 4px rule in the accent colour sits under the title.

**2. Say it plainly.** Two short columns: "Avoid saying" (`avoid_saying`) and "Say instead" (`say_instead`). Style "avoid" with a thin `--madder` rule and "say instead" with a thin `--verdigris` rule. Do not use icons.

**3. Etymology.** A small root-tree diagram: `root_verb` at the root, `literal_sense` as the trunk, `linguistic_cognates` as branches. Show `note_on_certainty` as a quiet caption. In Skeptic mode (8.1) this caption becomes a visible confidence label.

**4. Earliest context.** The verse is the centrepiece.
- Render it as a **palm-leaf-style strip**: a long, narrow, horizontal panel with two small string-hole marks at left and right. (Design note, include as a caption: "The hymns were memorised for many centuries before being written down; this strip is a visual metaphor for the text, not a picture of an original manuscript.")
- Three-layer toggle on the strip: Devanagari / IAST / Plain English. Default to IAST + Plain English stacked for desktop; a single layer with a toggle on mobile.
- Show `citation`, `text_layer` and `date_range` as small metadata beneath the strip. Show `translation_note` where present, with a "Why translators disagree" disclosure.

**5. Bridge (the skeptic fix).** A **vertical stepper** with exactly the four `steps`, each with `stage`, `text_layer`, `approx_date`, `what_changed`, and `anchor_text` (shown as an IAST snippet when not null). This is a true sequence, so numbering is appropriate. Put the saffron "thread" line through the steps; the thread's colour shifts from sky to ink along its length.

**6. Upanishadic evolution.** A **Then/Now comparison**: left "In the Rigveda" (a short condensed line drawn from `explanation`), right "In the Upanishads" (`shift_summary`). On desktop, a draggable divider reveals one or the other; on mobile, a simple tab. Beneath it list `key_passages` (`ref` + `gloss`) and the `approx_date`.

**7. Story.** A reading panel with `title`, `source`, and `narrative`. Add an estimated reading time. Use a single column with generous margins. Add `story_note` where present. No decorative illustration: use the concept's motif (section 7) as a quiet background element behind the title only.

**8. Myth vs fact.** Each item in `myths_and_fact_checks` is a block with the `claim` quoted in large type, then a round **verdict stamp** from `verdict`, then `explanation`. Colour the stamp by verdict family: red-family for False/Misleading/Anachronistic/Overreach/Later Gloss/Pop Version, amber for Partial/Mixed/Overstated/Partly, green for "supported". Always show the verdict **as text** in the stamp, never colour alone. Tapping a claim reveals the explanation (the interaction answers a user action, so animate it briefly).

**9. Skeptic's corner.** Visually distinct from the rest: a lifted panel with a left margin note. Show the `question` as if asked by a reader (use a different type treatment, not a chat bubble), then the `answer`. Beneath: `modern_usage_check` as "Common claim" and "What the text supports", and `scholarly_debates` as a plain list. At the bottom, `evidence_strength` as two small meters (text reading, historical development) with `note` as caption. Meter values map: high = 3/3, medium-high = 2.5/3, medium = 2/3, medium-low = 1.5/3, low-medium = 1/3, low = 0.5/3. Add a visible text label so the meters are readable without colour.

**10. Global parallels.** Quiet list of `parallel_concepts`. Always show the `caution` line above it (it is part of the content, not a footnote).

**11. Keep reading.** Related concept links with their glyphs (from `related_concepts`) and a source list built from `further_reading` ids resolved against `meta.sources`. Add previous/next concept links.

### 5.5 Reading paths

Render each path as a simple ordered journey (this is a real sequence): path `label`, `why`, ordered concept glyphs from `order`, and `watch_out_for` as a callout at the end. Show progress (visited concepts) using in-memory state; do not require accounts.

### 5.6 Pronunciation page

Render `pronunciation_guide.rules` as a table with columns symbol, "say like", example (examples link to the concept's audio when available). Place the `tip` at the top. Keep it compact and print-friendly.

### 5.7 Glossary

Alphabetical list with search. Each entry shows `term`, `plain_definition`, and `watch_out` (in a distinct style, only when not null). Items beginning with a quotation mark (the "loaded English words") are grouped in a subsection titled "English words that carry hidden philosophy".

### 5.8 Method page

Show `meta.editorial_principles`, `meta.dating_caveat`, `meta.verification_note`, the `meta.skeptic_audit` (personas, question, summary, per-term table of vagueness ratings with `fix_applied`, and `jump_findings`), `meta.sources`, and `meta.changelog`. This page is the site's proof that it has been challenged; give it the same typographic care as the rest.

## 6. Layout system

### 6.1 Grid

12-column grid, 1200px max content width on desktop. Reading text spans 7 columns (about 68 characters). Verse strips and diagrams may span all 12. Left-align everything except the Atman section, where content is centre-aligned around a single point (see 7).

### 6.2 Breakpoints

Mobile first: 360, 600, 900, 1200. Under 600px: single column, bottom tab bar, verse strip scrolls horizontally with a visible edge fade, graph becomes a list.

### 6.3 The thread

A 2px `--saffron-thread` vertical line runs down the left margin of each concept page, colour-shifting from light-sky to ink as sections change. It marks reading progress and visually binds the eleven sections. On mobile, it becomes a thin top progress bar.

## 7. Per-concept motifs (graphic identity without clichés)

Each motif is a restrained, geometric background element drawn in SVG, used in the hero and behind the story title only, at 8–15% opacity. The JSON gives each a description in `ui.motif`. Summary:

| Concept | Accent | Motif idea |
|---|---|---|
| ṛta | `#1F3A5F` | Evenly spaced orbits and parallel river lines |
| satya | `#C58B00` | One straight plumb line while others bend |
| tapas | `#D9531E` | Ember glow and heat-shimmer |
| vāk | `#6A4C93` | Ripples becoming syllable bars, then silence |
| prāṇa | `#2A9D8F` | One continuous breath line |
| ātman | `#F1E4B3` | Single bright point inside fading rings |
| brahman | `#0F1B4D` | Expanding dot field ("to expand") |
| māyā | `#B03A7A` | Overlapping translucent shapes that resolve only on tap |
| karman | `#8A5A3C` | A thread weaving into cloth |
| manas | `#3E78B2` | Reins/lines scatter, then gather |

Rules: motifs are generated procedurally (SVG or canvas), never stock imagery; each is under 12 KB; each has a static fallback; none contains religious icons.

## 8. Interactions and features

### 8.1 Skeptic mode (signature feature)

A persistent toggle in the top bar. When ON:
- Every date shows its range and a `certainty` badge (low / moderate / high).
- Every etymology shows `note_on_certainty`.
- Every concept shows `evidence_strength` expanded.
- The Skeptic's corner opens by default.
- A dismissible banner appears once: "Skeptic mode shows how sure we are about each claim."

When OFF, these elements are collapsed behind small disclosures. Persist the choice in memory for the session (do not use localStorage in sandboxed previews; use state, and enable persistence only if the deployment environment supports it).

### 8.2 Then/Now slider
See section 5.4.6. Keyboard accessible with arrow keys; announce the active side to screen readers.

### 8.3 Verse viewer
Layer toggle plus copy-citation button (copies e.g. "Rigveda 1.164.46"). Copy button gives clear feedback ("Citation copied").

### 8.4 Audio pronunciation
Use short recordings by a Sanskrit speaker, stored at `audio/{id}.mp3` (path provided in `pronunciation_and_tldr.audio_file`). **Do not use text-to-speech for Sanskrit** (it is unreliable). If the file is missing, hide the button and show only `phonetic_simple`. Provide a visible text alternative at all times.

### 8.5 Search
Global search over `term_iast`, `term_devanagari`, `tldr`, glossary terms and `plain_language`. Normalise diacritics so typing "prana" finds "prāṇa" and "atman" finds "ātman".

### 8.6 Share cards
Each concept can generate a shareable image using `quote_card`, the Devanagari glyph, and the accent colour. Include the citation and "dates are approximate" in the card footer.

### 8.7 Motion rules
- One orchestrated automatic moment on the home page (hero resolve) and the Inward Turn colour steps on scroll (tied to scroll position, not time).
- Everything else moves only in response to a user action (open, expand, toggle) and says what changed.
- Honour `prefers-reduced-motion`: replace transitions with instant state changes.
- No parallax, no auto-playing carousels, no scroll-jacking.

## 9. Copy and microcopy

- Plain, active, sentence case. A button says exactly what it does: "Play pronunciation", "Copy citation", "Show verse in Devanagari".
- Name things as the reader would: "Say it plainly", "What the text supports", "How sure are we?"; not "Semantic layer".
- Empty or failed states explain and direct. Example: if audio is missing, "Audio for this word is not available yet. Use the phonetic spelling above."
- Never apologise in errors. Never use mystical filler words in UI copy (no "journey of the soul", "unlock", "awaken").
- Keep every paragraph in `content` verbatim. Edit UI chrome only.

## 10. Accessibility (non-negotiable)

- WCAG 2.2 AA. Visible keyboard focus on every interactive element (2px outline in a high-contrast colour, not removed).
- All colour-coded information (verdicts, meters, certainty) is also conveyed as text.
- Semantic landmarks, one `h1` per page, heading levels in order.
- Verse strips and diagrams have text alternatives. The relationship graph has a list alternative.
- Touch targets at least 44×44px. Support text zoom to 200% without loss.
- Audio never auto-plays.
- Test Devanagari rendering on iOS Safari, Android Chrome, Windows Chrome, macOS Safari.

## 11. Technical requirements

- **Stack:** Next.js (App Router) + TypeScript + Tailwind CSS. A small SVG-based graph (d3-force or visx). Framer Motion only for the user-triggered transitions listed.
- **Data layer:** load `vedic_terms_v2.json` once at build time. Define TypeScript types from the schema and validate the JSON with Zod; fail the build on invalid data. Concept pages are statically generated from `concepts[].id`.
- **Handling nulls:** `anchor_text` and `watch_out` can be `null`; render nothing (not an empty element).
- **Performance:** Largest Contentful Paint under 2.5s on a mid-range phone on 4G; fonts subset and preloaded (include Devanagari and Latin Extended); motifs lazy-loaded; total JS under 180 KB on the home page.
- **SEO:** unique title and description per concept (use `term_iast` and `tldr`); JSON-LD `DefinedTerm` for each concept; Open Graph images from the share-card generator.
- **Internationalisation-ready:** all UI strings in a dictionary; do not hard-code English UI text in components.
- **Analytics:** privacy-friendly and cookie-less only.

## 12. Build order

1. Produce the **design plan first** (do not write code yet): a compact token system (colour, type, layout, principles), two ASCII wireframes of the concept page (desktop and mobile), and one paragraph on how the Inward Turn is implemented. Then review the plan against sections 2 and 3 and revise any element that reads like a generic template; state what you changed and why. Only then start coding.
2. Set up the data layer, types and Zod validation.
3. Build tokens, typography, and the Devanagari/IAST font check page.
4. Build the concept page template end to end for **ṛta**, then confirm the Inward Turn scroll works.
5. Generate all ten concept pages.
6. Build Timeline, Explorer graph, Paths, Pronunciation, Glossary, Method.
7. Add Skeptic mode, search, share cards.
8. Accessibility, performance and cross-device passes.

## 13. Acceptance checklist

- [ ] All ten concepts render all eleven sections from the JSON with no hard-coded content.
- [ ] Scrolling a concept page visibly moves light → dusk → ink at the Earliest-context → Bridge → Upanishadic boundaries.
- [ ] Every verse displays Devanagari, IAST and English with `lang` attributes; no glyph falls back.
- [ ] Every verdict, meter and certainty badge is understandable without colour.
- [ ] The Timeline page shows uncertainty visually (feathered range bars).
- [ ] Skeptic mode toggles dates, etymology certainty, evidence meters and the Skeptic's corner.
- [ ] No chakra, lotus, neon Om or yoga-silhouette imagery anywhere.
- [ ] Only one automatic animation on the home page; everything else responds to user action; reduced-motion respected.
- [ ] Lighthouse: Accessibility ≥ 95, Performance ≥ 90 on mobile.
- [ ] A reader can reach any concept in two interactions from the home page.

## 14. Final self-critique (do this before you declare done)

Remove one decorative element you are most attached to. Then ask: "If this page had no motif, no colour, and no motion, would the information still be clear?" If not, fix the information first. Report what you cut and why.
