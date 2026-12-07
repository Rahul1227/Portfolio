# Rahul Yadav — Portfolio

A React and Tailwind CSS portfolio, built with Next.js App Router and TypeScript. All application code and selected public assets are contained in this folder. The original documents and preparation tools in the parent workspace are not served.

## Run locally

Requires Node.js 24 and npm.

```powershell
cd C:\Users\KIIT01\Desktop\Portfolio\portfolia
npm ci
npm run dev
```

Open `http://127.0.0.1:3000`. For the production build:

```powershell
npm run build
npm run start
```

For Lighthouse, use the production preview, which can run alongside development:

```powershell
npm run preview
```

Wait for the build to finish, then audit **http://127.0.0.1:3100** in Chrome Incognito. The preview serves the same `out/` static export used for deployment. To save three mobile Lighthouse runs for the home page and résumé directory, run `npm run audit:performance` in another terminal. Reports are written to `.qa/lighthouse/`.

Localhost and preview deployments intentionally block indexing, so their SEO indexing checks will fail. Before publishing, set `NEXT_PUBLIC_SITE_URL` to your real HTTPS origin and rebuild. Vercel production deployments also support `VERCEL_PROJECT_PRODUCTION_URL` as a fallback when no explicit site URL is set; preview deployments stay noindex. Canonicals, sitemap, page robots metadata, and robots.txt use the same origin and indexing policy. No public domain is invented for local testing.

## What is included

- Complete responsive landing page with floating navigation, internship experience, Full Stack, Blockchain, AI/ML, research interests, About, education, skills, and contact.
- Eleven illustrated projects appear one per row, alternating the cover and summary on desktop and stacking them on narrow screens. Hover separates the cover and summary and reveals the project details and full tech stack. The Details button opens the panels by tap or keyboard. Published projects have standalone case studies at their existing project URLs.
- Shared accessible résumé selection dialog, four supplied PDF versions, and a no-JavaScript `/resume` directory.
- A persistent avatar portrait framed by silver/lime orbital rings, six dimensional capability tiles, and a sculpted pedestal. The hero shows MERN, AI/ML, Blockchain, Web3, Research, and Problem Solving; smaller screens use a separate labeled tray. Capable desktops progressively load one lightweight WebGL scene after idle; mobile, reduced-motion, and data-saving visitors retain the CSS sculpture. Animation pauses offscreen and in hidden tabs. No avatar model is downloaded.
- A charcoal/lime visual system with self-hosted Space Grotesk and DM Sans variable fonts, four interactive discipline studies, dimensional project panels, and responsive layouts. Full Stack reveals application layers, Blockchain creates a second linked block, AI assembles a cute bot from a chip, and Research reveals books and a bubbling flask. Hover and keyboard focus share the effects; reduced motion removes animated transitions.
- An interactive “Why hire me?” playground with four selectable strengths and supporting evidence, a rotatable 3D assembly, exploration progress, reset, and résumé/contact actions.
- A full-body SVG companion bot that follows scrolling, looks toward the pointer, waves and jumps, lies down after two seconds without scrolling, and wakes smoothly when scrolling resumes. Sweating starts after three seconds of sustained fast scrolling. The bot stays visible without WebGL or model downloads and respects reduced motion.
- Native scrolling with one-shot intersection reveals, pointer-driven card tilt, and a reading progress indicator. JavaScript never intercepts wheel/touch scrolling. Reduced-motion and no-JavaScript visitors can read all content immediately.
- Conceptual workflow illustrations, reusable captioned video support, page-specific social metadata with a shared preview image, sitemap, robots policy, security headers, validation, automated browser tests, and CI configuration.
- No database, account system, visitor analytics, contact form service, or external runtime API dependencies.

## Content and assets

Content is derived from the supplied `../information.md`. The consolidated source is not a published biography. See [content review](docs/content-review.md) for unresolved dates, metrics, and résumé-source caveats. Disputed grades, unsupported numeric performance claims, proposed projects, and third-party publications are omitted from site copy.

Short data and case-study narratives live in `src/content/`. Structured TypeScript is used for the current case studies instead of Markdown: the existing narratives fit a shared, typed set of sections without a parser or MDX runtime. Public selectors exclude records whose `editorialStatus` is `draft`.

- Add a project record to `src/content/projects.ts`; set `editorialStatus: 'draft'` until ready. Complete its problem, solution, contribution, architecture, decisions, challenges, results, and limitations. Set its canonical slug once and preserve shared URLs.
- Edit `profile.ts` for experience, education, skills, research interests, and contact.
- Add a résumé file to `public/resumes/` and its record to `resumes.ts`; keep exactly one recommended option. Update the file allowlist through the configuration, never copy the original document folder.
- Edit `orbit-skills.ts` for the six hero capability tiles: MERN, AI/ML, Blockchain, Web3, Research, and Problem Solving. Responsive tile placement and dimensional surfaces live in `hero-visual.css`.
- Add approved video/poster/captions/transcript and screenshots through `media.ts`. No empty player renders while media is absent. Workflow illustrations are labeled sketches, not represented as screenshots.
- `scripts/prepare-assets.mjs` is a one-time, explicit importer from the original workspace. It preserves originals and is not needed to run the delivered app. Runtime assets are already included.

The supplied GLB and its original avatar scene remain unused. `orbital-scene.tsx` generates low-poly geometry without textures or model downloads, caps pixel ratio at 1.25, and stops its render loop while inactive. The scene skips small screens, reduced motion, data saving, and devices with four or fewer reported CPU cores or 4 GB or less reported memory. UI motion uses CSS and event-driven animation frames; there is no extra animation library.

The December studio redesign draws on the supplied screenshots and the primary guidance from [Taste Skill](https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/SKILL.md), [Emil Kowalski](https://github.com/emilkowalski/skills/blob/main/skills/animate/SKILL.md), and [Impeccable](https://github.com/pbakaus/impeccable/blob/main/skill/SKILL.src.md): coherent typography, spacing, hierarchy, transform/opacity motion, native scrolling, and rendered verification. These were reviewed as references; their separate installation and script workflows were not run.

## Checks

```powershell
npm run check
npm run build
npm run start
```

In another terminal with the production server running:

```powershell
npm run test:e2e
node scripts/capture-preview.mjs
node scripts/inspect-accessibility.mjs
```

Browser tests use installed Chrome by default. CI sets `PORTFOLIO_TEST_BROWSER=chromium` and installs Playwright Chromium. For that mode locally, install Chromium with `npx playwright install chromium` and set that variable. Tests cover anchors, responsive overflow, direct project routes, PDF downloads, modal focus, no-JavaScript access, reduced motion, the persistent portrait without model requests, accessibility scans, and 404 status.

`npm run build` validates content and the public asset boundary before compilation. Private source folders, unselected PDFs, broken file signatures, duplicate slugs, placeholders, and incomplete published case studies fail validation. Generated QA output stays in ignored `.qa/`.

## Deploy

Deploy the contents of `out/` to a static host. The included `vercel.json` selects Vercel's **Other** framework preset, uses `npm run build`, and publishes `out/` with static routing and security headers. Point the Vercel project root at this folder. The deployed site consists of prebuilt HTML, JavaScript, styles, and assets. Node.js is used for development, the build, and optional local preview.

Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin before building. Canonical URLs, the sitemap, and indexing directives use that setting. Keep preview deployments protected and `noindex`. After deployment, verify the domain in Google Search Console and submit `/sitemap.xml`. Use URL Inspection to check the homepage and a published case study. [Google sitemap submission guide](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap#submit)

The included `.github/workflows/ci.yml` assumes this folder is the repository root. For a parent monorepo, adjust workflow paths to `portfolia`.

Before public release, review the four supplied résumé PDFs for desired public contact information and outdated/inconsistent claims; review confidential internship descriptions; confirm external live links; configure the final domain; and perform the real-device checks in [the release runbook](docs/release-runbook.md). No public deployment or DNS change has been made by this local build.

The build hashes inline hydration scripts for each page's Content Security Policy. The policy allows dynamic inline styles used by existing components. Vercel response headers add framing protection and HTTPS enforcement. On another host, apply the response headers from `vercel.json` and preserve the build-generated HTML as served.

The development plan is preserved at [PLAN.md](PLAN.md). Apple design guidance and the source/visual review are documented in [the design review](docs/apple-design-review.md). Verification results and remaining device limitations are recorded in [verification](docs/verification.md).
