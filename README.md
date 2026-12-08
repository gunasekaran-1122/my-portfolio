# My Portfolio 🚀

A personal portfolio website built by me, **Guna Sekaran R**, to showcase my skills, projects, and journey as a developer.

This project is part of my learning journey in web development. I built it to apply what I've learned, explore modern frontend technologies, and create a place to present my work.

## 🌐 Live Website

<!-- Replace this URL with your deployed Vercel link once it is live. -->

[**Visit My Portfolio →**](https://my-portfolio-vert-seven-98.vercel.app)

## ✨ Features

- **Home** — An animated hero with a cut-out portrait, availability badge and a one-click résumé download.
- **About** — A short introduction about me, with experience and education cards.
- **Experience** — A timeline of my professional experience and the tools I work with.
- **Skills** — My technical arsenal across backend development, databases & security, and frontend, AI & tools.
- **Projects** — Featured projects with real screenshot covers, tech stacks and GitHub links.
- **GitHub** — A call-to-action banner pointing to my repositories.
- **Contact** — Email, GitHub, LinkedIn and phone cards for getting in touch.
- **Design details** — Dark purple theme, scroll-reveal animations, film grain, a custom cursor and a fully responsive layout.

## 🛠️ Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- Tailwind CSS
- Vite
- Framer Motion
- Lucide React
- Git & GitHub

## 💻 Run Locally

Requires **Node.js 18+**.

```bash
npm install     # install dependencies
npm run dev     # start dev server at http://127.0.0.1:5173
npm run build   # production build in /dist
npm run preview # preview the production build
```

**Deployment:** the site is built for **Vercel** — framework preset "Vite", build command `npm run build`, output directory `dist`.

## ✏️ Customising

- **All text and links** live in `src/data/content.js` — name, role, about copy, experience, skills, projects, contact cards and footer.
- **Résumé** — replace `public/resume.pdf` with a new PDF (same file name); the hero download button always serves the latest file.
- **Hero photo** — `public/profile.webp` (preferred) with `public/profile.png` as fallback.
- **Project covers** — replace `public/projects/*.webp` / `.jpg` keeping the same names (2.1:1 ratio).
- **Accent colour** — the purple palette is defined in `tailwind.config.js` and the CSS variables at the top of `src/index.css`.

## 🎯 Purpose

This portfolio represents my learning, creativity, and progress as a developer. It is a project I built to gain practical experience, improve my frontend development skills, and showcase what I can create.

I'm continuously learning and looking forward to improving it as I grow as a developer.

## © Copyright

**Built and designed by Guna Sekaran R.**

© 2026 Guna Sekaran R. All rights reserved.

Thanks for visiting my portfolio and checking out my work!
