# Data Model: Podcast Website

## Entities

### Episode

- **Description**: Represents a podcast episode exposed in the landing and episodes pages.
- **Fields**:
  - `id: string` — unique identifier
  - `title: string` — episode title
  - `description: string` — episode summary
  - `publishDate: string` — fake publish date in ISO or display-friendly format
  - `duration: string` — duration text (e.g. "34 min")
  - `coverImage: string` — path or URL to cover artwork
  - `host: string` — host name or guest name snippet
  - `featured: boolean` — whether this episode is the landing hero
  - `recommended: boolean` — whether this episode appears in recommended section
  - `details: string` — extended description for the modal
  - `tags: string[]` — optional categories or topics

### FAQItem

- **Description**: Represents a question and answer pair shown in the FAQ accordion.
- **Fields**:
  - `question: string`
  - `answer: string`
  - `expanded?: boolean` — UI state hint for initial accordion state

### HostProfile

- **Description**: Represents the podcast host information shown on the About page.
- **Fields**:
  - `name: string`
  - `role: string`
  - `bio: string`
  - `photo: string`
  - `socialLinks?: { label: string; url: string }[]`

## Relationships

- The Landing page selects one `Episode` as the featured hero and displays a list of recommended `Episode` items.
- The Episodes page lists 20 `Episode` objects and opens a modal when an episode is selected.
- The About page uses a single `HostProfile` object for host details.
- The FAQ page renders a list of `FAQItem` objects.

## Validation Rules

- `id`, `title`, `description`, `publishDate`, `duration`, and `coverImage` are required for every `Episode`.
- Each `FAQItem` must have a non-empty `question` and `answer`.
- `HostProfile.name`, `role`, `bio`, and `photo` are required.
- `publishDate` should use a consistent display format for all mocked episodes.
- Card text and button labels must be accessible and descriptive.

## State Transitions

- Landing page: initial featured episode selection is static.
- Episodes page: `Episode` selection transitions to `modal open` and back to `modal closed`.
- FAQ page: accordion items transition between `collapsed` and `expanded` states.
