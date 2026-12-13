// `id`     = also the key of the card's screenshot in previews.json.
// `url`    = the live site: linked from the card, and what `npm run capture`
//            screenshots (re-run it after a site changes).
// `repo`   = GitHub source, for the "View Code" link.
// `report` = the dive report shown on each card. Every line comes from the
//            project's own README; add measured results (traffic, Lighthouse,
//            client feedback) to `report.notes` as you collect them.
const projects = [
  {
    id: "vip-brina",
    title: "VIP Brina Liveaboard",
    tagline:
      "Website for a 31 m liveaboard dive yacht sailing the Red Sea's Classic North from Sharm el Sheikh.",
    stack: ["Astro", "TypeScript", "CSS", "Google Sheets"],
    url: "https://mahmoud-hany-ezzat.github.io/Brina-Liveaboard/",
    repo: "https://github.com/Mahmoud-Hany-Ezzat/Brina-Liveaboard",
    report: {
      brief:
        "Replace the operator's old WordPress site with a fast one that sells the boat and keeps the departure schedule current without a CMS.",
      built: [
        "Boat, itinerary, schedule and contact pages in English, Italian, Russian and German",
        "Departure schedule read from the office's own Google Sheet at build time, with a CSV fallback",
        "Deck plan, cabins and specs driven from typed data files, so content edits never touch layouts",
        "Redirects from the old WordPress URLs and a sitemap with hreflang alternates",
      ],
      notes:
        "Static Astro output with responsive WebP images and self-hosted fonts. All motion runs from one small script and respects reduced motion.",
    },
  },
  {
    id: "balady-cafe",
    title: "Balady Cafe",
    tagline:
      "Bilingual website for an Egyptian ahwa (traditional coffeehouse) at Cleopatra Mall, Sharm El Sheikh.",
    stack: ["HTML", "CSS", "JavaScript", "Vercel"],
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
    title: "Nova",
    tagline:
      "Product page and 3D configurator for a concept road-running shoe. An independent concept, not affiliated with New Balance.",
    stack: ["Next.js", "React Three Fiber", "Three.js", "drei", "CSS"],
    url: "https://nova-woad-gamma.vercel.app/",
    repo: "https://github.com/Mahmoud-Hany-Ezzat/Nova",
    report: {
      brief:
        "Make a product page where the 3D model does the explaining: the camera should go to whatever part of the shoe you're reading about.",
      built: [
        "Drag, arrow keys or turn buttons spin the shoe with inertia; four part views fly the camera to the upper, midsole, heel or outsole",
        "Scroll chapters move the camera to the part each one describes",
        "Colorways fade the model's four material tints in place, and the studio panel shifts to match",
        "Buy box with a sticky bar that slides up once the launch button scrolls away",
      ],
      notes:
        "Prerendered static page. The WebGL scene is a client-only chunk, the Draco model (about 550 KB) and decoder are preloaded in parallel with the JavaScript, and the canvas stops rendering once it scrolls out of view.",
    },
  },

  // Add the rest here as you're ready — same shape as above.
];

export default projects;
