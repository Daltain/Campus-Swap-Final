# CampusSwap Frontend - Agent Instructions

## Overview

React 19 + Vite 8 + Tailwind CSS 4 frontend for CampusSwap marketplace.

## Structure

```
src/
├── main.jsx              # Entry point, BrowserRouter
├── App.jsx               # Routes and layout
├── index.css             # Tailwind imports
├── data/
│   └── products.js       # Sample data (fallback)
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── CategoryCard.jsx
│   ├── ProductCard.jsx
│   ├── FeaturedProducts.jsx
│   ├── HowItWorks.jsx
│   ├── Features.jsx
│   ├── CtaBand.jsx
│   ├── SectionHeading.jsx
│   ├── Icons.jsx
│   └── Footer.jsx
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Contact.jsx
│   └── NotFound.jsx
└── utils/
    ├── format.js
    └── scroll.js
```

## Commands

```bash
npm install       # Install dependencies
npm run dev       # Start dev server (port 5173)
npm run build     # Production build to dist/
npm run preview   # Preview production build
npm run lint      # Run Oxlint
```

## API Integration

Frontend calls backend at `http://localhost:5000/api/v1/` via axios.
API base URL configured in components/pages that make requests.

## Styling

- Tailwind CSS 4 (utility classes only)
- No custom CSS files except `index.css` for Tailwind imports
- Responsive design with mobile-first approach

## Guidelines

- Use functional components with hooks
- Keep components small and focused
- Use `useState` for local state, props for passing data
- Prefer editing existing components over creating new ones
- Follow existing naming conventions (PascalCase for components)