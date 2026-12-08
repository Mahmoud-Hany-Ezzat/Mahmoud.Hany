<div align="center">

<sub>MAHMOUD HANY · SOFTWARE ENGINEER</sub>

# The Descent

An ocean-inspired portfolio. Built with depth.

[Live site](https://mahmoud-hany.vercel.app) · [GitHub](https://github.com/Mahmoud-Hany-Ezzat) · [LinkedIn](https://www.linkedin.com/in/mahmoud-hany-ezzat) · [Get in touch](mailto:mahmoud.hany.mahmoud@outlook.com)

</div>

---

Scrolling down the page is a dive down the stack. A live depth gauge tracks the real ocean zones: Interface at the surface, then API, Data, Security & infra, and Foundations in the hadal zone. Each section of the site sits at the depth of the layer it covers.

**React 19** / **Vite** / **Framer Motion** / **Canvas 2D** / **SVG**

### What's inside

- **Hero:** an animated SVG jellyfish over drifting plankton (2D canvas) and light rays (CSS)
- **System view:** a sonar diagram of how I build real-time features, following one message from screen to screen
- **Experience, Projects, Skills, About:** work history, live project previews and the stack by depth
- **Content:** Pseudo, my programming-tutorial channel on TikTok and Instagram
- **Ambient sound:** optional, chosen on first visit and remembered

### Performance

- No 3D engine: the backdrop is a ~2 KB canvas script, loaded after first paint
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

---

<div align="center">
<sub>Built in React. Made with depth.</sub>
</div>
