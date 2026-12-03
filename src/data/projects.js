// `cover` = the hand-built SVG cover shown by default (see
//   components/Projects/ProjectCovers.jsx). `image` is only used when a
//   project has no cover.
// `image` = static thumbnail fallback.
//   - Balady Cafe uses the site's own official OG preview image (found live
//     on the site at /assets/images/og-image.jpg) rather than a local file,
//     since no screenshot has been captured yet — this avoids a broken
//     image icon while still being a real, accurate preview.
//   - Nova's live site has no OG image of its own, so this points at a
//     local screenshot checked into /public/images/projects/nova.jpg
//     instead.
// `url`   = live deployed site, loaded into the iframe on hover.
// `repo`  = GitHub source. Note: GitHub itself blocks iframing (it sends
// X-Frame-Options: deny), which is exactly why `url` points at the live
// Vercel deployment instead of the repo page — the repo link is only used
// for the "View Code" link on the card.
// `report` is the dive report shown on each card. Every line comes from the
// project's own README; add measured results (traffic, Lighthouse, client
// feedback) to `report.notes` as you collect them.
const projects = [
  {
    id: "balady-cafe",
    cover: "balady",
    title: "Balady Cafe",
    tagline:
      "Bilingual website for an Egyptian ahwa (traditional coffeehouse) at Cleopatra Mall, Sharm El Sheikh.",
    stack: ["HTML", "CSS", "JavaScript", "Vercel"],
    image: "https://balady-cafe.vercel.app/assets/images/og-image.jpg",
    url: "https://balady-cafe.vercel.app/",
    repo: "https://github.com/Mahmoud-Hany-Ezzat/Balady-Cafe",
    report: {
      brief:
        "A real coffeehouse needed a site that feels like a local ahwa, not a generic café template, for Arabic and English speakers alike.",
      built: [
        "Arabic-first bilingual layout with correct lang and RTL markup",
        "Live open/closed status computed in Cairo time against opening hours",
        "\"Order like a regular\" picker that teaches the Arabic phrase for your coffee",
        "schema.org data, sitemap and robots.txt for search",
      ],
      notes:
        "Zero dependencies, no build step. Videos load only when scrolled into view (never under reduced motion or Data Saver), and the Google Map loads only on click.",
    },
  },
  {
    id: "nova",
    cover: "nova",
    title: "Nova",
    tagline:
      "Product page for a concept running shoe, built around a live 3D model. An independent concept, not affiliated with New Balance.",
    stack: ["Next.js", "React Three Fiber", "Three.js", "drei"],
    image: "/images/projects/nova.jpg",
    url: "https://nova-woad-gamma.vercel.app/",
    repo: "https://github.com/Mahmoud-Hany-Ezzat/Nova",
    report: {
      brief:
        "Make a product page where the 3D model does the explaining: the camera should go to whatever part of the shoe you're reading about.",
      built: [
        "Pinned 3D viewer beside the buy box; colorways recolour the model in place",
        "Scroll-scrubbed camera driven by a small requestAnimationFrame tracker",
        "Next.js App Router with server-rendered sections and one product data module",
      ],
      notes:
        "The 3D experience is client-only and split from the initial render, so copy and images arrive first. Draco decoder is self-hosted.",
    },
  },

  // Add the rest here as you're ready — same shape as above.
];

export default projects;
