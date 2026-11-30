# AMRITH S S — Portfolio

A personal portfolio built with **React, JavaScript, JSX, Vite and custom CSS**.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The production build must complete successfully before deployment.

## Project structure

```text
src/
  app/
    App.jsx
  components/
    HeroWorkspace.jsx
    projects/
      ProjectArtwork.jsx
      ProjectCard.jsx
      ProjectMediaGallery.jsx
  data/
    portfolio.js
    projects.js
    skills.js
  sections/
    AboutSection.jsx
    ProjectsSection.jsx
    SkillsSection.jsx
    JourneySection.jsx
  styles/
    global.css
public/
  favicon.svg
  projects/
```

## Current experience

- Editorial-style hero with an interactive CSS 3D workspace scene.
- About section immediately after the hero.
- Four-project showcase with selectable cards and previous/next controls.
- Interactive case-study tabs for challenge, approach, contribution and learnings.
- Screenshot-ready project galleries that distinguish genuine product captures from decorative portfolio artwork.
- Selectable skill categories and a step-based learning journey.
- Contact links for LinkedIn, email and GitHub.
- Responsive navigation and layouts for desktop, tablet and mobile.
- Keyboard focus styles and reduced-motion support.

## Content accuracy

The project list and some technology details are based on information supplied by the portfolio owner. Before public launch, review each case study against its actual source code and current running application.

Do not publish invented performance metrics, screenshots, repository URLs, demo URLs or achievements. Genuine screenshots can be added under `public/projects/`; see `public/projects/README.txt` for the data format.

## Contact details currently configured

- Email: `amrithsaravanan.s@gmail.com`
- LinkedIn: `https://www.linkedin.com/in/amrith-ss/`
- GitHub: `https://github.com/amrithsaravanan`

Confirm the public GitHub profile URL before launch if the handle differs.

## Quality assurance status

The JavaScript/JSX syntax transpilation, relative-import resolution, CSS brace balance and static navigation-anchor checks have passed.

A Vite production build and browser-based visual test have **not** been completed in this environment because dependency installation timed out. Run `npm install` and `npm run build` on a network-enabled machine, then check the site in current desktop and mobile browsers before deployment.


## Step 16 — Project adventure board

The Projects showcase now uses a continuous winding board-game path instead of the previous carousel and four-card grid. The four existing project artworks are presented as selectable raised checkpoints. The player marker stands at checkpoint 04, while the route continues toward a non-terminal “Next Level” marker (there is no finish line).

The board includes responsive mobile stacking, keyboard-accessible checkpoint buttons, selected-platform lift feedback, a subtle player idle animation, and a moving directional route accent. Selecting a checkpoint updates the existing project detail and case-study content below the board. Other portfolio sections and the existing visual identity are preserved.

Validation: all 15 JavaScript/JSX source modules passed TypeScript parser/transpilation syntax checks; CSS brace balance passed. A production Vite build could not be run because `npm install --no-audit --no-fund` timed out in this environment. Run `npm install` and `npm run build` locally to complete production verification.


## Step 17 — Live project links

Added the four user-provided deployed domains as live demo links in the matching project case studies:
- What Can I Cook? — https://whatcanicook.amrith.engineer
- Rural Health Guide — https://ruralhealthguide.amrith.engineer
- Movie Recommender System — https://movie.amrith.engineer
- Cyberbullying Message Detection (SafeSpeak) — https://safespeak.amrith.engineer

Removed the “add real product screenshots” / visual-pending gallery section and its unused component. The project showcase now directs visitors to the live applications. The existing project cover artwork remains as portfolio illustration, not represented as a real app screenshot.

Suggested remaining portfolio updates are documented in `PORTFOLIO_CONTENT_TODO.md`.


## Step 18 — Project board order

Reordered the four board checkpoints and case-study navigation to the requested sequence:
01 SafeSpeak / Cyberbullying Message Detection → 02 Movie Recommender System → 03 Rural Health Guide → 04 What Can I Cook?
The player marker remains at the fourth (last) checkpoint, What Can I Cook?, and the route continues toward Next Level.


## Step 19 — smooth scrolling and motion polish

- Added eased, requestAnimationFrame-based anchor scrolling for the main navigation, hero calls to action, wordmark and back-to-top link.
- Navigation pill active/hover states now transition with a softer easing curve, subtle lift and restrained shadow.
- Smoothed section reveal movement, project checkpoint lift and common button/tab transitions.
- Preserved reduced-motion support: users who request reduced motion receive immediate scrolling and disabled decorative transitions.
- No changes to project content, order, domains or the visual identity.


## Step 20 — Project case-study descriptions
- Rewrote the four project summaries and case-study sections with clearer problem, approach, contribution, technology and learning details.
- Removed public-facing verification placeholders and hid the technology-stack block when no stack has been confirmed.
- Kept Rural Health Guide's stack and unconfirmed feature details out rather than inventing them.
