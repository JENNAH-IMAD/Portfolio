# Jennah Imad - Portfolio

A bilingual personal portfolio built with React 18, Vite, Tailwind CSS, and i18next.

Live site: https://jennah-imad.github.io/Portfolio/

---

## Features

- Internationalization (i18n) with i18next + react-i18next (FR default, EN)
- Language switcher in the navbar with localStorage persistence
- SEO meta tags updated dynamically on language change
- Responsive navigation with keyboard support
- CSS title reveal that respects reduced-motion preferences
- Downloadable PDF résumé

---

## Projects Showcased

- IT Equipment Management System - Spring Boot, React.js, SQL Server
  GitHub: https://github.com/JENNAH-IMAD/Application-web-de-gestion-des-demandes-des-equipements

- DevOps Maturity Assessment - Spring, Angular, MySQL, Chart.js
  GitHub: https://github.com/JENNAH-IMAD/Application-web-de-gestion-des-demandes-des-equipements

- Portfolio - React.js, Vite, Tailwind CSS, i18next
  GitHub: https://github.com/JENNAH-IMAD/Portfolio | Live: https://jennah-imad.github.io/Portfolio/

- Insect Detection App - Flutter, Python, TensorFlow, CNN
  GitHub: https://github.com/JENNAH-IMAD/Insect-detector

- Meeting Planner - Room booking dashboard with real-time conflict detection, interactive calendar, admin controls, dark/light modes; Spring, React.js, MySQL
  GitHub: https://github.com/JENNAH-IMAD/Meeting-Planner | Live: https://meeting-planner-ten.vercel.app/

- Kechmara Online Boutique - Online boutique brand website showcasing products and collections; React.js, Tailwind CSS, Framer Motion
  GitHub: https://github.com/JENNAH-IMAD/kechmara | Live: https://kechmara.vercel.app/

- TeamTalk - Enterprise communication platform with chat, audio/video calls, file sharing, team management; ASP.NET Core, React.js, Tailwind CSS, PostgreSQL
  GitHub: https://github.com/JENNAH-IMAD/Team-Talk | Live: https://teamt.vercel.app

---

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React 18, Tailwind CSS 3 |
| Animation | CSS |
| i18n | i18next, react-i18next, i18next-browser-languagedetector |
| Build | Vite |
| Icons | React Icons |
| Utilities | prop-types |
| Deployment | GitHub Pages (gh-pages) |

---

## Getting Started

```bash
# Clone
git clone https://github.com/JENNAH-IMAD/Portfolio.git
cd Portfolio

# Install dependencies
npm install

# Start dev server
npm run dev
```

Available at http://localhost:5173/Portfolio

---

## Scripts

| Command | Description |
|---|---|
| npm run dev | Start development server |
| npm run build | Production build |
| npm run preview | Preview production build locally |
| npm run lint | Run ESLint |
| npm run deploy | Build and deploy to GitHub Pages |

---

## Project Structure

```
src/
|-- assets/              # Images, PDF resume, logos
|   |-- projects/        # Project & certification screenshots
|-- constants/           # Project, certificate, and contact metadata
|-- locales/             # i18n translations (fr/en)
|-- i18n.js              # i18n configuration
|-- App.jsx
|-- main.jsx
|-- index.css
```

---

## Internationalization (i18n)

- Default language: French
- Secondary language: English
- Language switcher stored in localStorage

Translation files:
- src/locales/fr/translation.json
- src/locales/en/translation.json

---

## Deployment

```bash
npm run deploy
```

Runs `vite build` then publishes `dist/` to the `gh-pages` branch.

---

## License

MIT



