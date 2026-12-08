# Portfolio — dark purple "cosmic" developer portfolio

A pixel-faithful rebuild of the reference portfolio video:

- fixed pill navigation with scroll-spy
- hero with cut-out photo stage, glow ring, orbiting platform and floating badge
- About + experience/education cards
- timeline experience section
- 3-card technical arsenal
- 2 project cards with real screenshot covers (CSS fallback built in)
- GitHub CTA, contact cards, direct-email block and footer
- scroll-reveal animations, hover glow, film grain and a mouse-style custom cursor

Built with **React 18 + Vite + Tailwind CSS + Framer Motion**.

---

## 1. Run it

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # production build in /dist
npm run preview  # preview the build
```

---

## 2. Make it yours

**Everything you need to change lives in one file:**

```
src/data/content.js
```

That single file holds your name, role, tagline, email, links, about copy,
experience, education, skills, projects, contact cards and footer text.
No component editing required.

A fill-in checklist of everything I need from you is in **`DETAILS.md`**.

> The optional scripts in `scripts/` (headless screenshots and a smoke test)
> need `npm i -D puppeteer-core` and a local Chrome install.

### Add or change your hero photo

1. Export a **transparent PNG** cut-out of yourself (remove the background —
   e.g. [remove.bg](https://www.remove.bg), Photopea, or Photoshop).
2. Save it as `public/profile.png` (tall portrait crop works best).
3. Optionally also save a WebP copy as `public/profile.webp` — the site tries
   the WebP first and falls back to the PNG. Both are already included.
4. Done. The glow ring, platform and floating badge sit behind/around it.

If both files are missing, the hero shows a glowing monogram avatar built from
your initials — so the site never looks broken.

### Change the accent colour

Colours are centralised in `tailwind.config.js` (`violet` palette) and the
CSS variables at the top of `src/index.css`. Swap the purple ramp for another
hue and the whole site follows.

### Turn off the custom cursor / grain

```js
// src/data/content.js
export const settings = {
  customCursor: true,  // set false to keep the normal OS cursor
  noise: true,         // set false to remove the film grain
};
```

### Update your résumé

The "Download Resume" button in the hero downloads `public/resume.pdf`.
To update it, simply replace that file with your new PDF (keep the name
`resume.pdf`) — no code changes are required. The saved file name is set by
`profile.resumeFileName` in `content.js`.

---

## 3. Project cards

Each project in `content.js` has:

| field | meaning |
| --- | --- |
| `index` | `"01"`, `"02"` … |
| `kind` | `"Team Project"` / `"Personal Project"` (card label) |
| `category` | category label (used when there is no screenshot cover) |
| `cover` | WebP screenshot path, e.g. `/projects/v2i.webp` |
| `coverFallback` | JPG fallback for browsers without WebP |
| `coverTitle` / `coverTagline` | CSS-cover text, used only if `cover` is empty |
| `title` / `subtitle` | card heading and sub-heading |
| `description` | 2–3 sentence summary |
| `tech` | array of technology chips |
| `github` / `live` | links (leave `""` to hide) |

**To swap a cover:** replace the pair in `public/projects/` (1200×571 px,
2.1:1 aspect) and keep the same file names — nothing else changes. Delete the
`cover` field to fall back to the generated CSS cover.

The first two are shown under **Featured Projects**, the rest under
**More Projects**.

---

## 4. Deploy

**Vercel** — import the repo, framework preset "Vite", build `npm run build`,
output `dist`.

**Netlify** — build command `npm run build`, publish directory `dist`.

**GitHub Pages** — `npm run build`, then publish `dist` (or use the
`gh-pages` package). For a project page, set `base: "/<repo-name>/"` in
`vite.config.js`.

---

## 5. Structure

```
public/
  favicon.svg
  profile.png          <- hero cut-out (PNG fallback)
  profile.webp         <- hero cut-out (preferred)
  resume.pdf           <- replace this file to update the résumé
  projects/
    v2i.webp / .jpg    <- project card cover (WebP preferred, JPG fallback)
    videosaver.webp / .jpg
src/
  data/content.js      <- ALL editable content
  components/
    Nav.jsx            fixed nav + mobile menu + scroll spy
    Hero.jsx           hero copy + photo stage
    About.jsx          who am I + experience/education
    Experience.jsx     timeline
    Skills.jsx         technical arsenal
    CTA.jsx            "Turning Ideas Into Reality"
    Projects.jsx       featured + more projects
    GithubCTA.jsx      GitHub banner
    Contact.jsx        hire card + social cards
    Footer.jsx
    ui.jsx             reveal, headings, chips, cursor, icons
  index.css            design system, hero stage, covers, grain
  App.jsx
scripts/shots.mjs      headless screenshot helper (dev only)
```

---

## 6. Accessibility notes

- Every animation is disabled under `prefers-reduced-motion`.
- The custom cursor only activates on devices with a fine pointer.
- All interactive elements are real links/buttons and keyboard reachable.
- Colour contrast of body copy targets WCAG AA on the dark background.
