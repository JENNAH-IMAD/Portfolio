<div align="center">

# Portfolio — Jennah Imad

**Portfolio personnel bilingue (FR/EN) avec scène 3D, animations au défilement et présentation de mes projets**

[![Site en ligne](https://img.shields.io/badge/demo-jennah--imad.github.io%2FPortfolio-222?style=for-the-badge&logo=githubpages&logoColor=white)](https://jennah-imad.github.io/Portfolio/)

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-React_Three_Fiber-000000?logo=threedotjs&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3-88CE02?logo=greensock&logoColor=white)
![i18next](https://img.shields.io/badge/i18next-FR%20%2F%20EN-26A69A?logo=i18next&logoColor=white)

<br>

<img src="docs/screenshots/accueil.jpg" alt="Page d’accueil du portfolio" width="100%">

</div>

> Ce dépôt contient la première version de mon portfolio. La version actuelle est [ImFix](https://github.com/JENNAH-IMAD/ImFix).

---

## Sommaire

- [Aperçu](#aperçu)
- [Fonctionnalités](#fonctionnalités)
- [Stack technique](#stack-technique)
- [Installation et lancement](#installation-et-lancement)
- [Scripts disponibles](#scripts-disponibles)
- [Structure du projet](#structure-du-projet)
- [Traductions](#traductions)
- [Déploiement](#déploiement)
- [Auteur](#auteur)

---

## Aperçu

| À propos | Parcours |
| :---: | :---: |
| <img src="docs/screenshots/a-propos.jpg" alt="Section À propos" width="100%"> | <img src="docs/screenshots/parcours.jpg" alt="Frise chronologique du parcours" width="100%"> |
| **Expérience et compétences** | **Projets** |
| <img src="docs/screenshots/experiences.jpg" alt="Expériences et panneau de compétences" width="100%"> | <img src="docs/screenshots/projets.jpg" alt="Cartes des projets" width="100%"> |
| **Certifications** | **Contact** |
| <img src="docs/screenshots/certifications.jpg" alt="Carrousel des certifications" width="100%"> | <img src="docs/screenshots/contact.jpg" alt="Section contact" width="100%"> |

| Version anglaise | Mobile |
| :---: | :---: |
| <img src="docs/screenshots/accueil-en.jpg" alt="Version anglaise" width="100%"> | <img src="docs/screenshots/mobile.jpg" alt="Accueil sur mobile" width="45%"> |

---

## Fonctionnalités

### Sections

| Section | Contenu |
| --- | --- |
| **Accueil** | Fond 3D étoilé avec effet bloom, nom animé, rôle tapé en direct, téléchargement du CV |
| **À propos** | Parcours et formation, avec les technologies mises en évidence |
| **Technologies** | Grille d’icônes animées |
| **Parcours** | Frise 2020-2025, verticale sur mobile et horizontale sur ordinateur |
| **Expérience** | Cartes d’expérience et panneau de compétences qui reste visible au défilement |
| **Projets** | Cartes inclinables en 3D avec liens GitHub et démo |
| **Certifications** | Carrousel horizontal infini |
| **Contact** | Adresse, téléphone, email et LinkedIn |

### Interface

- Écran de chargement avec cascade de lettres en 3D.
- Défilement fluide avec Lenis synchronisé à GSAP ScrollTrigger (désactivé sur écran tactile).
- Curseur personnalisé (point et anneau) sur ordinateur.
- Bandes de texte défilantes et animations d’apparition sur chaque section.
- Design responsive pensé d’abord pour le mobile, avec prise en charge de `prefers-reduced-motion`.

### Langues et SEO

- Français par défaut et anglais, avec sélecteur dans la barre de navigation.
- Langue mémorisée dans le `localStorage` (`portfolio_lang`).
- Balises meta mises à jour à chaque changement de langue.

---

## Stack technique

| Domaine | Outils |
| --- | --- |
| Interface | React 18, Vite 5, Tailwind CSS 3, Framer Motion |
| Animations | GSAP 3, ScrollTrigger, Lenis, SplitType, React Type Animation |
| 3D | Three.js, React Three Fiber, @react-three/drei, @react-three/postprocessing |
| Traduction | i18next, react-i18next, i18next-browser-languagedetector |
| Icônes | React Icons |
| Qualité | ESLint 9 |
| Hébergement | GitHub Pages (`gh-pages`) |

---

## Installation et lancement

**Prérequis :** Node.js 18 ou plus récent et npm.

```bash
git clone https://github.com/JENNAH-IMAD/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Le site est disponible sur **http://localhost:5173/Portfolio**.

Pour tester la version de production :

```bash
npm run build
npm run preview
```

---

## Scripts disponibles

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement Vite |
| `npm run build` | Build de production dans `dist/` |
| `npm run preview` | Aperçu local du build |
| `npm run lint` | Analyse ESLint |
| `npm run deploy` | Build puis publication sur GitHub Pages |

---

## Structure du projet

```text
Portfolio/
├── public/              # CV téléchargeable
├── src/
│   ├── assets/          # Images, CV, captures des projets et certificats
│   ├── components/      # Un composant par section (Hero, About, Projects…)
│   ├── constants/       # Données des projets, expériences et liens
│   ├── hooks/           # useGSAP, useMagnetic, useSmoothScroll
│   ├── locales/         # Traductions fr/ et en/
│   ├── i18n.js          # Configuration i18next
│   ├── App.jsx
│   └── main.jsx
├── docs/screenshots/    # Captures utilisées dans ce README
├── tailwind.config.js
└── vite.config.js       # base: '/Portfolio'
```

---

## Traductions

Les textes se trouvent dans `src/locales/fr/translation.json` et `src/locales/en/translation.json`. Pour modifier un texte, mettez à jour la même clé dans les deux fichiers.

---

## Déploiement

```bash
npm run deploy
```

La commande lance `vite build` puis publie `dist/` sur la branche `gh-pages`. Le site est servi sur https://jennah-imad.github.io/Portfolio/.

---

## Auteur

**Imad Jennah** · Ingénieur logiciel full-stack

[GitHub](https://github.com/JENNAH-IMAD) · [LinkedIn](https://www.linkedin.com/in/imad-jennah/)

Licence MIT.
