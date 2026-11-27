# Authentic Vedic Concepts Explorer

![React](https://img.shields.io/badge/React-19-161A3D?style=flat-square&logo=react&logoColor=EDEBF3)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3A3F7A?style=flat-square&logo=typescript&logoColor=EDEBF3)
![Vite](https://img.shields.io/badge/Vite-8-D99A00?style=flat-square&logo=vite&logoColor=161A3D)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-2E7D78?style=flat-square&logo=tailwindcss&logoColor=EDEBF3)
![Vitest](https://img.shields.io/badge/Vitest-Tested-2E7D78?style=flat-square&logo=vitest&logoColor=EDEBF3)
![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub_Pages-A8323E?style=flat-square&logo=github&logoColor=EDEBF3)

An editorial, source-grounded web application tracing ten foundational Vedic concepts (**ṛta, satya, tapas, vāk, prāṇa, ātman, brahman, māyā, karman, manas**) and fifteen companion terms (**yajña, agni, soma, mantra, puruṣa, prajāpati, kāma, dharma, ahiṃsā, śraddhā, mokṣa, saṃsāra, vidyā, yoga, oṃ**) from the earliest Rigvedic hymns through the Brahmanas and Aranyakas into the Upanishads.

---

## Core Design Idea: "The Inward Turn"

Scrolling down any concept dossier enacts the historical movement from outer ritual and natural phenomena toward inner philosophical inquiry:

- **Sky (`#EDEBF3` / `#F0A9A0`)** — Overview, plain-language framing, etymology root-tree, and earliest Vedic verse context.
- **Dusk (`#3A3F7A`)** — Four-stage historical bridge across the Brahmanas and Aranyakas.
- **Ink (`#161A3D`)** — Upanishadic evolution comparison slider, dialogues, myth-vs-fact inspection stamps, Skeptic's Corner, global parallels, and primary sources.

---

## Architecture

```mermaid
flowchart TD
  JSON["vedic_terms_v2.json + companionTerms.ts"] --> Zod["Zod Schema Validation (vedicSchema.ts)"]
  Zod --> Data["Data & Extended Glossary (vedicData.ts)"]
  Data --> Ctx["ExplorerContext (Routing, Skeptic Mode, Session Progress)"]
  Ctx --> Chrome["SiteChrome (TopBar, MobileBottomBar, SearchModal)"]
  Ctx --> Pages["App Pages"]
  Pages --> Home["HomePage (10-Word Hero + Reading Paths + Inward Turn)"]
  Pages --> Timeline["TimelinePage (Feathered Uncertainty Chart + 6 Layers)"]
  Pages --> Graph["ConceptsExplorerPage (SVG Map with 10 Core + 15 Companion Words)"]
  Pages --> Detail["ConceptDetailPage (11-Section Dossier + ArchivalPlate)"]
  Pages --> Ref["Glossary, Paths, Pronunciation & Method"]
  Detail --> Hooks["Custom Hooks (useScrollProgress, useAudioAvailability, useReducedMotion)"]
```

---

## Project Structure

- `src/data/` — Zod schema (`vedicSchema.ts`), core dataset (`vedic_terms_v2.json`), 15 companion map/glossary terms across 5 themes (`companionTerms.ts`), diacritic search normalization, verdict classification, and contrast utilities (`vedicData.ts`).
- `src/hooks/` — Single-responsibility React hooks (`useReducedMotion`, `useScrollProgress`, `useAudioAvailability`).
- `src/components/graphics/` — Procedural geometric SVG motifs (`ConceptMotif`), `EtymologyTree`, and image-slot `ArchivalPlate` with automatic SVG fallback.
- `src/components/concept/` — Palm-leaf `VerseStrip`, accessible `ThenNowSlider`, `MythFactSection`, and PNG `ShareCardModal`.
- `src/components/timeline/` & `src/components/explorer/` — Feathered-edge `TimelineChart` and interactive SVG `ConceptGraph`.
- `public/images/concepts/` — Concept archival PNG plates (`rta.png` through `manas.png`).
- `public/favicon.svg` — Geometric SVG favicon linked in `index.html`.

---

## Local Setup & Testing

```bash
# 1. Install dependencies
npm install

# 2. Start local development server (http://localhost:3000)
npm run dev

# 3. Typecheck and run Vitest + React Testing Library suite
npm run lint
npm test

# 4. Build production bundle (configured for /vedic-guide/ base path)
npm run build
```

---

## GitHub Pages Deployment

Automated deployment is configured in `.github/workflows/deploy.yml` on every push to `main`:
1. Installs dependencies, runs `npm run lint` (`tsc --noEmit`), executes `npm test` (`vitest run`), and runs `npm run build`.
2. Builds with `base: '/vedic-guide/'` in `vite.config.ts` and generates `dist/404.html` for deep-link SPA routing.
3. Publishes `dist/` via `actions/deploy-pages@v4`.
