# Step 15 — Quality Assurance Report

Date: 24 November 2026

## Checks completed

| Check | Result | Notes |
|---|---|---|
| JavaScript / JSX syntax transpilation | PASS | 15 source modules transpiled with zero syntax diagnostics |
| Relative import resolution | PASS | No unresolved local imports |
| TypeScript / TSX source scan | PASS | No `.ts` or `.tsx` files found |
| CSS structural check | PASS | Curly-brace balance is zero; no premature closing braces |
| Static navigation anchors | PASS | Home, About, Work, Skills, Journey and Contact targets exist |
| Static hash links | PASS | No unresolved static hash links found |
| Package scripts | PASS | `dev`, `build`, and `preview` are defined |
| Unused animation dependency | CLEANED | Removed `motion`, which is not imported by the source |
| Production Vite build | NOT RUN | `npm install --no-audit --no-fund` timed out in this environment |
| Browser visual / interaction testing | NOT RUN | Requires installed dependencies and a browser session |
| Lighthouse / real-device testing | NOT RUN | Must be completed after local build/deployment |

## Required before deployment

1. Run `npm install`.
2. Run `npm run build` and resolve any build errors.
3. Run `npm run preview` and inspect all sections.
4. Test mobile navigation, project switching, case-study tabs and contact links.
5. Check keyboard-only navigation and reduced-motion behaviour.
6. Replace pending project visuals with genuine screenshots and verify all project claims.
7. Confirm the GitHub URL and all external links.
8. Run Lighthouse or equivalent checks for accessibility, performance, SEO and best practices.

## Scope and honesty

This report records static source checks only. It does not claim a successful Vite build, browser QA, Lighthouse score, deployment or real-device test.


## Step 16 — Project adventure board update

- Replaced the carousel/card-grid project navigation with a winding, continuous adventure-board path.
- Added four selectable raised checkpoints using the existing project cover artwork.
- Added a small player marker at Project 04 with a subtle idle animation.
- Continued the route beyond Project 04 to a “Next Level” marker; intentionally no finish line.
- Preserved the existing project detail/case-study content and all non-Projects sections.
- Added mobile vertical path layout, keyboard-accessible buttons, and reduced-motion handling.
- Static validation: 15 JavaScript/JSX modules parsed/transpiled with zero syntax diagnostics; CSS brace balance passed.
- Production build remains unverified because dependency installation timed out in this environment. Run `npm install` then `npm run build` locally.
