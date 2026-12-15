# Malik Shawal Ali – Portfolio

The personal portfolio of Malik Shawal Ali, a technology professional with 8+ years in IT infrastructure, networking and security operations who now builds web products under **Shawal Digital Studio**.

**Live site:** https://shawal-cell.github.io/shawal-portfolio/

![Portfolio hero in dark mode](docs/screenshot-hero.png)

## Features

- Interactive hero: a canvas network topology where nodes drift and link, and the cursor joins in as a router
- About section with career history and credentials
- Expertise that separates **established** professional skills from skills **being built now**
- Featured work cards with live demo, source code and a project details dialog
- Studio roadmap with original SVG cover art, each product labelled Live, Next up or Concept
- Services and a contact section that shows only the channels you've filled in
- Dark mode by default, light mode toggle remembered per browser, no flash on load
- Responsive from 320 px phones to wide desktops, keyboard accessible, honours reduced motion

| Light mode | Mobile |
|---|---|
| <img src="docs/screenshot-light.png" alt="Portfolio hero in light mode" width="520"> | <img src="docs/screenshot-mobile.png" alt="Portfolio on a phone" width="200"> |

## Updating content

Everything you'd want to edit lives in [`src/content.ts`](src/content.ts): career, credentials, skills, projects, studio roadmap and services.

To add contact channels, fill in the `contact` object. Empty values stay hidden:

```ts
export const contact = {
  email: 'you@example.com',
  linkedin: 'https://www.linkedin.com/in/your-handle',
  fiverr: 'https://www.fiverr.com/your-handle',
  // ...
}
```

To add a project, add an entry to `projects` and put its 1200×675 thumbnail in `public/`. Only list projects that are live and working; ideas belong in `studio`.

## Tech stack

| Area | Choice |
|---|---|
| UI | React 19, TypeScript |
| Build | Vite |
| Styling | Tailwind CSS v4 with CSS-variable themes |
| Animation | Motion, plus a hand-written canvas for the hero |
| Icons | Lucide |
| Fonts | Unbounded and Figtree, self-hosted via Fontsource |
| Hosting | GitHub Pages via GitHub Actions |

## Run it locally

Requires Node.js 20 or newer.

```bash
git clone https://github.com/Shawal-cell/shawal-portfolio.git
cd shawal-portfolio
npm install
npm run dev        # http://localhost:5173/shawal-portfolio/
npm run build      # type-check and build to dist/
npm run preview    # serve the production build
```

## Project structure

```
├── .github/workflows/deploy.yml     # build and publish to GitHub Pages
├── docs/                            # README screenshots
├── public/                          # favicon, thumbnails, Open Graph image, robots.txt, sitemap.xml
├── src/
│   ├── content.ts                   # all copy, contact settings and project data
│   ├── App.tsx                      # page sections
│   ├── components/NetworkField.tsx  # interactive hero canvas
│   ├── components/Cover.tsx         # SVG cover art for studio products
│   └── index.css                    # theme tokens for light and dark
└── index.html                       # SEO meta, Open Graph, Person structured data
```

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to GitHub Pages. **Settings → Pages → Source** must be **GitHub Actions**. The Vite `base` is `/shawal-portfolio/`; change it, and the URLs in `index.html`, `robots.txt` and `sitemap.xml`, if the repository is renamed or a custom domain is added.

## SEO

- Unique title and description, canonical URL
- Open Graph and Twitter card tags with a 1200×630 preview image
- `Person` structured data (JSON-LD)
- `robots.txt` and `sitemap.xml`
- Semantic sections, one `h1`, ordered headings and alt text on every image

## Security and privacy

- Static site: no server, database, forms or API keys
- No analytics or third-party scripts; fonts are bundled
- No confidential employer information. Career details are limited to public job titles and dates

## License

Copyright © 2026 Malik Shawal Ali. All rights reserved. The code is public to view, not to reuse. See [LICENSE](LICENSE).
