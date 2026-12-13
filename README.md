<div align="center">

<sub>MAHMOUD HANY · SOFTWARE ENGINEER</sub>

# The Descent

An ocean-inspired portfolio. Built with depth.

[Live site](https://mahmoud-hany.vercel.app) · [GitHub](https://github.com/Mahmoud-Hany-Ezzat) · [LinkedIn](https://www.linkedin.com/in/mahmoud-hany-ezzat) · [Get in touch](mailto:mahmoud.hany.mahmoud@outlook.com)

<br/><br/>

<a href="https://mahmoud-hany.vercel.app"><img src="docs/preview.webp" width="100%" alt="The portfolio's hero: a glowing SVG jellyfish beside the name Mahmoud Hany, over deep-blue water with light rays and a depth gauge" /></a>

</div>

---

Scrolling down the page is a dive down the stack. A live depth gauge tracks the real ocean zones: Interface at the surface, then API, Data, Security & infra, and Foundations in the hadal zone. Each section of the site sits at the depth of the layer it covers.

**React 19** / **Vite** / **Framer Motion** / **Canvas 2D** / **SVG**

### What's inside

- **Hero:** an SVG jellyfish over drifting plankton (2D canvas) and light rays (CSS). Click it and it swims.
- **System view:** a sonar diagram of how I build real-time features, following one message from screen to screen
- **Experience:** four roles, from Elandia Fulfillment back to iSchool
- **Projects:** VIP Brina Liveaboard, Balady Cafe and Nova, each with a dive report. A screenshot of the live site sits in a browser frame and scrolls down the page on hover (on its own on touch screens).
- **Skills and About:** the stack by depth, and who I am
- **Content:** Pseudo, my programming-tutorial channel on TikTok and Instagram
- **Contact:** a security demo with a shark on guard. Try an XSS or SQL-injection payload and the shark spots it, all in the browser.
- **Along the way:** section dividers, schools of fish and drifting sea life, and optional ambient sound (chosen on first visit and remembered)

### Performance

- No 3D engine: the backdrop is a ~2 KB canvas script, loaded after first paint
- Project previews are static WebP screenshots (30–160 KB, lazy-loaded, smaller on phones) instead of embedded live sites
- Framer Motion loads only the features it uses (`LazyMotion` + `domAnimation`)
- Fonts load without blocking first paint
- Animations pause off-screen and respect `prefers-reduced-motion`
- Lighter experience on small screens and touch devices

### Run locally

```bash
npm install
npm run dev
```

### Ship

```bash
npm run lint
npm run build
npm run preview
```

Production output: `dist/`. Vercel is configured in [vercel.json](./vercel.json).

### Update a project

Project details live in [src/data/projects.js](./src/data/projects.js). When a project's live site changes, re-take its screenshot:

```powershell
npm run capture            # every project
npm run capture -- nova    # one project, by id
```

This opens each project's `url` in the Edge or Chrome already installed (set `BROWSER_PATH` to use another), saves WebP screenshots to `public/images/projects/` and their sizes to `src/data/previews.json`. Sites with a pinned centrepiece, like Nova's 3D viewer, are captured one screen at a time and stacked.

---

<div align="center">
<sub>Built in React. Made with depth.</sub>
</div>
