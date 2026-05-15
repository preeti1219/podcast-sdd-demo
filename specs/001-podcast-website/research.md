# Research: Podcast Website

## Decision 1: Angular 19+ Standalone SPA

- Decision: Build the application in Angular 19+ using standalone components and Angular Router.
- Rationale: This matches the requested tech stack, enables modern Angular architecture, and avoids NgModule boilerplate.
- Alternatives considered: Using NgModules for legacy compatibility (rejected because the requirement explicitly favors standalone components) and using another frontend framework (rejected because the specification demands Angular).

## Decision 2: Static mocked data files

- Decision: Store episode, FAQ, and host data in static mocked files under `src/assets/data` and import typed mock data from `src/app/data`.
- Rationale: The feature explicitly forbids backend/API calls, so static data files are the simplest, most reliable approach for a demo website.
- Alternatives considered: In-memory data service only (less explicit) and runtime API mocking (rejected because it adds unnecessary complexity and violates the no-backend constraint).

## Decision 3: Dark glassmorphism UI with responsive layout

- Decision: Use SCSS-based theming with dark translucent cards, blurred background panels, and strong contrast typography.
- Rationale: Glassmorphism is the required visual direction and SCSS enables reusable design tokens and responsive breakpoints.
- Alternatives considered: Dark flat design without glass effects (rejected because it would not satisfy the design rule) and full UI library styling (rejected to preserve custom branding and lightweight implementation).

## Decision 4: Episodes page card grid + accessible modal

- Decision: Render 20 episodes in a responsive card grid and show details in an overlay modal with keyboard focus trapping and close controls.
- Rationale: A modal supports rich episode detail without leaving the page, while the card grid provides a visually engaging browse experience.
- Alternatives considered: Navigation to a separate detail page (rejected because the requirement specifically calls for a modal popup) and inline expansion within cards (rejected for lower visual clarity).

## Decision 5: FAQ accordion

- Decision: Implement a keyboard-navigable accordion for FAQ items.
- Rationale: Accordion interaction is the required UI pattern and it is accessible when built with semantic HTML and ARIA attributes.
- Alternatives considered: Simple FAQ list without expansion behavior (rejected because the requirement explicitly asks for accordion style).
