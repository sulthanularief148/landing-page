# Landing Page — Slack-Inspired UI Clone

**Live:** [landing-page-zeta-six-95.vercel.app](https://landing-page-zeta-six-95.vercel.app)

A responsive marketing landing page modelled on Slack's homepage, built with React 19, Vite 6 and Tailwind CSS 4. A front-end practice project focused on component structure, data-driven content and responsive layout.

> This is a learning project. It is not affiliated with or endorsed by Slack; brand names and logos belong to their owners and are used only for practice.

## What it includes

- **Responsive navbar** — desktop menu with search, sign-in and call-to-action buttons; a collapsible hamburger menu on mobile (lucide-react icons).
- **Hero section** — headline, description, call-to-action button and a "Sign up with Google" button wired with `@react-oauth/google` (client ID placeholder, see below).
- **Client logo strip** — logos rendered from a data array.
- **About section** — headline, description, video call-to-action and illustration.
- **Cookie consent card** — dismissible accept/reject banner.
- **Content-driven components** — all copy, links and images live in `src/constants/index.js`, so the page can be rebranded without touching component code.
- **Theme tokens** — colours defined once as CSS custom properties in `src/index.css`.

## Tech stack

| Layer | Technology |
| --- | --- |
| UI | React 19 (JavaScript, JSX) |
| Build tool | Vite 6 |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`), CSS variables |
| Icons | lucide-react |
| Auth widget | `@react-oauth/google` |
| Linting | ESLint 9 with React Hooks and React Refresh plugins |

## Project structure

```
src/
├── App.jsx              Renders the cookie banner and the home page
├── pages/Home.jsx       Page composition: Navbar → Hero → OurClients → About
├── components/          Navbar, Hero, OurClients, About, Button, CookieConsent (barrel export in index.js)
├── constants/index.js   All page content: links, buttons, headings, images
├── assets/              Logos and illustrations (barrel export in index.js)
└── index.css            Tailwind import and colour variables
```

## Getting started

```bash
git clone https://github.com/sulthanularief148/landing-page.git
cd landing-page
npm install
npm start
```

Vite prints the local URL (by default http://localhost:5173).

To make the Google sign-up button work, replace the `<your_client_id>` placeholder in `src/components/Hero.jsx` with an OAuth client ID from Google Cloud Console. The button currently only logs the response to the console.

## Available scripts

| Script | Command | Description |
| --- | --- | --- |
| `start` | `vite` | Start the dev server with hot reload |
| `build` | `vite build` | Production build into `dist/` |
| `preview` | `vite preview` | Preview the production build |
| `lint` | `eslint .` | Lint the project |

---

Built by Sulthanul Arief — WebFarm Technovate (https://webfarmtech.com) · https://arief.pro
