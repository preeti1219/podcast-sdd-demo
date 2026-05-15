---
description: "Task list for Podcast Website feature implementation"
---

# Tasks: Podcast Website

**Input**: Design documents from `/specs/001-podcast-website/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/ui-contract.md

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Establish the Angular monorepo frontend application foundation and static data model.

- [X] T001 Create frontend Angular app root in frontend/src/, including `frontend/src/app/app.component.ts`, `frontend/src/app/app.component.html`, and `frontend/src/app/app.component.scss`
- [X] T002 Create Angular configuration files in `frontend/package.json`, `frontend/tsconfig.json`, and `frontend/angular.json`
- [X] T003 Create Angular router configuration in `frontend/src/app/app.routes.ts` and wire the base application routes
- [X] T004 [P] Create static mocked data files in `frontend/src/assets/data/episodes.ts`, `frontend/src/assets/data/faqs.ts`, and `frontend/src/assets/data/host.ts`
- [X] T005 [P] Create typed shared models in `frontend/src/app/shared/models/episode.model.ts`, `frontend/src/app/shared/models/faq-item.model.ts`, and `frontend/src/app/shared/models/host-profile.model.ts`
- [X] T006 [P] Create mock data service in `frontend/src/app/shared/services/mock-data.service.ts` to load episodes, FAQ items, and host profile data
- [X] T007 [P] Create shared EpisodeCardComponent in `frontend/src/app/shared/components/episode-card/episode-card.component.ts`, `frontend/src/app/shared/components/episode-card/episode-card.component.html`, and `frontend/src/app/shared/components/episode-card/episode-card.component.scss`
- [X] T008 [P] Create shared EpisodeModalComponent in `frontend/src/app/shared/components/episode-modal/episode-modal.component.ts`, `frontend/src/app/shared/components/episode-modal/episode-modal.component.html`, and `frontend/src/app/shared/components/episode-modal/episode-modal.component.scss`
- [X] T009 [P] Create shared FaqAccordionComponent in `frontend/src/app/shared/components/faq-accordion/faq-accordion.component.ts`, `frontend/src/app/shared/components/faq-accordion/faq-accordion.component.html`, and `frontend/src/app/shared/components/faq-accordion/faq-accordion.component.scss`
- [X] T010 [P] Create reusable feature card component in `frontend/src/app/shared/components/feature-card/feature-card.component.ts`, `frontend/src/app/shared/components/feature-card/feature-card.component.html`, and `frontend/src/app/shared/components/feature-card/feature-card.component.scss`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Complete the shared routing and page scaffolding required by all stories.

- [X] T011 Create landing page scaffolding in `frontend/src/app/pages/landing/landing-page.component.ts`, `frontend/src/app/pages/landing/landing-page.component.html`, and `frontend/src/app/pages/landing/landing-page.component.scss`
- [X] T012 Create episodes page scaffolding in `frontend/src/app/pages/episodes/episodes-page.component.ts`, `frontend/src/app/pages/episodes/episodes-page.component.html`, and `frontend/src/app/pages/episodes/episodes-page.component.scss`
- [X] T013 Create about page scaffolding in `frontend/src/app/pages/about/about-page.component.ts`, `frontend/src/app/pages/about/about-page.component.html`, and `frontend/src/app/pages/about/about-page.component.scss`
- [X] T014 Create FAQ page scaffolding in `frontend/src/app/pages/faq/faq-page.component.ts`, `frontend/src/app/pages/faq/faq-page.component.html`, and `frontend/src/app/pages/faq/faq-page.component.scss`
- [X] T015 Register routes for `/`, `/episodes`, `/about`, and `/faq` in `frontend/src/app/app.routes.ts`
- [X] T016 Add global dark glassmorphism styling foundation in `frontend/src/styles.scss` and `frontend/src/app/app.component.scss`

---

## Phase 3: User Story 1 - View Landing Page (Priority: P1) 🎯 MVP

**Goal**: Deliver the landing page with a featured hero episode and recommended episode list.

**Independent Test**: Navigate to `/`; verify the featured hero section and recommended episode section render with mock data.

- [X] T017 [US1] Implement featured episode hero section in `frontend/src/app/pages/landing/landing-page.component.html` and `frontend/src/app/pages/landing/landing-page.component.ts`
- [X] T018 [US1] Implement recommended episodes section using EpisodeCardComponent in `frontend/src/app/pages/landing/landing-page.component.html` and `frontend/src/app/pages/landing/landing-page.component.ts`
- [X] T019 [US1] Style landing page hero and recommended sections with responsive dark glassmorphism SCSS in `frontend/src/app/pages/landing/landing-page.component.scss`
- [X] T020 [US1] Connect landing page to mock data service in `frontend/src/app/pages/landing/landing-page.component.ts`

---

## Phase 4: User Story 2 - Browse Episodes (Priority: P2)

**Goal**: Deliver the episodes page with 20 mocked episode cards and a detail modal.

**Independent Test**: Navigate to `/episodes`; verify 20 episode cards display and clicking a card opens the modal.

- [X] T021 [US2] Implement episodes page list rendering for 20 mocked episodes in `frontend/src/app/pages/episodes/episodes-page.component.html` and `frontend/src/app/pages/episodes/episodes-page.component.ts`
- [X] T022 [US2] Implement episode selection behavior and modal open/close in `frontend/src/app/pages/episodes/episodes-page.component.ts`
- [X] T023 [US2] Implement EpisodeModalComponent detail content and close behavior in `frontend/src/app/shared/components/episode-modal/episode-modal.component.ts` and `frontend/src/app/shared/components/episode-modal/episode-modal.component.html`
- [X] T024 [US2] Style the episodes page grid and modal with responsive glassmorphism design in `frontend/src/app/pages/episodes/episodes-page.component.scss` and `frontend/src/app/shared/components/episode-modal/episode-modal.component.scss`

---

## Phase 5: User Story 3 - Learn About Podcast (Priority: P3)

**Goal**: Deliver the about page with podcast description and host information.

**Independent Test**: Navigate to `/about`; verify podcast summary and host profile display.

- [X] T025 [US3] Implement the podcast description section in `frontend/src/app/pages/about/about-page.component.html` and `frontend/src/app/pages/about/about-page.component.ts`
- [X] T026 [US3] Implement the host profile section in `frontend/src/app/pages/about/about-page.component.html` and `frontend/src/app/pages/about/about-page.component.ts`
- [X] T027 [US3] Style the About page with responsive dark glassmorphism layout in `frontend/src/app/pages/about/about-page.component.scss`

---

## Phase 6: User Story 4 - Access FAQs (Priority: P3)

**Goal**: Deliver the FAQ page with keyboard-accessible accordion style FAQs.

**Independent Test**: Navigate to `/faq`; verify accordion items expand/collapse and keyboard navigation works.

- [X] T028 [US3] Implement FAQ list rendering and accordion container in `frontend/src/app/pages/faq/faq-page.component.html` and `frontend/src/app/pages/faq/faq-page.component.ts`
- [X] T029 [US3] Implement FaqAccordionComponent toggle behavior and ARIA support in `frontend/src/app/shared/components/faq-accordion/faq-accordion.component.ts` and `frontend/src/app/shared/components/faq-accordion/faq-accordion.component.html`
- [X] T030 [US3] Style the FAQ page and accordion with responsive glassmorphism components in `frontend/src/app/pages/faq/faq-page.component.scss` and `frontend/src/app/shared/components/faq-accordion/faq-accordion.component.scss`

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Finalize design, accessibility, and integration across all pages.

- [X] T031 [P] Ensure app navigation and route transitions work across `frontend/src/app/app.component.html`, `frontend/src/app/app.component.ts`, and `frontend/src/app/app.routes.ts`
- [X] T032 [P] Confirm all shared components and pages use consistent dark glassmorphism styling in `frontend/src/styles.scss` and component SCSS files
- [X] T033 [P] Verify static mock data loads correctly from `frontend/src/assets/data` and is consumed by `frontend/src/app/shared/services/mock-data.service.ts`
- [X] T034 [P] Validate responsive layout at mobile widths in `frontend/src/app/app.component.scss` and all page SCSS files
- [X] T035 [P] Review accessibility of modal and accordion interactions in `frontend/src/app/shared/components/episode-modal/episode-modal.component.ts`, `frontend/src/app/shared/components/faq-accordion/faq-accordion.component.ts`, and page templates

---

## Dependencies & Execution Order

- **Setup (Phase 1)**: Foundation for the app; tasks may start immediately.
- **Foundational (Phase 2)**: Blocks all user stories until app shell, routing, and shared data structure are in place.
- **User Story 1 (P1)**: Primary MVP; can start after Phase 2.
- **User Story 2 (P2)**: Can start after Phase 2 and should remain independently testable.
- **User Story 3 and 4 (P3)**: Can start after Phase 2; they are independent from each other and from earlier stories.
- **Polish (Phase 7)**: Final cross-cutting quality and accessibility work after all stories are functional.

### Parallel Opportunities

- Tasks T004, T005, T006, T007, T008, T009, and T010 can run in parallel because they create separate shared files.
- User story implementation tasks for different stories can be executed in parallel once foundational work completes.
- Polish tasks T031–T035 can run in parallel across styling, data validation, and accessibility reviews.

## Implementation Strategy

- MVP scope is User Story 1: Landing page with featured and recommended episodes.
- Deliver foundational app structure before any story-specific UI.
- Implement each story as an independently testable page.
- Use Phase 7 to ensure consistency, accessibility, and responsive polish across the entire app.

