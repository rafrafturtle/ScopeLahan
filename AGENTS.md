# ScopeLahan

Read the implementation, README, and docs before editing. Preserve unrelated work. This project is being built in milestones for a complete university presentation; do not call it an MVP.

## Product and boundaries

Indonesian educational web game for university students learning wetland interpretation from satellite imagery. Laptop first, responsive on mobile. All product copy must be natural Indonesian. No invented users, scores, progress, scientific evidence, institutions, or gameplay.

Current milestone includes the application shell, home, three learning materials, investigation introduction, references, and 404. Interactive cases and authentication are not implemented. Do not deploy, push, provision services, or require credentials without a new user instruction.

## Stack and commands

React, TypeScript, Vite, React Router, plain CSS, Lucide SVG icons, npm lockfile. Node >=22.12.0. TypeScript stays in the 6.0 series while the installed typescript-eslint requires <6.1.0. No Supabase SDK until a feature requires it. No custom server, ORM, state framework, UI framework, or paid APIs without a concrete requirement.

- `npm ci`: install exact dependencies.
- `npm run dev`: local Vite development server.
- `npm run lint`: ESLint, zero warnings.
- `npm run typecheck`: TypeScript.
- `npm test`: render actual routes, follow internal links, test unknown-route recovery.
- `npm run build`: typecheck and production build.
- `npm run preview`: local production preview.

## Conventions

Keep feature data typed and separate from presentation (`src/features/materials/content.ts`). Reuse existing structure; avoid speculative service layers. Use semantic HTML, meaningful link destinations, and accessible controls. Test new nontrivial behavior with meaningful tests. Inspect callers before changing shared behavior. Keep comments that explain existing decisions.

## Visual and interaction rules

Environmental detective field notebook: brown sidebar, cream reading surfaces, green actions, restrained brass. Actual palette lives in `src/tokens.css` in OKLCH. Serif editorial headings with system sans body; no remote fonts. Use sections and rules instead of repetitive card grids. Original SVG mark combines observation and wetland cues.

Visible keyboard focus, hover/active/disabled semantics, 44px interaction targets, reduced motion, safe-area padding, readable line length, reserved image space. Mobile navigation is an inline disclosure, not a modal; announce expanded state, close on Escape and route changes. Focus the new page heading after client navigation. No dark mode yet. Never alter satellite colors, proportions, or apply filters. Label schematics explicitly; never use generated imagery as scientific evidence.

## Scientific boundaries

Read `docs/CONTENT_SOURCES.md` before changing claims. Distinguish observation, inference, and verified classification. Verify substantive additions using authoritative sources. Record partial verification honestly. Candidate categories and Indonesian coverage are provisional.

Future selection is drag-created rectangles only, with touch and keyboard alternatives. Location and classification are separate. Initial configurable IoU threshold is 0.50; a fully correct response requires both. Test threshold against real imagery, especially curved/elongated objects. Score weighting remains open. No optimistic correctness updates.

## Verification

Run lint, typecheck, tests, build, and preview. Check all routes including direct loads, invalid slugs, material links, mobile navigation (button, Escape, state reset), and keyboard focus. When browser tooling is available inspect desktop and 375px mobile, contrast, overflow, and reading layout. Document exact results and unavailable checks in `docs/PROJECT_STATUS.md`. Update decisions and sources when scope changes. Never claim a check passed without running it.
