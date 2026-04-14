# Booklett

A premium, responsive single-page application for discoverizing and searching books using the Open Library API. Built for the Frontend Developer Intern Assignment 2.

## Live Demo

[Add your Vercel URL here after deployment]

## GitHub Repository

[Add your GitHub repo URL here]

---

## Features

- **Booklett Branding**: A clean, professional identity for a modern book discovery platform.
- **Dynamic Search**: High-performance search with 500ms debounce to optimize API calls.
- **Smart Discovery**:
  - **Category Browsing**: Dedicated filters for Fiction, History, Poetry, etc.
  - **Featured Hero**: Real-time book recommendation featured at the top.
  - **Best Sellers**: A curated module for exploring top-rated books across genres.
- **Layout Toggle**: Seamlessly switch between **Grid View** (visual-rich) and **List View** (data-dense).
- **Enriched Details**:
  - **Brief Descriptions**: List view exposes snippets of the book's first sentence.
  - **Live Ratings**: Real-time average ratings and review counts integrated from Open Library.
- **Responsive Excellence**: Tailored experiences for Mobile, Tablet, and Desktop.
- **Modal View**: immersive details modal with direct external links to Open Library.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI component framework |
| Vite | Modern dev server and build tool |
| Tailwind CSS | Utility-first styling & design system |
| Open Library API | Data source for search and discovery |
| Vercel | Production deployment |

---

## Getting Started

### Prerequisites
- Node.js v18+
- npm v8+

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/subhash-jha/booklett.git
cd booklett

# 2. Install dependencies
npm install

# 3. Start development
npm run dev
```

---

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Top navigation with About link
│   ├── SearchBar.jsx       # Stretched, responsive search bar
│   ├── Hero.jsx            # Featured book recommendation section
│   ├── CategorySection.jsx # Genre quick-filters
│   ├── SectionHead.jsx     # Reusable headers with children support
│   ├── BookGrid.jsx        # Polymorphic grid/list container
│   ├── BookCard.jsx        # Data-rich book card (Title, Rating, Desc)
│   ├── BookModal.jsx       # Immersive detail overlay
│   ├── BestSellerSection.jsx # Curated sidebar-driven discovery
│   ├── LoadingSpinner.jsx  # Polished loading state
│   └── ErrorMessage.jsx    # Robust error handling with retry
├── App.jsx                 # Central state (Books, Genre, ViewMode)
├── main.jsx                # Entry point
└── index.css               # Global design tokens and utilities
```

---

## API & Data

**Open Library Search API** — `https://openlibrary.org/search.json`
- Fields Used: `key`, `title`, `author_name`, `cover_i`, `ratings_average`, `ratings_count`, `first_sentence`.

---

## Key Architectural Decisions

### Modular UI Pattern
Every design element (Grid, Sections, Categories) is decoupled into its own component. This allows for independent testing and easy styling updates via Tailwind.

### State-Driven Layout
The application maintains a `viewMode` state. Switching layouts doesn't re-fetch data; it simply re-renders components using different CSS-driven templates, resulting in instant feedback.

### Responsive Logic
Used Tailwind's responsive breakpoints (`sm`, `md`, `lg`) to ensure that the search results grid scales from 2 to 6 columns, while the List view remains readable on all screens.

---

## Built By
**Subhash Jha** — Frontend Developer Intern Candidate
