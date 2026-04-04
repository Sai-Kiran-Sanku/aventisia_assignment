# Aventisia Assignment

A React + Vite frontend assignment for a workspace-style dashboard interface. The project includes a top navigation bar, a left sidebar, a knowledge base listing screen, and a right-side "Create Knowledge Base" panel.

## Features

- Custom header with brand logo, workspace switcher, centered search, notifications, and profile badge
- Sidebar navigation with grouped sections and active-state styling
- Knowledge Base page with search, card grid, row controls, pagination, and action menus
- Right-side Create KB panel with vertically stacked form fields and bottom-right action button
- Tailwind CSS styling with updated professional typography

## Tech Stack

- React 19
- Vite
- React Router
- Tailwind CSS v4
- Heroicons

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Preview the production build:

```bash
npm run preview
```

## Project Structure

```text
src/
  components/
    knowledge-base/
      KBGrid.tsx
      KnowledgeBase.tsx
    layout/
      Header.tsx
      SideBar.tsx
    modals/
      CreateKB.tsx
  App.jsx
  index.css
  main.jsx
```

## Notes

- The Knowledge Base data is currently mocked for UI demonstration.
- The Create KB form is presentational and does not yet submit to a backend.
- Routing is set up for the dashboard home page and the knowledge base page.
