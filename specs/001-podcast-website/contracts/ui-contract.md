# UI Contract: Podcast Website

## Pages and Routes

- `/` — Landing page
  - Must render a featured episode hero section.
  - Must render a recommended episodes section with multiple episode cards.

- `/episodes` — Episodes page
  - Must display 20 mocked episodes in a responsive card grid.
  - Must open an accessible modal with episode details when a card is clicked.

- `/about` — About page
  - Must show podcast description.
  - Must show host information with name, role, bio, and photo.

- `/faq` — FAQ page
  - Must list FAQ items in an accordion.
  - Must allow expansion and collapse of individual FAQ answers.

## Component Contracts

### EpisodeCardComponent

- Inputs:
  - `episode: Episode`
- Behavior:
  - Renders title, publish date, duration, and summary.
  - Emits selection event when clicked.

### EpisodeModalComponent

- Inputs:
  - `episode: Episode`
  - `isOpen: boolean`
- Outputs:
  - `close` event when the modal is dismissed.
- Behavior:
  - Displays extended episode details and retains focus inside the modal.

### FaqAccordionComponent

- Inputs:
  - `items: FAQItem[]`
- Behavior:
  - Renders each item as an accordion entry.
  - Toggles expansion on click.
  - Supports keyboard navigation and ARIA attributes.

## Data Contracts

### Episode

- `id: string`
- `title: string`
- `description: string`
- `publishDate: string`
- `duration: string`
- `coverImage: string`
- `host: string`
- `featured: boolean`
- `recommended: boolean`
- `details: string`
- `tags: string[]`

### FAQItem

- `question: string`
- `answer: string`
- `expanded?: boolean`

### HostProfile

- `name: string`
- `role: string`
- `bio: string`
- `photo: string`
- `socialLinks?: { label: string; url: string }[]`

## Accessibility Requirements

- All interactive components must be keyboard operable.
- Modal must trap focus and provide a visible close control.
- Accordion panels must use semantic markup and ARIA roles/states.
- Color contrast must support the dark glassmorphism theme.
