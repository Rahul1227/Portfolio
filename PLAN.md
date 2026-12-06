# Rahul Yadav — Personal Developer Portfolio Plan

**Status:** Proposed for review. Implementation has not been authorized.
**Prepared:** 3 December 2026.
**Scope of this deliverable:** Planning only. Do not scaffold the app, install application dependencies, modify supplied assets, create hosted sites, or deploy until Rahul approves this plan.

This document is the implementation handoff. Numbered sections match the requested planning structure. Technical snippets describe proposed contracts; they are not implemented application code.

## 1. Project overview

Build a premium, dark, recruiter-friendly portfolio for **Rahul Yadav**, an M.Tech student in Computer Science and Engineering at **IIT Roorkee**. Present software engineering, full-stack development, blockchain, AI/ML, and research as connected areas of engineering practice. The landing page must explain the profile on its own; dedicated case studies provide technical depth and shareable URLs.

The visual direction is quiet typography, generous space, clear engineering evidence, and one distinctive hero: Rahul's stylized 3D avatar surrounded by slowly orbiting skill icons, like planets around a sun. This is a composition metaphor, not a space or gaming theme. Navigation, résumé access, and contact must work independently of that visual.

### Existing workspace and evidence

| Available input | Planning treatment |
| --- | --- |
| `information.md` | Primary consolidated content inventory; preserve its source IDs, caveats, and unresolved discrepancies. It is an internal source, not publishable copy as a whole. |
| `Resume/` | Existing role-specific PDFs and supporting documents. Select final PDFs rather than requesting them again or exposing this folder. |
| `MyPic cropped.png`, `MyPic Full.png` | Available portrait sources; derive appropriately sized public versions after approval. |
| `assets/avatar/rahul-avatar.glb` | Actual existing avatar; inspected as a glTF 2.0 binary with 164 meshes, 169 nodes, no skins, no textures, and an `Idle` clip animating rotation/scale. |
| `assets/avatar/rahul-avatar.metadata.json` | Reports 2,205,404 bytes, 52,324 vertices, 89,326 triangles, and 24 materials; procedural stylized approximation, +Y up and +Z front. Validate rendered cost during implementation. |
| `assets/avatar/rahul-avatar-reference.png` | Existing visual reference; can inform a still fallback but is not guaranteed to match the final mesh exactly. |
| `assets/avatar/preview/` | Existing standalone inspection viewer. Reference only; its continuous rendering and interaction controls are not the production architecture. |
| `.setup/` | Preparation tools and extraction evidence. Keep outside the public site and deployment artifact. |

`information.md` still says an actual mesh has not been created. The GLB now exists: use the inspected asset as the current source of truth for avatar availability without editing the source document as part of this planning task. No app-level package manifest or existing portfolio application was identified at the workspace root.

### Content rules and unresolved decisions

- Use supplied identity, education, professional links, and documented experience. Suggested copy must be labeled as draft until reviewed.
- Prefer certificate-supported engagement dates. Retain distinctions between internship, training program, proposal, completed project, and research interest.
- Do not publish disputed grades, unqualified impact figures, inferred publications, proprietary work, private application data, or third-party papers as Rahul's work.
- Default to email contact without a phone number. Default to no analytics and no contact backend.
- Proposed hosting: Vercel with Next.js prerendering. A static export is the portability alternative, not a second simultaneous deployment architecture.
- Final content approval is required for résumé selection, research claims, confidential internship details, disputed dates, and quantified outcomes. These do not prevent foundation work after plan approval; omit unresolved claims from release.
- Final domain, preferred career headline, flagship selections, and visual likeness acceptance remain open. Defaults are proposed below so implementation can proceed incrementally after approval.

## 2. Goals and non-goals

### Goals

1. Communicate name, IIT Roorkee education, engineering strengths, résumé, and contact within roughly ten seconds.
2. Enable a one-minute scan of internships, flagship projects, research interests, and technical skills.
3. Show technical reasoning, personal contributions, trade-offs, and evidence in project case studies.
4. Deliver a polished responsive experience that remains useful with JavaScript, WebGL, animation, or media unavailable.
5. Make adding content primarily a data/prose operation, with validation protecting existing routes and references.
6. Meet measurable accessibility, reliability, performance, SEO, and deployment criteria.
7. Include the requested avatar and orbiting skill icons in the intended first polished release, subject to capability-based fallbacks.

### MVP boundaries

**Functional MVP milestone:** Complete landing page, supported case studies, all four résumé choices once their files are approved, responsive navigation, static avatar fallback, accessibility, SEO, tests, and a deployable build.

**First polished public release:** Functional MVP plus Phase 5's optimized avatar, orbiting skill icons, pause control, and restrained micro-interactions. The requested orbit feature is a committed release requirement, not an optional playground experiment. If 3D readiness is delayed, Rahul may explicitly choose to publish the functional milestone first.

**Optional:** Recruiter summary route, detailed internship/research routes, playground, publications when real records exist, appearance toggle, richer diagrams, analytics, and multilingual content.

### Non-goals

No authentication, database, admin dashboard, custom CMS, runtime project API, live GitHub statistics, chatbot, visitor profiling, contact form backend, custom cursor, scroll hijacking, wallet connection, or portfolio-wide WebGL background. Do not turn the portfolio into a résumé editor or automatically fabricate missing media and results.

## 3. Functional requirements

| ID | Requirement | Priority / dependency |
| --- | --- | --- |
| FR-01 | Landing page provides a complete profile overview with education, internships, four specialization sections, skills, and contact. | MVP |
| FR-02 | Floating navigation order: Home, Internships, Full Stack, Blockchain, AI/ML, Research. Anchors and active section behavior work across routes. | MVP |
| FR-03 | Hero includes Rahul's name, focused draft introduction, IIT Roorkee degree, documented highlights, Get Résumé, GitHub, LinkedIn, and Contact. | MVP |
| FR-04 | Internship cards include role, organization, dates, technologies, personal contributions, supported outcomes, and relevant links when available. | MVP; approved content |
| FR-05 | Every specialization has a short introduction and relevant work. Feature a flagship where sufficient content exists; research interests are valid when no completed research is supplied. | MVP |
| FR-06 | Project cards expose title, preview, short summary, key highlight, stack, category tags, and a dedicated case-study link. | MVP |
| FR-07 | Each published project has a stable `/projects/[slug]` page with technical depth and appropriate media. | MVP |
| FR-08 | Every Get Résumé trigger opens one centralized accessible selector with view/download actions and General Software Engineering selected by default. | MVP |
| FR-09 | Show supplied contact/social destinations and repeat résumé access near contact and on project pages. | MVP |
| FR-10 | Lazy-load the supplied GLB independently of hero text; provide fallback and limited, asset-supported interaction. | First polished release |
| FR-11 | React, JavaScript, Python, and AI/ML skill icons orbit around the avatar, with static, reduced-motion, mobile, and failure variants. | First polished release |
| FR-12 | Demo videos support posters, controls, responsive layout, captions, and playback initiated by the visitor. | MVP component; videos as supplied |
| FR-13 | Content spans multiple categories through IDs/tags without duplicate project records or duplicate case-study URLs. | MVP |
| FR-14 | Optional recruiter view derives from the same public data and offers print styling. | Phase 7 |
| FR-15 | Optional internship/research detail pages render only for substantive, approved content. | Phase 7 or later |

Missing information is represented internally as `[TO CONFIRM: ...]` or draft records. Production must hide unavailable actions and unpublished records; it must not present empty case studies, fake numbers, or placeholder credentials to recruiters.

## 4. Non-functional requirements

| Area | Target |
| --- | --- |
| Accessibility | WCAG 2.2 AA principles and applicable success criteria; manual verification as well as automated scans. |
| Performance | Lighthouse 90+ in performance, accessibility, best practices, and SEO under the recorded conditions in Section 25. |
| Web Vitals | Aim for LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1; field interpretation at the 75th percentile when enough real traffic exists. |
| Reliability | Text, navigation, résumé links, and case studies remain available when optional media fails. |
| Responsiveness | Functional from 320 CSS px through large desktops; reflow and zoom without clipped controls. |
| Maintainability | Typed content, validated relationships, shared tokens/components, minimal runtime dependencies. |
| Privacy | No invasive tracking, third-party embeds on initial load, or unnecessary personal data. |
| Discoverability | Static readable HTML, unique metadata, stable URLs, sitemap, robots policy, and share previews. |
| Security | No published source evidence/private files, secrets, untrusted executable MDX, or unresolved exploitable dependency issues. |

These are engineering targets, not guaranteed scores. [Google's Core Web Vitals guidance](https://web.dev/articles/vitals) distinguishes field assessment from laboratory measurements; a Lighthouse score alone does not establish real-world INP.

## 5. Target audience and user journeys

| Audience / time budget | Journey | Success |
| --- | --- | --- |
| Recruiter / 10 seconds | Open `/`; read name, degree, focused introduction; locate résumé and contact. | Understand profile without waiting for avatar or scrolling through an introduction. |
| Recruiter / 60 seconds | Scan internship timeline; use specialization anchors; inspect flagship highlights; choose résumé. | Identify relevant experience and open/download the appropriate PDF. |
| Engineering manager / 2–5 minutes | Open a project directly; examine personal contribution, architecture, decisions, and results. | Understand what Rahul built and the evidence behind its claims. |
| Technical interviewer | Follow a shared case-study URL; inspect trade-offs, challenges, repository, and related work. | Prepare substantive technical questions. |
| Mobile / constrained device | Read server-delivered text; see still avatar/icons; access PDF and project links. | Complete the same core tasks with fewer media resources. |
| Keyboard / screen-reader visitor | Use skip link, headings, links, and résumé dialog; return focus after closing. | Complete all critical flows without a pointer. |

Draft hero copy, derived from supplied documents: **“Rahul Yadav”**; **“M.Tech, Computer Science and Engineering · IIT Roorkee”**; **“I build full-stack applications, AI agents, and blockchain security tools.”** Supporting line can mention documented experience at Nethermind, EPAM Systems, and Timechain Labs using the final approved engagement wording. Avoid generic greetings, unverified superlatives, and inferred job availability.

## 6. Sitemap and routing structure

| Route / destination | Purpose | Release |
| --- | --- | --- |
| `/` | Complete landing page. | MVP |
| `/#home` | Hero. | MVP |
| `/#internships` | Internship timeline. | MVP |
| `/#full-stack` | Full-stack introduction and cards. | MVP |
| `/#blockchain` | Blockchain introduction and cards. | MVP |
| `/#ai-ml` | AI/ML introduction and cards. | MVP |
| `/#research` | Research interests and any verified work. | MVP |
| `/#about`, `/#education`, `/#skills`, `/#contact` | Supporting sections, reachable from footer/contextual links. | MVP |
| `/projects/[slug]` | Generated case study for each published project. | MVP |
| `/resume` | Accessible HTML résumé directory and no-JavaScript fallback, sharing the modal's configuration. | MVP |
| `/resumes/<approved-role>-<version>.pdf` | Selected, public-ready PDFs only. | MVP |
| `/recruiter` | Derived concise summary with print stylesheet. | Optional |
| `/internships/[slug]`, `/research/[slug]` | Optional substantive details; no empty routes. | Optional |
| `/playground` | Future experiments. | Optional |
| `/sitemap.xml`, `/robots.txt`, `/404` behavior | Discovery and clear unavailable-page handling. | MVP |

Use lowercase, hyphenated slugs and one canonical URL per record. Preserve existing shared slugs; if a slug later changes, add a host-level permanent redirect. Hash sections are not separate indexed pages. Unknown/unpublished slugs return an actual 404, not a landing-page rewrite or a 200 error page.

## 7. Landing page section hierarchy

1. **Skip link and floating navigation:** compact, always reachable, no full-width visual bar.
2. **Hero (`home`):** identity, degree, professional focus, selected factual highlights, résumé/social/contact actions; avatar and skills orbit alongside.
3. **Internships (`internships`):** reverse chronology, Nethermind → EPAM → Timechain program/engagement with final approved wording.
4. **Full Stack (`full-stack`):** concise introduction, one larger flagship, two supporting cards where ready.
5. **Blockchain (`blockchain`):** flagship and supporting work; identify testnet work accurately.
6. **AI/ML (`ai-ml`):** flagship and supporting work; evidence-driven descriptions.
7. **Research (`research`):** documented interests, methodologies or confirmed current work; publications only if actually supplied.
8. **About (`about`) and Education (`education`):** concise engineering approach and two university entries. Education is also summarized in the hero so it is visible immediately.
9. **Technical Skills (`skills`):** grouped by application, backed by experience/project references where available.
10. **Contact (`contact`) and footer:** email, LinkedIn, GitHub, résumé, supporting anchors, copyright.

Keep the requested six navigation items in order; do not overload them with every supporting section. At launch, generally show 2–3 projects per specialization and cross-reference overlapping work. An additional project can appear in more than one category through the same record, but avoid repeating a large flagship card several times. Add a small related-work link instead when repetition harms the scan.

Proposed flagship candidates: **Aarambh or TrackMyVehicle** for Full Stack, **HealthBridge** for Blockchain, **ResearchBuddy or SahayBot** for AI/ML. These are editorial proposals, not verified selections. No research flagship is currently established; do not convert an AI application or an application statement into a publication.

## 8. Page-level textual wireframes

### Landing — desktop

```text
[Skip to main content, visible on focus]
                 [Home Internships Full Stack Blockchain AI/ML Research]

| Rahul Yadav                                  |       React         JS   |
| M.Tech CSE · IIT Roorkee                      |          \       /     |
| Focused engineering headline                 |       [3D Rahul]         |
| Two concise lines of professional context    |          /       \     |
| Documented highlights, without metric tiles  |      Python       AI/ML |
| [Get Résumé] [Contact] [GitHub] [LinkedIn]     |   [Pause animation]     |

Internships
  Date / organization / role / contributions / technologies / related links
  Date / organization / role / contributions / technologies / related links

Full Stack                    Short introduction
  [Flagship preview + highlight, larger] [Supporting project]
                                       [Supporting project]
Blockchain                    Same visual system, content-led variation
AI/ML                         Same visual system, content-led variation
Research                      Interests / confirmed work / real publication links

About                         Education
Skills grouped by use
Contact: email / professional links / [Get Résumé]
Footer: supporting section links
```

Avatar/icons remain within their visual column and never cross text, CTAs, or navigation. Bento spans express editorial importance; use a simpler grid when insufficient content exists. The orbital paths need not be visible lines.

### Landing — mobile

```text
           [Home] [Sections, expanded state indicated]
Name / degree / headline / short summary
[Get Résumé] [Contact]
[GitHub] [LinkedIn]
Compact avatar still or opt-in 3D, stationary skill cluster
[Enable 3D when eligible] / [Pause animation when active]
Internships stacked
Full Stack cards stacked
Blockchain cards stacked
AI/ML cards stacked
Research / About / Education / Skills / Contact
```

Expanded mobile navigation lists all six links in the same order within a compact floating panel. It is a disclosure, not an ARIA application menu or fake tab bar. No horizontal navigation overflow is required to find Research.

### Project case study

```text
[Shared navigation; landing section links]       [Get Résumé]
[Back to relevant section]
Project title / overview / categories / role / period / project status
[Repository] [Live demo if working] [Watch demo if supplied]
[Poster / visitor-initiated video, controls and caption track]
Problem → motivation/objectives → proposed solution
[Architecture diagram] + equivalent textual explanation
Stack / major features / my individual contributions
Engineering decisions and trade-offs
Challenges and solutions
Results, measurement context, limitations
Screenshots or safe external demonstration
Related projects / contact / résumé
```

Add a short local contents list only for long studies. Do not force all headings onto a small project: combine overlapping sections while preserving contribution, decisions, and results. Missing video should collapse cleanly to screenshots/overview; never display an inactive player.

### Résumé modal and fallback page

```text
Choose your résumé                                      [Close]
Select the focus that best matches your role.
(selected) General Software Engineering — Recommended
           Broad software engineering, delivery, and problem-solving.
( ) Full-Stack Development — Interfaces, APIs, databases, deployment.
( ) Blockchain Development — Smart contracts, DApps, security tooling.
( ) Artificial Intelligence and Machine Learning — Agents, retrieval, ML.
[View résumé PDF] [Download PDF]
PDF, file size, version/updated date when established
```

`/resume` renders the same choices and direct links in normal document flow. Optional recruiter page: name/degree → concise experience → selected projects → grouped skills → résumé choices → contact, with no avatar or video dependency.

## 9. Design system and design tokens

Apply Apple's principles of hierarchy, legibility, restraint, and optional motion to a website; native Apple navigation conventions and proprietary assets are not requirements. The supplied Apple design references inform `layout.md › Visual hierarchy`, `typography.md › Best practices`, `materials.md › Liquid Glass`, `motion.md › Best practices`, and `modality.md › Best practices`. Restrict glass to the floating functional navigation; keep content cards opaque. See [Apple materials guidance](https://developer.apple.com/design/human-interface-guidelines/materials).

| Semantic token | Initial value | Use |
| --- | --- | --- |
| `color.background` | `#0A0A0A` | Page background. |
| `color.surface` | `#161618` | Cards and modal. |
| `color.text.primary` | `#F5F5F7` | Headings and body. |
| `color.text.secondary` | `#A1A1AA` | Supporting copy and dates. |
| `color.accent` | `#64D2FF` | Primary action, focus ring, selected indicator. |
| `color.onAccent` | `#0A0A0A` | Text on filled accent buttons. |
| `color.border.decorative` | `#292929` | Quiet separators; never the only control boundary. |
| `color.border.control` | `#707078` | Required control outlines against surface; verify all states. |
| `color.nav.background` | Near-opaque surface with optional translucency | Text contrast must survive underlying content. |
| `radius.control / card / modal / nav` | 12 / 20 / 24 / pill px | Consistent family; do not round every object identically. |
| `shadow.overlay` | One soft, low-opacity shadow | Floating nav/modal only when needed. |
| `blur.nav` | Approximately 12–16 px | Progressive enhancement with opaque fallback. |
| `focus.ring` | 2 px accent + 3 px offset | Always visible on keyboard focus. |
| `layer.content / nav / modal` | 0 / 30 / 100 | Isolated visual container; dialog top layer may supersede z-index. |

Contrast computed from the supplied opaque sRGB values:

| Pair | Ratio | Decision |
| --- | --- | --- |
| Primary text / background | 18.18:1 | Strong body contrast. |
| Secondary text / card | 7.05:1 | Suitable for supporting text. |
| Accent / card | 10.50:1 | Suitable for links and focus. |
| Decorative border / card | 1.24:1 | Decoration only; inadequate as the sole identifying control edge. |
| Control border / card | 3.68:1 | Candidate for necessary non-text boundaries. |
| Primary text / accent fill | 1.58:1 | Do not use for button labels. |
| Background text / accent fill | 11.51:1 | Use for filled primary buttons. |

Recheck composites, hover/disabled states, icons, and translucent navigation against actual pixels. Brand icon colors are allowed inside small skill glyphs; no neon orbit trails, starfields, glow outlines, or pervasive gradients. The default is dark; a light appearance is optional later. Support forced colors and readable print output from the start.

## 10. Typography and spacing guidelines

- Use a native system sans stack: `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`. Do not download or redistribute Apple's SF fonts. Optional later: self-host licensed Inter with its license and only necessary weights.
- Body: 16–18 px equivalent in `rem`, line height 1.55–1.7. Case-study prose: roughly 65–75 characters per line.
- Hero name: fluid 40–72 px; page title 32–56 px; section title 28–40 px; card title 20–24 px. Tune wrapping to Rahul's actual name and headings.
- Labels and essential dates: 14–16 px. Reserve 12–13 px for genuinely secondary metadata. Never encode important details as tiny text.
- Weights: 400 for prose, 500 for labels, 600 for headings; no thin small text. Restrained negative tracking on large headings only.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px equivalents. Use CSS variables exposed through Tailwind tokens.
- Main container: max about 1200 px; gutters 20 px mobile, 32 px tablet, 48 px desktop. Prose max about 760 px.
- Section spacing: 64–80 px mobile, 96–128 px desktop. Card padding 20–32 px; gaps 16–24 px.
- Use content-driven heights. Do not force the hero to 100vh when it would hide actions on short displays. Allow headings, tags, dates, and buttons to wrap at zoom.
- Controls target a comfortable 44×44 CSS px interactive area. Match icon stroke/weight and align baselines. Avoid arbitrary skill percentages and progress bars.

## 11. Recommended technology stack and rationale

| Choice | Rationale | Trade-off / constraint |
| --- | --- | --- |
| Next.js App Router + TypeScript | Static HTML per route, file-based case studies, metadata, React familiarity, typed content. | More framework overhead than Astro; maintain strict server/client boundaries. |
| React Server Components rendered at build time | Keep landing content and case studies out of interactive client bundles. | Browser APIs belong only in isolated client components. |
| Tailwind CSS with semantic CSS variables | Shared tokens, responsive composition, focused component styling. | Avoid ad hoc values and dynamically constructed class names that evade extraction. |
| CSS transitions first; Motion for selected interactions | Consistent small transitions and modal/indicator animation when CSS is insufficient. | Client cost; do not wrap the entire page in Motion components. |
| Three.js through React Three Fiber | Declarative integration with React, lifecycle handling, one isolated avatar canvas. | Deferred dependency and GPU cost; static fallback remains mandatory. |
| GLTFLoader; selective Drei helpers only if useful | Existing GLB compatibility, optional loader/performance utilities. | Do not import a large helper surface for one convenience. |
| TypeScript content records + local Markdown | Typed short data plus readable long engineering narratives. | Build-time parsing/validation needed; trusted MDX only if a real prose component need emerges. |
| Small schema validator, proposed Zod | Validate frontmatter, IDs, assets, resume config, and cross-record relationships at build time. | Keep validators and private evidence out of browser bundles. |
| Native `<video>` and responsive images | Familiar controls and minimal player JavaScript. | Hosting delivery and encodings must be managed deliberately. |
| Native `<dialog>` in a reusable wrapper | Small accessible modal surface with browser semantics. | Must still implement/test focus, radio choices, scroll lock, and dismissal. |
| Vitest + React Testing Library; Playwright + axe | Behavioral tests for content contracts and critical flows. | Test meaningful behavior; avoid component-by-component snapshots. |
| Vercel + Git-based CI | Straightforward Next.js previews, static route delivery, optional image optimization. | Provider coupling in deployment config and usage limits; keep portability documented. |

Evaluate Astro if minimal JavaScript becomes the overriding constraint: its islands suit static portfolios, but would add a different composition model around the preferred React stack. Plain React/Vite requires additional routing/prerender/SEO work; a custom backend has no present justification. Raw Three.js is viable for one canvas, but R3F is the recommended fit with the chosen React app. Do not run both scene frameworks.

Version policy: at Phase 1, choose supported stable releases, verify peer compatibility, and commit one lockfile. Avoid canary/alpha packages. The current [R3F introduction](https://r3f.docs.pmnd.rs/getting-started/introduction) pairs Fiber 9 with React 19 and Fiber 8 with React 18; verify the selected Next.js/React/Fiber combination together. Do not install the alpha WebGPU line for this portfolio.

Use the `motion` package with `motion/react` imports for new work, following the [Motion installation guide](https://motion.dev/docs/react-installation). Define reusable colors and spacing through [Tailwind theme variables](https://tailwindcss.com/docs/theme). Exact minor versions are an implementation-time compatibility decision, not a promise in this plan.

### Rendering and hosting decision

**Recommended:** Normal Next.js deployment on Vercel, with all portfolio content prerendered at build time. No request-dependent API, cookies, database, authentication, or Server Actions. This can retain the host's image optimizer without introducing an application backend.

**Portability alternative:** `output: 'export'`, generated project params, preoptimized responsive image files or a compatible custom loader, and host-configured headers/redirects. No default Next image optimizer, ISR, request-time handlers, or Next-config response headers in this mode. These limitations are documented in the [Next.js static export guide](https://nextjs.org/docs/app/guides/static-exports). Select one mode during Phase 1 and keep deployment checks consistent with it.

Sites hosting can consume an appropriate static export later if selected. No Sites registration, source synchronization, or publication is authorized by this planning request.

## 12. Application architecture

```text
Private source evidence (information.md, Resume/, .setup/)
             | human curation and factual review
             v
Typed public records + local Markdown + approved public asset allowlist
             | schema, references, file/link/claim checks during build
             v
Content query/selector layer
             |                     |
             v                     v
Prerendered route content      Generated metadata / sitemap / share assets
             |
             +-- Small client islands: navigation, résumé dialog, media gate
             +-- Deferred visual island: avatar + skill orbit + pause control
```

- Route/layout files and content rendering are server components by default. Import browser interactivity at the smallest useful boundary.
- Keep build-only loaders, raw Markdown, evidence references, and validators in server/build modules. Pass only approved public fields to client islands.
- Use local state for open dialog, selected résumé, mobile navigation, motion pause, and scene capability. No Redux, global store, or broad client provider is necessary.
- A small résumé controller may coordinate all triggers; alternatively one event/state boundary can wrap triggers as slots. It must not force long-form content into the browser bundle.
- Content selectors implement `getPublishedProjects`, `getProjectsByCategory`, `getRelatedProjects`, `getResumeOptions`, and `getPublicProfile`. Use deterministic sorting, no live API calls.
- Project detail routes derive from the same records as cards. Long prose is linked by project ID/slug and loaded only for its route.
- Choose local Markdown parsed at build time, disallow raw HTML, and map safe links/images/diagrams through shared components. Add trusted local MDX only for an established requirement; never evaluate remote/user-submitted MDX.
- Scope hero scene errors to its own boundary. A failed GLB, shader, decoder, or chunk must preserve the poster, text, and CTAs. Video errors get a local message and alternate screenshots/text.
- Avoid network fetching from GitHub, model APIs, or social services during visitor sessions. The portfolio describes those technologies; it does not need their runtime APIs.

## 13. Proposed folder structure

The future app can live at the existing workspace root. The tree below is proposed only. Preserve original inputs; use a **private** source repository and a curated public deployment output by default. If a public code repository is desired, create a separate sanitized repository without raw evidence or its history.

```text
Portfolio/
  PLAN.md
  information.md                    # internal evidence, not public assets
  Resume/                           # original private documents
  assets/avatar/                    # original supplied model and references
  .setup/                           # preparation tools; never deployed
  src/
    app/
      layout.tsx
      page.tsx
      projects/[slug]/page.tsx
      resume/page.tsx
      not-found.tsx
      sitemap.ts
      robots.ts
      opengraph-image.tsx            # build/static-compatible implementation
    components/
      layout/                       # floating nav, footer, skip link
      sections/                     # hero, internships, domains, research, etc.
      projects/                     # card, case-study layout, related work
      resume/                       # triggers, dialog, shared option presentation
      hero/                         # poster, loader boundary, skill orbit
      three/                        # scene, model, capability-aware frame control
      media/                        # image, video, gallery, architecture figure
      ui/                           # button/link styles, badge, container, heading
    content/
      profile.ts
      education.ts
      internships.ts
      projects.ts
      research.ts
      skills.ts
      resumes.ts
      media.ts
      case-studies/<slug>.md
    lib/
      content/                      # schemas, loaders, selectors, validation
      navigation.ts
      metadata.ts
      media-policy.ts
    styles/
      globals.css
      tokens.css
  public/
    images/                         # optimized approved portraits and previews
    icons/skills/                   # selected licensed local SVGs
    logos/                          # approved company marks
    models/                         # optimized runtime GLB only
    videos/                         # bounded files or configured CDN URLs
    captions/                       # reviewed WebVTT tracks
    resumes/                        # selected public-ready PDFs only
  scripts/                          # content/media validation, asset inventory
  tests/                            # meaningful unit/component tests
  e2e/                              # navigation, résumé, case study, degradation
  docs/                             # content guide, release/rollback runbook
  .github/workflows/ci.yml
  package.json / lockfile / tsconfig.json
  next.config.ts / lint and test configuration
```

Never configure `public` or the server root to point at the whole workspace. Do not recursively copy `Resume`, `.setup`, `assets/avatar/preview`, archives, or raw extraction data into deployment output.

## 14. Component hierarchy

```text
RootLayout (server)
  SkipLink
  FloatingNavigation (small client controller + semantic anchor list)
  Main
    LandingPage (server)
      HeroSection
        ProfileIntroduction / HeroActions
        HeroVisual
          StaticAvatarPoster (present from first render)
          DeferredAvatarBoundary (client)
            AvatarCanvas / AvatarModel / SceneLighting
          SkillOrbit (small DOM/SVG layer, configured skill IDs)
          VisualMotionControl (stationary, accessible)
      InternshipSection / ExperienceCard
      SpecializationSection × 3 / FeaturedProjectCard / ProjectCard
      ResearchSection / ResearchEntry
      AboutSection / EducationSection / SkillsSection / ContactSection
    ProjectPage (server, alternative route)
      ProjectHeader / CaseStudyContents / DemoVideo
      CaseStudyBody / ArchitectureFigure / ScreenshotGallery
      RelatedProjects / ProjectContact
    ResumePage (server, alternative route)
      ResumeOptionList with direct view/download links
  Footer
  ResumeDialogController / ResumeDialog (client, shared across routes)
```

`Button` versus `Link` follows semantics: actions use buttons, destinations use anchors. Prefer a descriptive project link over nested interactive elements inside an all-clickable card. Render skill SVGs as decoration when the same names already appear as text. Optional motion wrappers and scene bundles are not dependencies of core content components.

## 15. Content models and data schemas

### Contract conventions

- Stable string IDs, kebab-case slugs, explicit ordering, and `draft | published` editorial status.
- ISO dates; use a discriminated date precision (`year`, `month`, `day`) so unknown months are not fabricated. Ongoing engagement must be explicit, not inferred from missing end dates.
- Distinguish a work's state (`proposed`, `in-progress`, `completed`, `maintained`, `archived`) from whether its page is published.
- Optional values are omitted, not empty links or invented text. Media IDs reference one central registry.
- Internal evidence belongs to build-only content. Strip it when deriving public records and client props.

Proposed representative types; implementation must validate them at build time:

```ts
type Category = 'full-stack' | 'blockchain' | 'ai-ml' | 'research';
type EditorialStatus = 'draft' | 'published';
type PartialDate =
  | { precision: 'year'; value: string }       // YYYY
  | { precision: 'month'; value: string }      // YYYY-MM
  | { precision: 'day'; value: string };       // YYYY-MM-DD
type Period = {
  start: PartialDate;
  end: { kind: 'ongoing' } | { kind: 'date'; date: PartialDate };
};
type Evidence = {
  sourceIds: string[];                        // local Sxx references
  review: 'needs-review' | 'approved' | 'excluded';
  note?: string;                             // internal only
};
type Claim = {
  text: string;
  kind: 'qualitative' | 'quantitative';
  evidence: Evidence;
  measurement?: {
    method: string; baseline?: string; sample?: string;
    environment?: string; limitations: string;
  };
};
type Project = {
  id: string; slug: string; title: string; summary: string;
  editorialStatus: EditorialStatus;
  workStatus: 'proposed' | 'in-progress' | 'completed' | 'maintained' | 'archived';
  categories: Category[]; primaryCategory: Category;
  featuredIn: Category[]; order: number;
  period?: Period; role: string; teamContext?: string;
  skillIds: string[]; highlight: Claim;
  thumbnailMediaId?: string; videoMediaId?: string;
  screenshotMediaIds: string[]; architectureMediaId?: string;
  caseStudyFile: string;
  contributions: Claim[]; outcomes: Claim[];
  links: { repository?: string; live?: string; paper?: string };
  internshipIds: string[]; relatedProjectIds: string[];
  environment?: 'testnet' | 'prototype' | 'production' | 'local';
  seo: { title: string; description: string; ogMediaId?: string };
};
type ResumeVersion = {
  id: string; label: string; description: string; recommended: boolean;
  order: number; editorialStatus: EditorialStatus;
  pdfPath: string; downloadName: string; bytes: number;
  versionLabel?: string; updatedAt?: string;
};
type Skill = {
  id: string; name: string;
  group: string; iconMediaId?: string;
  evidenceProjectIds: string[]; evidenceInternshipIds: string[];
  orbit?: { enabled: boolean; ring: 1 | 2; phase: number; durationSeconds: number };
};
```

| Model | Additional required fields / rules |
| --- | --- |
| `Profile` | Name, current headline, degree summary, short/about bios, approved highlights, primary email, professional links, portrait/avatar media IDs, optional location. No inferred availability or public phone. |
| `Education` | Institution, degree, period/expected completion, location, optional approved grade/coursework/achievements, evidence. IIT Roorkee and KIIT are separate records. |
| `Internship` | ID/optional slug, organization, optional logo, role, engagement type, period, location/arrangement, overview, responsibilities, individual contributions, skill IDs, approved outcomes, project IDs, optional detail file, evidence. |
| `ResearchEntry` | ID/optional slug, title, kind (`interest`, `ongoing-study`, `preprint`, `publication`), editorial status, abstract/summary, methods, verified authors/venue/date/DOI only where applicable, limitations, project IDs, optional detail file, evidence. |
| `MediaAsset` | ID, kind, local path or allowlisted URL, dimensions/aspect ratio, byte size, alt text or decorative flag, poster/caption/transcript links, source, license/permission, encoding, review status. |
| `SocialLink` | ID, accessible label, destination, icon ID, display order; allowlisted `https:` destinations or the intended email protocol. |
| `CaseStudy` | Validated frontmatter references project ID; structured prose covers problem/objectives/solution, features, architecture, contribution, decisions, challenges, results, limitations. Metadata remains in the canonical project record. |

### Build-time integrity checks

1. Unique IDs/slugs; every referenced skill, asset, related project, internship, and case-study file exists.
2. `primaryCategory` and every `featuredIn` category belong to `categories`; no duplicate featured record within one section.
3. Required public project fields and substantive narrative are populated. A missing thumbnail uses a truthful designed title/architecture preview, not a fake product screenshot.
4. All published claims are approved; quantitative outcome claims require measurement context, or are rewritten as approved qualitative contributions. A résumé claim is not independent performance verification.
5. Exactly one recommended **published** résumé; it is General Software Engineering initially. Each published PDF exists, is nonempty, and has the expected signature/type.
6. Published media paths are in the curated public allowlist. Alt text, decorative flags, captions/accessibility status, and licenses are explicit.
7. No `[TO CONFIRM]`, placeholder personal information, or private extraction text appears in generated HTML/client payloads.
8. Related projects resolve only to published routes; exclude the current project and deduplicate by ID.

### Initial editorial migration inventory

All rows below are candidates from `information.md`, not new project claims. Validate repository content and public links during the later content phase; no repository/live availability audit is implied by this plan.

| Work | Suggested categories | Initial treatment |
| --- | --- | --- |
| Aarambh | Full Stack | Strong case-study candidate: payment verification and preserving registration through payment failure. |
| TrackMyVehicle | Full Stack; AI/ML only if actual ML is confirmed | Real-time hardware/WebSocket/dashboard work; rule-based anomaly detection alone is not ML. |
| SahayBot | AI/ML, Full Stack | Multilingual welfare discovery and eligibility workflow; preserve actual scheme/language scope. |
| ResearchBuddy | AI/ML | Resolve four-versus-six-agent and model/UI versions before publishing an architecture. Name alone does not make it academic research. |
| HealthBridge | Blockchain, Full Stack | Testnet cross-chain records prototype; do not claim clinical security or production medical compliance. |
| TokenMaster | Blockchain, Full Stack | Sepolia NFT ticketing; transaction counts must remain labeled as test transactions. |
| Drishya | Full Stack | Movie discovery/interface performance; verify benchmark methodology before using percentages. |
| Food Panda | Full Stack | Supporting project; distinguish this personal application from employment or endorsement by the brand. |
| ScoreResume / ResumeIE | AI/ML | One provisional record until their relationship is confirmed; distinguish extraction from validated ranking/scoring. |
| BookLens | AI/ML | Recommendation methods; repository and evaluation evidence not yet supplied. |
| RankProp | AI/ML; Research only if substantiated | Document finding that tabular features outperformed image fusion; do not reverse it into a claimed accuracy gain. |
| Smart Hiring Assistant | None until confirmed | Proposed work, not a completed case study; avoid double-counting with ScoreResume. |

Use full supplied inventories for internships and education. Do not publish all eleven projects at equal prominence merely to fill cards: launch with the strongest ready cases, retain unfinished records as drafts, and keep every relevant completed experience represented.

## 16. 3D model integration strategy

### Asset-supported capabilities

Use the existing `assets/avatar/rahul-avatar.glb`, preserving its original. Its metadata reports a procedural, texture-free mesh and an `Idle` animation; direct GLB inspection confirms no skeletal skins. Therefore:

- Reuse the idle clip only after visual review confirms that its motion suits the hero.
- Implement cursor response as very small whole-model/root-group rotation, approximately ±4° yaw and ±2° pitch, with damping and a neutral resting pose. Fine pointers only; no device-orientation permissions.
- Do not promise articulated neck tracking, facial expressions, eye tracking, lip sync, or independent body-part animation. A future rigged asset would require a separate capability audit.
- Keep animation mixer transforms on a child group and cursor transforms on a parent group so they do not overwrite one another.
- Disable free orbit/pan/zoom controls in the landing hero. Scrolling or tapping the visual must not trap ordinary page navigation.

### Load and recovery lifecycle

1. Server-render a correctly sized portrait/model poster with the hero. Name, degree, text, and actions are ordinary HTML.
2. After hydration and initial critical content readiness, check motion preference, visual pause state, viewport proximity, data-saving signals where supported, and renderer availability. Avoid user-agent-based device classification.
3. On eligible desktop devices, defer the renderer chunk and GLB until after critical hero resources; on mobile/constrained connections, show the still with an explicit Enable 3D action. A missing network/device hint must not block the page or be treated as proof of high performance.
4. Import the browser-only scene from a small client boundary with `next/dynamic` and `ssr: false`, not from a server component. The [Next.js lazy-loading guide](https://nextjs.org/docs/app/guides/lazy-loading) describes deferred client components and libraries.
5. Keep the poster visible until the scene has rendered a usable first frame. Swap without changing container size or flashing an empty canvas.
6. Apply a bounded loading timeout (initial proposal: 10 seconds). On failed request, unsupported WebGL, context loss, or runtime error, restore/retain the still. Do not enter a retry loop; optional Retry is visitor-initiated.
7. Pause/unmount active animation work when the hero is offscreen, the document is hidden, the visitor pauses, or reduced motion becomes active. Cancel listeners/timers, dispose GPU resources on unmount, and prevent duplicate canvases after route transitions.

### Optimization targets

- Baseline source size is about 2.10 MiB. Preserve the original; generate a versioned runtime derivative, ideally ≤2.5 MB and preferably smaller if visual quality survives.
- Reduce draw calls before chasing file size: 164 meshes may create substantial overhead despite a modest download. Merge compatible static geometry/materials without breaking node animation tracks. Set an initial target around ≤60 draw calls, profiling the actual scene.
- Validate any geometry simplification against face, hair, hands, clothing, and the accepted silhouette. Compression is useful only if decoder cost and compatibility are justified.
- Textures are currently absent: do not introduce texture compression dependencies for this asset. For future textured models, evaluate resized atlases and KTX2/Basis only when beneficial.
- Use restrained hemisphere/key/fill lighting; avoid postprocessing, bloom, real-time reflections, expensive contact shadows, and a full environment map unless measured necessary.
- Cap device pixel ratio initially near 1.5 on desktop and 1 on constrained devices. Reduce quality or return to the poster when sustained frame performance is poor; do not benchmark hardware invasively.
- Aim for a stable 30 fps floor when active on agreed reference hardware, with 60 fps as a desirable result. Preserve input responsiveness over scene fidelity.
- Static/paused scene: on-demand rendering. Active idle animation requires frame updates; `frameloop="demand"` alone does not animate a mixer. Schedule/invalidate only while needed and stop when idle. See [R3F performance guidance](https://r3f.docs.pmnd.rs/advanced/scaling-performance).

### Required skill icons orbit

**Composition:** Rahul is the center; skill badges follow one or two slow elliptical paths within the hero visual. Initial set: **React, JavaScript, Python, AI/ML**. Optional later additions from approved skills: TypeScript, Node.js, Solidity, Docker. Limit the desktop composition to roughly 4–6 visible badges; do not turn every listed skill into a planet.

- Skill names, assets, ring assignments, phases, and durations come from the central skill configuration. No icon hardcoding inside the scene component.
- React/JavaScript/Python may use appropriately licensed local brand SVGs. AI/ML is a capability, not a single brand: use a neutral neural-node/chip glyph with an explicit AI/ML text label. Follow brand permissions and preserve recognizable silhouettes.
- Recommended implementation: a bounded DOM/SVG orbit overlay around the deferred canvas. It is lighter than 3D icon meshes, accessible to maintain, and works around a still portrait too. Keep the visual layers separate from the document's semantic skill list.
- Use transform-based elliptical motion with counter-rotation so badges stay upright; subtle depth may be expressed through small scale/opacity differences. Do not add a physics engine, orbital accuracy, trails, sound, particles, or star backgrounds.
- Initial durations: 28–45 seconds per revolution, staggered by configured phase. These are design defaults to validate for distraction, not simulated astronomical measurements.
- Reserve a face/head exclusion zone and safe margins around the visual. Use partial arcs or slightly offset centers if a complete ellipse would cross Rahul's face. No badge may obscure hero text, controls, or the motion toggle.
- Treat orbit badges as decorative duplicates: `aria-hidden`, no moving focus targets, no click requirement, and no pointer capture. A stationary text list or the Skills section communicates the same capabilities. Optional labels can remain visible; do not rely on hover tooltips.
- Provide a stationary keyboard-operable **Pause animation / Resume animation** button that controls both model and orbit. Do not rely only on pausing while hovered. A persistent animation beside content needs a visitor-controlled stop/pause mechanism.
- Pausing freezes the orbit and stops the idle/cursor movement; it must actually stop frame work. Remember the choice for the current session if storage is available, without depending on storage.
- Reduced motion: stationary arranged badges and still avatar; disable rotation, parallax, idle loops, and cursor response. An OS reduction preference must not be silently overridden.
- Mobile: use a sparse stationary cluster/chips by default. If the visitor enables 3D, keep skill badges stationary to preserve space and interaction clarity. Tablet/desktop motion is enabled only when eligible.
- Failed WebGL: the same composition can surround the poster, with motion only if otherwise eligible. Failed icon: preserve the text label and remove the broken image.

The model and icons are the one expressive visual; surrounding UI remains calm. The exact ellipse geometry, mesh likeness, and motion amplitude need visual QA after approval, not extra architectural infrastructure.

## 17. Animation strategy

| Element | Default behavior | Reduced-motion / failure behavior |
| --- | --- | --- |
| Anchor navigation | Native scrolling with short smooth behavior where permitted. | Immediate anchor jump. |
| Active section indicator | Brief 150–220 ms change; shape/weight and color. | Immediate update. |
| Cards | 120–180 ms border/background change; optional 2 px lift on fine pointers. | Color/border only; no lift. |
| Section introduction | At most one 200–350 ms small entrance per section. | Fully visible immediately. |
| Résumé dialog | 150–200 ms opacity and minimal scale if useful. | Immediate appearance or minimal opacity. |
| Route navigation | Native route transition; optional brief enhancement later. | Content available immediately. |
| Avatar and skill orbit | Section 16 limits, visible pause control. | Static composition. |
| Architecture diagrams | Static diagram initially; optional labeled exploration later. | Complete static/text equivalent. |

Content must be visible in the server HTML and usable if animation scripts never run. Avoid initializing essential content at permanent opacity zero. Apply `prefers-reduced-motion` in CSS and explicit scene logic. Motion's global reduction policy does not stop CSS keyframes or Three.js loops; implement each separately. The [Motion accessibility guide](https://motion.dev/docs/react-accessibility) supports the library's reduced-motion policy and hook.

Use a shared easing/duration scale; avoid large spring overshoots, stagger delays across entire paragraphs, parallax in the MVP, and animations that hold a visitor's focus. No long intro, continuously moving page background, or scroll-driven reading gate. Apple's [motion guidance](https://developer.apple.com/design/human-interface-guidelines/motion) informs the restraint; specific timings here are project design judgments.

## 18. Video and media management strategy

### Project demonstrations

- Prefer 30–60 seconds: identify the problem, show the core workflow, highlight one engineering decision, and end with the outcome/limitations. Longer technical demonstrations remain supported.
- Videos are not required to create a useful case study. Ship truthful screenshots/architecture/prose while media is pending; avoid fake demo footage or an empty player.
- Use existing project assets and verified behavior. Producing videos is separate authorized work after the content exists; this task does not invoke the video-generation skills or begin production.
- Treat supplied NTU introduction footage as unreviewed source material, not ready project demonstrations. Review personal information, relevance, and public suitability before any use.

### Delivery contract

| Asset | Delivery / validation |
| --- | --- |
| Demo video | Native controls, responsive fixed aspect ratio, `playsInline`, no autoplay, no forced audio. |
| Poster | Optimized still, explicit dimensions, honest preview and useful alternative context. |
| Sources | Broadly compatible MP4/H.264/AAC baseline; optional WebM variant if measured useful. |
| Loading | Poster first; `preload="none"`; attach source on play/near viewport as appropriate. Avoid fetching all project videos from the landing page. |
| Accessibility | Reviewed WebVTT captions for meaningful speech/audio before publication; transcript and description of essential visuals. Provide audio description where applicable AA criteria require it. |
| Controls | Keyboard-usable playback, volume, captions, and fullscreen; no custom player in MVP. |
| Failure | Clear local playback message plus screenshots/transcript/direct alternate link when available. |

Aim for a 720p/1080p rendition chosen for screen content readability. Initial budget: roughly 8–20 MB for a one-minute web demonstration, adjusted after encoding and visual QA. Host small bounded files with the app initially if delivery/usage terms permit; move large or frequently played videos to object storage/CDN when necessary. That storage is media delivery, not an application database. Confirm byte-range support, correct MIME types, caching, cross-origin captions/CORS, and actual playback on Safari/iOS.

Image policy: AVIF/WebP with appropriate fallback, source dimensions, responsive `sizes`, lazy loading below the fold, and loading priority only for a genuine hero LCP asset. Crop portraits carefully and do not upscale thumbnails unnecessarily. Architecture diagrams should be authored/compiled as SVG or PNG at build time with a readable textual equivalent; do not ship a heavy diagram renderer solely for static diagrams.

Registry metadata includes source, license/permission, dimensions, aspect ratio, byte size, captions, and approval. Cache versioned media immutably, update references when replacing it, and keep originals outside `public`. Never place secrets, real client records, medical data, résumé training examples, or proprietary internship screenshots into demonstrations.

## 19. Role-specific résumé system

### Initial options and candidate source files

These files already exist. Mapping is provisional pending a visual/public-content review; original filenames are not deployment paths.

| Option | Focus | Existing candidate |
| --- | --- | --- |
| General Software Engineering — recommended | Broad engineering, application development, delivery, and problem solving. | `Resume/New Resumes/Rahul_s_SDE Resume.pdf` |
| Full-Stack Development | Frontend, APIs, databases, integrations, and deployment. | `Resume/Rahul_s_FullStack_MERN_ Updated.pdf` |
| Blockchain Development | Smart contracts, blockchain applications, and security tooling. | `Resume/Rahul's Blockchain.pdf` or an approved revision |
| Artificial Intelligence and Machine Learning | Agents, retrieval, ML, and model adaptation. | `Resume/New Resumes/Rahul_s_Ai_resume.pdf` |

Final PDFs must be current, internally consistent, searchable, readable on mobile, and intentionally public. Confirm whether any phone/address/identifier should remain in them. Do not silently rewrite the PDFs during website implementation. Copy only selected approved versions into `public/resumes` using clean versioned filenames.

### Behavior

1. Each **Get Résumé** link has `/resume` as its real fallback destination. With successful client enhancement, intercept its activation and open the shared selector. Do not intercept modified clicks intended for a new tab.
2. Default to General Software Engineering on each new opening. Exactly one recommended option; no inferred role based on visitor behavior.
3. Use a labeled native radio group for the four descriptions. Standard arrow keys change selection, Tab reaches actions, Space selects. Keep PDF actions separate from the choice.
4. **View résumé PDF** opens the selected same-origin PDF, preferably in a new tab with a visible/screen-reader indication and appropriate `rel`; let the browser choose its PDF viewer. Do not build an embedded PDF renderer.
5. **Download PDF** uses a real same-origin anchor with a meaningful `download` filename. The browser may still choose preview behavior on some mobile platforms; provide the direct PDF link as the usable fallback. If a forced attachment is later required, implement a host header/alternate file path and test it explicitly.
6. Show file type and available size/version metadata. Derive sizes from files; do not fabricate update dates.
7. If a configured file is missing, validation blocks publication. In development, hide its action and show the pending state. Do not ship four apparently active choices that lead to missing PDFs.
8. Adding a future **AI and Blockchain** version adds a configuration record and approved file, without editing dialog logic. Additional choices use a scrollable dialog body on short screens.

### Dialog accessibility

One dialog, explicit heading/description, sensible initial focus inside, background inertness, contained Tab/Shift+Tab sequence, Escape and visible Close, and focus restored to the originating trigger. Backdrop dismissal is optional convenience, never the sole exit. Lock background scrolling without layout shift; preserve page position and safe-area padding. See the [WAI-ARIA modal dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).

If a mobile navigation disclosure is open, close it before opening the dialog. Without JavaScript or if the enhancement fails, `/resume` supplies all published options with direct view/download links; core résumé access is never modal-dependent.

## 20. Responsive design strategy

Use mobile-first CSS and content-driven breakpoints; the following are starting points, not device detection.

| Width | Layout / navigation / visual |
| --- | --- |
| 320–639 px | Single column; Home + Sections disclosure; text/actions first; compact still; stationary skill cluster; stacked timeline/cards. |
| 640–1023 px | One or two columns when readable; full nav only if all labels and hit areas fit; still/opt-in 3D initially. |
| 1024 px and above | Two-column hero, full six-link floating nav, eligible deferred 3D/orbit, restrained grid with flagship span. |
| Wide desktop | Max-width containers; no stretched prose or oversized avatar. |
| Short landscape / zoom | Content height grows normally; dialog body scrolls; nav disclosure used when labels no longer fit. |

Desktop navigation is `fit-content` within viewport margins, centered near the top with safe-area support. Mobile's compact control opens a panel containing Home, Internships, Full Stack, Blockchain, AI/ML, Research in exactly that order. Avoid six squeezed icon-only buttons. A no-JavaScript `<details>` disclosure is an acceptable baseline.

Use native anchor destinations (`/#full-stack`, etc.) on every route. On the landing page, an IntersectionObserver selects the section near the upper content region, accounting for nav height; fall back deterministically to the preceding primary section. About/education/skills/contact keep Research as the last primary section or show no active item consistently. Never label a primary section active merely because a related project belongs to it on a detail page.

Set scroll padding/margins so anchor headings and focus are not covered. Active items use `aria-current="location"` on the landing page and a visual cue beyond color. Scroll-spy updates do not steal focus or push history entries on every scroll. Explicit clicks preserve meaningful hash navigation and browser back behavior; cross-route links land at the requested anchor after rendering. Close mobile disclosure on selection; focus the target heading after a user-initiated enhanced jump where appropriate, never on passive scrolling.

Support browser zoom/reflow, text-only enlargement, long titles, wrapping tag lists, responsive video, and horizontally scrollable **local** code/diagram regions where unavoidable. The page itself must not develop horizontal overflow. Test portrait, landscape, safe areas, and touch operation; no hover-only content or drag-to-navigate requirement.

## 21. Accessibility strategy

Target applicable [WCAG 2.2 AA requirements](https://www.w3.org/TR/WCAG22/), using web CSS pixel/text definitions rather than copying native point thresholds.

- Semantic landmarks, one page H1, ordered headings, skip link, real links/buttons, list semantics for timelines and skills, meaningful labels.
- Keyboard operation with visible focus; anchor headings and focused controls stay clear of floating UI. No focus movement on hover or scroll.
- Normal text contrast ≥4.5:1; qualifying large text ≥3:1; required control/indicator contrast ≥3:1. Color does not carry meaning alone.
- Comfortable 44 px control targets; meet applicable AA target-size/spacing requirements and verify densely packed navigation.
- Text resize/reflow at 200% and an effective 320 CSS px viewport; no disabled zoom or fixed-height text clipping.
- Dialog behavior follows Section 19. No positive `tabindex`, nested dialogs, or moving orbit links.
- Images have contextual alternatives; decorative avatars/icons may be hidden when redundant. If the poster serves as Rahul's portrait, give one concise alternative and avoid duplicating it on canvas.
- Treat the scene as decorative enhancement. A stationary skills list and ordinary text communicate everything essential; no canvas-only information.
- Pause continuously animated visual elements and respect OS motion preferences across CSS, Motion, and Three.js. Support preference changes during the session.
- Captions/transcripts and descriptions of essential visual content accompany published videos as applicable. The initial component supports absent tracks, but a narrated release video requires reviewed captions.
- Support forced colors and an opaque navigation fallback; never rely on glass blur for legibility. Increased-contrast media queries enhance controls where supported.
- Accessible PDF reading order/tagging is preferred; HTML profile/résumé summary remains available if supplied PDFs have accessibility limitations. Record unresolved PDF issues rather than claiming full document conformance.
- Validate with keyboard, NVDA/Chrome or Edge on Windows, VoiceOver/Safari on Apple devices when available, and automated axe. Document any unavailable device coverage before release.

Do not equate a 100 accessibility score with conformance; verify the actual journeys manually.

## 22. Performance optimization strategy

### Provisional budgets

Budgets are implementation gates to investigate, not reasons to delete required content or silently weaken accessibility. Measure production-compressed transfer sizes, not raw development files.

| Resource / behavior | Initial target |
| --- | --- |
| Initial route JS excluding deferred 3D | ≤180 KB gzip total including framework, subject to actual framework baseline. |
| Initial CSS | ≤40 KB gzip. |
| Critical mobile transfer before optional media | ≤600 KB excluding subsequently requested PDFs/videos/3D. |
| Hero still | Prefer ≤150 KB with legible acceptable quality. |
| Card previews | Generally ≤100 KB each at their rendered size. |
| Runtime GLB | ≤2.5 MB baseline target; original currently about 2.21 MB decimal. |
| 3D renderer/loader | Separate chunk; no 3D bytes required for initial text rendering or project-only routes. |
| Video | No video payload before visitor playback/intent under the selected load policy. |
| Font | System stack: zero custom font transfer in MVP. |
| Layout stability | Reserve poster/canvas/card/video dimensions; avoid content shifts during nav/dialog/media updates. |

Implementation measures:

1. Render text and case studies at build time. Keep the root layout and long prose outside client islands.
2. Inspect production bundles; avoid importing Three.js through a shared barrel, client content module, or global navigation.
3. Defer 3D until critical content is ready, not merely until the client module evaluates. Prevent idle loading from racing hero image/CSS on slow links.
4. Keep video bytes and PDF bytes off landing-page load. Avoid aggressive route/media prefetch that pulls all case studies or scenes into the session.
5. Deliver responsive, dimensioned images; lazy-load below the fold. Use the selected hosting mode's valid optimization strategy.
6. Use IntersectionObserver rather than scroll-event state updates on every pixel; update React state only on actual section changes.
7. Use transforms for orbit movement without per-frame React rerenders. Stop animation/GPU work when hidden, paused, or offscreen.
8. Cache hashed app assets and versioned media for long periods. Keep HTML caching aligned with deployment invalidation; changing a PDF creates a new filename/reference.
9. Avoid layout-heavy effects, repeated backdrop filters, unbounded shadows, synchronous loaders, and main-thread parsing of large media/data.
10. Measure after functional work and after each significant media/scene change; profile real input while the model/orbit runs.

The numeric Web Vitals/Lighthouse criteria and repeatable conditions are in Section 25. If the scene breaks them, first reduce draw calls, resolution, and concurrent motion, then use the established static/opt-in policy on affected configurations. Record any justified budget adjustment with measured evidence.

## 23. SEO strategy

- Build-time unique titles/descriptions for the landing page and every published project. Draft title pattern: `Project Name — Rahul Yadav`; homepage describes IIT Roorkee and relevant engineering work without keyword stuffing.
- Set canonical origin from one validated deployment configuration. Do not hardcode a guessed domain or publish preview-origin canonicals.
- Open Graph and social card images: 1200×630 candidates with readable title/name, accessible text metadata, and truthful imagery. A project-specific image may derive from its canonical preview and title; generic fallback is valid.
- Generate sitemap entries only for public canonical HTML routes. Exclude drafts, private inputs, hash anchors, and absent optional pages. Robots permits public assets/pages; preview environments use host access controls where available and `noindex`/robots protection. Robots alone is not privacy protection.
- Use `Person` and `WebSite` structured data for supported facts, `CreativeWork`/`SoftwareSourceCode` for projects when appropriate, and `ScholarlyArticle` only for an actual verified publication. `sameAs` uses supplied professional profiles.
- Breadcrumbs and related project links aid discovery; each case study is complete when opened directly. Static content is readable without waiting for hydration.
- Use the [Next.js metadata APIs](https://nextjs.org/docs/app/getting-started/metadata-and-og-images) for route metadata and share assets. Keep generated images compatible with the selected rendering/export mode.
- Descriptive filenames and slugs, meaningful image alternatives, proper `lang="en"`, favicon, semantic headings, valid status codes.
- Link checks and social preview verification are release tasks. External project links supplied in resumes have not yet been confirmed live.
- No fabricated ratings, endorsements, job titles, awards, affiliations, or publication metadata. No promise of a search ranking or indexing deadline.

## 24. Security considerations

The attack surface is intentionally small: static public content, bounded client interactions, no account or data-submission service.

| Concern | Planned control |
| --- | --- |
| Private source disclosure | Private source repo by default; curated public asset list; artifact review excludes Resume/, .setup/, raw evidence, original applications, and internal notes. |
| Secrets | No API keys required in the public app. Treat every `NEXT_PUBLIC_*` value as public; keep any deployment credentials in the platform/CI secret store. |
| Dependencies | Stable compatible versions, one lockfile, reproducible installs, automated update review, and vulnerability triage. No alpha scene stack. |
| Markup injection | Trusted local content only, safe Markdown renderer, no arbitrary HTML/remote MDX, escaped structured data. |
| Unsafe links/assets | Allow intended URL protocols/origins; sanitize any imported SVG, prefer vetted local glyphs, avoid arbitrary iframe embeds. |
| External tabs | Appropriate `rel="noopener noreferrer"` when opening new contexts; signal new tabs. |
| Demo safety | Link to external demos or show videos initially. Any later embed uses a minimal allowlist/sandbox and excludes sensitive real data. |
| PDFs/media | Publish only approved files; inspect for private data and metadata; supply correct MIME types and expected paths. |

Plan HTTPS and host-configured headers: Content-Security-Policy, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, framing protection through CSP `frame-ancestors 'none'` (and optional legacy equivalent), and a restrictive Permissions-Policy for unused camera/microphone/geolocation features. HSTS follows stable HTTPS/domain validation; do not preload a domain casually.

CSP must match actual Next.js scripts, styles, scene loaders, images, and media origins. Start in report-only testing, identify required resources, and enforce a tested policy. Prefer self-hosted assets; add blob/worker/decoder allowances only if actual loaders need them. A strict per-request nonce can force request-time rendering and conflict with static delivery: choose build-compatible hashes where feasible or document the narrow required inline allowances and residual trade-off. Do not claim a copied strict policy works without testing. [MDN's CSP reference](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy) explains the resource-control mechanism.

No analytics by default. If later requested, compare current privacy-conscious options, cost, cookies, and data practices before enabling one; avoid session replay, fingerprinting, and individual recruiter tracking. Contact remains email/social links unless a concrete need justifies a service.

## 25. Testing strategy

### Validation layers

| Layer | Meaningful checks |
| --- | --- |
| Content/build | Schemas, duplicate slugs, category relationships, missing files, unapproved claims, leaked placeholders/private paths, résumé PDF signatures, published route completeness. |
| Static checks | TypeScript, configured lint, production build, dependency review. |
| Unit/component | Publication filtering, related-project deduplication, recommended résumé selection, unavailable files, dialog selection/dismiss/focus behavior, capability/motion state transitions. |
| End-to-end | Critical flows below using production output, desktop/mobile viewport coverage, and failure injection. |
| Accessibility | axe on main routes/dialog plus manual focus, screen reader, contrast, zoom, captions, pause/reduced-motion checks. |
| Visual | Representative screenshots for desktop/mobile hero, nav expanded/collapsed, cards, case study, résumé dialog, still/3D variants; inspect actual renders. |
| Performance | Lighthouse production audits, bundle/resource waterfall, scene profiling, and input responsiveness during motion. |
| Deployment | Direct project URL refresh, actual PDF response/download, MIME/caching/security headers, 404 status, canonical/OG/sitemap/robots. |

Do not add tests for every CSS class or snapshot that duplicates component implementation. Cover behavior with real failure cost and required release checks.

### Critical end-to-end flows

1. Landing → each of the six nav anchors; correct order, visible destination, active indicator, browser Back, no focus theft while scrolling.
2. Mobile disclosure → Research; keyboard/touch open/close, Escape, target focus behavior, no clipping.
3. Open a case study from a card; load that URL directly in a fresh session; refresh it; follow a nav link back to the correct landing anchor.
4. Trigger Get Résumé from hero, footer/contact, and project page; default to General, select every option, verify View destination and downloaded nonempty PDF bytes/filename. Test a real mobile PDF viewer separately.
5. Dialog Tab/Shift+Tab containment, radio arrows, Escape/Close, background inactivity, trigger focus restoration, scroll position preservation, short-height scrolling.
6. Block GLB/chunk requests and disable WebGL; verify still, text, links, and résumé remain usable without repeated errors or retries.
7. Reduced motion before page load and toggled during the session; no orbit, idle, cursor response, or smooth scroll; no hidden content. Pause/Resume button actually changes animation work when motion is eligible.
8. Scroll hero offscreen and hide the document; verify active scene/orbit stops. Return to a stable state without time-step jumps or duplicate render loops.
9. Video poster/playback, controls/captions/transcript, load failure, and screenshots fallback; no audible autoplay or premature large transfer.
10. JavaScript disabled: core HTML, anchors, project routes, email/professional links, `/resume`, and direct PDFs work. Verify the fallback page rather than expecting a modal without scripts.
11. Unknown/draft project returns real 404. A cross-category project has one canonical route and no repeated underlying record.

### Browser and device matrix

- Chrome and Edge on Windows; Firefox desktop; Safari on macOS/iOS; Chrome on Android, using current stable versions at verification time.
- Playwright Chromium/Firefox/WebKit for automation; WebKit automation does not replace a real Safari/iOS pass for WebGL, glass, PDF, and video behavior.
- Viewports: approximately 320, 390, 768, 1024, 1440, and 1920 CSS px; include short landscape, 200% zoom, and 400% zoom/reflow at a suitable desktop width.
- At least one real mid-range/low-power mobile device and a typical integrated-GPU laptop when available. Record hardware/browser, untested coverage, and any required fallback rather than claiming universal verification.

### Performance measurement protocol

- Use a production build in a clean browser profile, extensions disabled. Record browser, Lighthouse version, hardware, viewport, network/CPU throttling, hosting location, build SHA, and cache state.
- Audit homepage, a representative rich case study, and `/resume`. Run three cold-cache mobile-preset audits per representative route; target a median ≥90 in all four requested categories and investigate outliers. Include desktop audits as a supporting check.
- Measure the actual default experience; separately audit eligible 3D enabled, paused, and static fallback states. Do not turn off production features only to produce a score.
- Target LCP ≤2.5 s and CLS ≤0.1 in the representative lab profile; use interaction traces and real-user data when available for the INP ≤200 ms target. Lighthouse's lab blocking metrics are diagnostics, not field INP certification.
- Confirm no scene/decoder/video fetch blocks critical hero content, and capture frame/main-thread behavior while navigating and opening the dialog with the orbit active.
- Field Web Vitals are a later monitoring signal if traffic is sufficient; a new personal portfolio may lack meaningful field percentiles. Document that limitation.

CI order: reproducible install → content/media checks → typecheck/lint → meaningful tests → production build → critical E2E/axe → selected performance checks/artifact review. Keep slow full-browser/manual checks as explicit release gates rather than rerunning them after every prose edit.

## 26. Deployment strategy

1. After plan approval, initialize/configure the selected app in the workspace while preserving source material. Use private Git history by default; decide separately whether a sanitized public source repository is desired.
2. Choose Vercel's standard Next.js deployment as the default, with prerendered content and no application backend. Use supported Node/package-manager versions and the committed lockfile.
3. Pull-request previews are noindex and protected where possible. Preview builds may contain draft work but must not expose private inputs; do not treat noindex as access control.
4. Build once from reviewed source; run CI and review generated HTML, public files, client payloads, PDF paths, scene chunking, and headers. Publish only approved content.
5. Configure production canonical URL, domain/DNS, HTTPS, redirects, security/caching headers, and status handling for nested routes. Do not invent a domain; use the actual host URL until one is selected.
6. Verify production using the key journeys in Section 25, including direct project refresh, all PDFs, video byte ranges, static fallback, social cards, and real 404 behavior.
7. Preserve a known-good deployment and release/build identifier. Roll back atomically to it if critical routing, résumé, rendering, or content problems appear; keep previous versioned media available during transition.
8. Document how to add content, replace a résumé/model, update dependencies, run checks, deploy, and roll back in a short maintenance runbook.

If a generic static host or Sites is selected later, use the static-export branch of the architecture: deploy only `out/`, with host-managed headers/redirects and preoptimized images. Validate nested URL behavior and actual 404 responses, not a blanket SPA fallback. Sites-specific registration/manifest/source-packaging would follow its workflow only after that hosting path is chosen and the work is authorized.

This planning task creates no hosting account/site, DNS record, repository, CI job, or deployment. Subsequent public release follows Rahul's reviewed scope and explicit content/deployment instructions.

## 27. Development roadmap

**Gate 0 — Plan approval:** Rahul reviews this document and approves implementation or requests revisions. No implementation phase starts before this gate. Resolve content questions incrementally; architectural progress should not be blocked by an optional metric or missing video.

### Phase 1 — Foundation

**Dependencies:** Approved plan; rendering/hosting mode selected; supplied sources available.

**Deliverables:** App skeleton, design tokens, typed content/contracts, validation, reusable foundations, basic CI, documented content guide.

**Tasks:**

- Verify stable Next/React/Fiber compatibility, package manager, and runtime; create one lockfile.
- Establish private-source/public-output separation and ignore rules before committing source inputs.
- Create semantic layout, containers, typography, buttons/links, badge, section, and card primitives.
- Model profile, internships, education, skills, projects, research, résumé, and media; migrate approved facts and retain disputed data as drafts.
- Create content selectors and build-time validation; define route/slug contracts and asset registry.
- Set up typecheck, lint, test harness, production build, and CI foundation.

**Completion criteria:** Clean build/checks; representative content validates; no private source is in public output; tokens render legibly at mobile/desktop sizes; architectural decisions recorded. No polished pages or 3D dependency is needed to close this phase.

### Phase 2 — Landing Page

**Dependencies:** Phase 1; approved core identity, educational summary, experience wording, initial project candidates; portraits available.

**Deliverables:** Complete responsive overview with static hero visual, six-item floating navigation, all core sections, working professional/contact links.

**Tasks:**

- Build identity-first hero and truthful highlights; use poster without waiting for 3D.
- Implement desktop nav/mobile disclosure, anchor offsets, scroll-spy, cross-route-safe links, skip link, and keyboard behavior.
- Render internships in reverse chronology with personal contributions and technologies.
- Render Full Stack, Blockchain, AI/ML, and Research using canonical content and shared cards.
- Add concise About, Education, grouped Skills, Contact, and footer.
- Keep not-yet-ready projects unpublished. Provide `/resume` destination wiring with direct approved links as available; modal comes in Phase 4.

**Completion criteria:** Identity/résumé/contact discoverable immediately; all required sections present; mobile/keyboard anchors work; no placeholder credentials, broken card routes, or repeated project records; layout works without motion/WebGL.

### Phase 3 — Detailed Pages

**Dependencies:** Phase 2; sufficient verified content for selected cases; repository/version clarification for ambiguous projects.

**Deliverables:** Generated shareable project routes, reusable case-study template, media/diagram presentation, related work, correct 404 behavior.

**Tasks:**

- Implement static params, canonical detail records, metadata hooks, back-to-section and related links.
- Author selected studies around problem, architecture, personal contribution, decisions, challenges, results, and limitations.
- Add native video/poster/captions support, screenshot gallery, and build-generated diagrams with text equivalents.
- Validate actual external links and suppress unavailable demos. Keep new videos as pending media rather than block truthful prose publication.
- Distinguish testnet/prototype status and sanitize examples/screenshots.

**Completion criteria:** Every published landing card opens a substantive dedicated page directly and on refresh; related links resolve; architecture/contribution are clear; media is responsive and fail-safe; missing content does not generate empty pages. At least one ready flagship per populated specialization; research may remain a truthful interests section.

### Phase 4 — Résumé System

**Dependencies:** Phase 1 content model and Phase 2/3 triggers; four selected public-ready PDFs.

**Deliverables:** Central selector dialog, shared `/resume` directory, verified viewing/downloading for four initial roles.

**Tasks:**

- Review final file mappings and consistency; copy approved versioned files into curated public paths.
- Build config-driven options, default General recommendation, selection/action behavior, and file metadata.
- Implement focus management, dismissal, background inactivity, scroll locking, mobile-height handling, and trigger restoration.
- Enhance every Get Résumé link while preserving the fallback route and modified-click semantics.
- Test actual PDF responses and download bytes, plus mobile preview behavior.

**Completion criteria:** All four choices work from every trigger; General is default/recommended; keyboard/dialog tests pass; missing assets fail the build; no-JavaScript direct access works; adding a fixture/config option proves extensibility without core component edits.

### Phase 5 — Interactive Experience

**Dependencies:** Phases 2–4; accepted still composition; existing GLB inspected and visual likeness reviewed; licensed icons selected; performance baseline recorded.

**Deliverables:** Optimized deferred avatar, orbiting React/JavaScript/Python/AI/ML icons, shared pause control, static/low-power/reduced-motion fallbacks, restrained micro-interactions.

**Tasks:**

- Derive runtime model/poster, inspect animation and transforms, reduce draw calls without breaking the idle clip.
- Build isolated R3F scene and capability/load/error states with bounded timeout and cleanup.
- Add small whole-model cursor movement and approved idle; no invented rig behaviors.
- Implement config-driven DOM/SVG ellipses, upright badges, safe composition, and stationary mobile/reduced-motion variants.
- Add pause control for all continuous hero motion and actual offscreen/tab-hidden suspension.
- Apply minimal card/nav/dialog transitions; measure scene resources, input responsiveness, and visual distraction.

**Completion criteria:** Orbit surrounds Rahul without obscuring text/face/actions; four requested skills recognizable; no moving focus targets; pause/reduced-motion and WebGL failure flows pass; no 3D dependency blocks hero or project routes; visual and performance targets met on agreed reference devices.

### Phase 6 — Production Readiness

**Dependencies:** Phases 1–5 complete for the intended polished release; reviewed public content/assets; hosting/domain decision.

**Deliverables:** Audited production build, SEO/share assets, verified security/caching configuration, completed test evidence, deployment and rollback runbook, public release when authorized.

**Tasks:**

- Optimize bundles/images/scene/video delivery; measure budgets and representative Web Vitals.
- Finish unique metadata, structured data, sitemap, robots, favicons, social images, canonical URLs.
- Audit keyboard, screen reader, contrast, zoom/reflow, captions, motion, PDF accessibility limits, browsers, and device fallbacks.
- Enforce tested headers/CSP, review dependencies/private-file exclusion, and finalize CI gates.
- Deploy preview, review all critical journeys, configure domain/HTTPS, publish reviewed output, and smoke-test production.
- Record known limitations and rollback steps; fix critical issues before release.

**Completion criteria:** Acceptance criteria in Section 31 pass with recorded evidence; no broken critical routes/PDFs, private-file exposure, or critical accessibility failures; Lighthouse targets met under documented conditions or any material exception explicitly reviewed before publication.

### Phase 7 — Optional Enhancements

**Dependencies:** Stable published release; actual content/use case and separate prioritization.

**Deliverables:** Only selected enhancements, each reusing existing content and preserving performance.

**Tasks:**

- Add derived `/recruiter` route and print stylesheet if it improves screening.
- Add substantive internship/research pages and real publications as supplied.
- Evaluate playground, richer diagrams, additional résumé categories, light appearance, or privacy-conscious analytics only for demonstrated value.
- Re-run affected accessibility/performance/SEO journeys; document new maintenance burden.

**Completion criteria:** Each approved enhancement has a defined user benefit, no second manually maintained biography, no regression in core journeys, and an updated content/deployment guide.

No fixed dates are invented. Estimate duration only after plan approval, chosen case-study count, and content/media readiness; external video creation and factual clarification are separate dependencies.

## 28. Prioritized implementation checklist

### P0 — Required functional milestone

- [ ] Obtain plan approval before application work.
- [ ] Choose render/hosting mode and compatible stable dependencies.
- [ ] Protect private inputs and create public asset/content allowlists.
- [ ] Establish tokens, typography, semantic primitives, schema validation, and one lockfile.
- [ ] Migrate approved identity, IIT Roorkee/KIIT education, and all relevant experiences.
- [ ] Build complete landing hierarchy and exact six-item navigation order.
- [ ] Add truthful specialization introductions, flagship candidates, canonical cards, and case-study routes.
- [ ] Support screenshots/diagrams/video with accessible media fallbacks.
- [ ] Select and verify four public-ready PDFs; implement shared selector and `/resume` fallback.
- [ ] Complete critical responsive, keyboard, link, and no-JavaScript journeys.

### P1 — Required polished public release

- [ ] Integrate existing avatar through a deferred isolated scene and accurate capability limits.
- [ ] Add orbiting React/JavaScript/Python/AI/ML icons from central skill data.
- [ ] Add pause/resume, stationary mobile/reduced-motion variants, and actual offscreen/hidden suspension.
- [ ] Verify WebGL/GLB/chunk failure recovery without content loss.
- [ ] Finish SEO, social assets, approved content review, security headers, privacy checks, and dependency review.
- [ ] Meet documented performance/accessibility targets; run critical tests and real-device checks.
- [ ] Publish approved output when authorized; verify direct URLs/PDFs/metadata/headers and rollback path.

### P2 — Later optional value

- [ ] Derived recruiter view/print format.
- [ ] Detailed internship/research routes when supported by sufficient public content.
- [ ] Additional résumé variants and publications.
- [ ] Playground, interactive diagrams, optional appearance, or justified analytics.

## 29. Required assets and information from Rahul

Do not ask Rahul to resend material already in this workspace. The table separates available inputs from decisions/content still needed.

| Item | Already available | Remaining review/input | Blocking point |
| --- | --- | --- | --- |
| Identity/contact | Name, email, GitHub, LinkedIn in `information.md`. | Approve short headline/bio; optional public location/phone preference. Default email-only. | Final copy review, not foundation. |
| Education | IIT Roorkee M.Tech and KIIT B.Tech; documented sources. | Current M.Tech CGPA and expected graduation confirmation if displayed. Omit disputed grade meanwhile. | Only disputed claims. |
| Internships | Nethermind/EPAM/Timechain descriptions and evidence. | Confirm Timechain role/completion/date discrepancy and permitted public details; final role wording. | Experience publication review. |
| Résumés | Multiple current/older PDF candidates. | Select one final public file per role; approve any privacy cleanup or later PDF edits separately. | Phase 4 completion. |
| Avatar | GLB, metadata, visual reference, inspection viewer. | Accept likeness/pose and idle composition; no new model required to start. | Phase 5 visual signoff. |
| Portrait fallback | Cropped/full PNG photos and avatar reference. | Choose portrait versus rendered-model still; derive compressed variants after approval. | Final hero presentation. |
| Skills/orbit | React, JavaScript, Python, AI/ML requested; many documented skills. | Confirm optional additional orbit skills; choose licensed icon sources. | Four requested skills already scoped. |
| Project priorities | Eleven candidate projects and one proposal. | Choose initial flagships, confirm personal role/team context, ready case-study count. Use candidates in Section 7 provisionally. | Content depth/launch scope. |
| Ambiguous projects | ResearchBuddy variants; ScoreResume/ResumeIE overlap. | Identify canonical implementation/version/name; provide source access if private. | Those specific cases, not all pages. |
| Case-study evidence | Résumé descriptions and repository/demo destinations for many projects. | Actual architecture, decisions, challenges, screenshots, outcomes with measurement method and limitations. | Substantive final case studies. |
| Media | Personal introduction videos inventoried; no project demos/screenshots established. | Public-safe project captures and narrated demos if desired; scripts/captions for final videos. | Video publication only; prose/stills can proceed. |
| Research | Documented interests and application statements. | Actual thesis/current research details, authorship, advisor/venue permission, methods/results/publication links if any. | Any specific research achievement or publication. |
| Metrics | Several résumé-reported numbers. | Benchmarks, definitions, test conditions, baselines, sample sizes, or approval of qualitative wording. | Publishing each numerical outcome. |
| Branding | Dark palette and Apple-inspired direction. | Company logo sources/permission; avoid implying endorsement. | Final branded media. |
| Deployment | Proposed Vercel path. | Account/project destination, actual domain/DNS access when deploying, public release authorization. | Production deployment, not local work. |

Specific factual safeguards carried forward: Nethermind certificate supports 6 April–6 July 2026; EPAM supports 10 January–10 June 2025 and internship status; Timechain has a supported 2024 program period but unresolved final engagement wording. KIIT B.Tech CGPA 9.63/10 is documented; IIT Roorkee CGPA varies across supplied versions. Do not infer a current job-search status.

No verified publication is established by the supplied application documents. The Max Planck research statement and GAIED paper are third-party material, not Rahul's publications. Scholarship/fee-waiver requests are not confirmed awards. Preserve these exclusions in future content migration.

## 30. Technical risks and mitigation strategies

| Risk | Likelihood / effect | Mitigation / fallback |
| --- | --- | --- |
| Avatar blocks initial render or causes GPU cost | Medium / high | Independent HTML/poster, deferred scene, DPR/draw-call budget, opt-in mobile, failure boundary. |
| Many meshes despite small GLB | High / medium | Profile draw calls; merge compatible static meshes without destroying animation targets. |
| Unrigged mesh mistaken for character rig | High / medium | Restrict to supplied idle and whole-model response; future rigging is a separate scope. |
| Orbit becomes distracting or covers content | Medium / high | Slow 4–6 badge composition, face/CTA safe zones, pause control, static mobile/reduced-motion. |
| Paused visual still burns CPU/GPU | Medium / medium | Test actual frame-loop/CSS suspension, hidden/offscreen states, event cleanup. |
| Model optimization breaks idle/materials | Medium / medium | Preserve original, version derivative, compare stills and animation, validate before replacing runtime asset. |
| Conflicting résumé content or overstated results | High / high | Evidence-backed curation, disputed fields omitted, approved claims/measurement context required. |
| Missing demo/case-study material | High / medium | Prioritize ready cases, use true static visuals/prose, draft incomplete records, no empty routes. |
| Proprietary internship information exposed | Medium / high | Public-safe summaries, permission review, no internal code or screenshots by default. |
| Sensitive local documents copied publicly | Medium / critical | Private source repo, public asset allowlist, build artifact audit, sanitized public repository only if requested. |
| Static export assumes server image/headers | Medium / high | Choose one rendering mode; preoptimize/host-configure export features; test deployed nested routes and headers. |
| CSP breaks Next scripts or loader assets | Medium / high | Report-only validation, build-compatible script strategy, minimal allowlists, real production tests. |
| Browser chooses PDF preview over download | Medium / low | Same-origin download link, direct view fallback, actual mobile validation; host attachment path if explicitly needed. |
| External demos/repositories change | Medium / medium | Verify before launch, periodic manual review, optional fields, no runtime dependency on them. |
| Videos inflate bandwidth/cost or fail Safari | Medium / medium | Poster-first no-preload, compatible encoding, CDN only if needed, real-device/range testing. |
| Multi-category projects repeat or diverge | Medium / medium | Single canonical record, category IDs/selectors, deduplication, editorial limits on repeated flagships. |
| Dependency incompatibility | Medium / medium | Stable React/Next/Fiber alignment, lockfile, version checks and incremental upgrades. |
| High lab score masks interaction issues | Medium / medium | Test with active 3D, real inputs/devices, profile main thread; use field data when meaningful. |
| Portfolio expands beyond maintainable scope | Medium / medium | No backend/CMS/playground in initial release; phase gates and data-driven additions. |

## 31. Acceptance criteria

Each criterion is a release check with an observable result, not a claim that it already passes. Record evidence in the later release checklist.

| ID | Criterion | Verification |
| --- | --- | --- |
| AC-01 | Name, IIT Roorkee degree, concise engineering focus, résumé, professional links, and contact are immediately visible/useful. | Desktop/mobile visual review and ten-second profile scan; no media wait. |
| AC-02 | All six nav items appear in the exact requested order; active state and anchors work from landing/detail routes. | E2E, keyboard, direct hash URL, Back/refresh checks. |
| AC-03 | Landing page covers all relevant internships, specialization introductions/work, truthful research, education, skills, and contact. | Compare approved content inventory to rendered sections. |
| AC-04 | Every published card includes title, truthful preview, concise summary, relevant tech, key highlight, and working case-study link. | Content validation and route review. |
| AC-05 | Every published project has one unique direct URL with substantive architecture, contribution, decisions, challenges, results/limitations, and available code/demo links. | Open directly, refresh, examine content; no generic template-only narratives. |
| AC-06 | Four initial résumé choices are configured; General is recommended/default; View/Download work from every trigger and through `/resume`. | Interaction tests and real nonempty PDF responses/downloads. |
| AC-07 | The supplied avatar appears on eligible devices with limited supported interaction; core content does not depend on it. | Active-scene visual QA plus blocked GLB/chunk/WebGL tests. |
| AC-08 | React, JavaScript, Python, and AI/ML icons revolve around the avatar within the visual safe area. | Eligible desktop visual review; verify upright badges, no face/text/CTA obstruction, no gaming visual effects. |
| AC-09 | Pause stops both orbit/model work; reduced motion and default mobile presentation are stationary; hidden/offscreen work stops. | Preference/state tests plus frame/resource inspection. |
| AC-10 | Demo media uses poster-first responsive presentation, visitor playback controls, no audible autoplay, and required captions/descriptions. | Browser/device playback, network, keyboard, and media accessibility review. |
| AC-11 | All critical functions work at 320 px, tablet, desktop, short landscape, and relevant zoom/reflow settings. | Viewport/device/zoom matrix; no clipped nav/dialog or page overflow. |
| AC-12 | Keyboard/screen-reader journeys, focus, contrast, semantics, target sizing, dialog behavior, and motion controls meet applicable AA requirements. | Automated axe and documented manual checks; no critical unresolved blockers. |
| AC-13 | Lighthouse median targets are ≥90 across four categories on representative routes under recorded production conditions. | Three-run protocol from Section 25; investigate materially poor runs. |
| AC-14 | LCP/CLS targets met in agreed lab conditions; interaction responsiveness assessed with the scene active; field INP target tracked only when real data permits. | Performance traces/report; no false field-conformance claim. |
| AC-15 | Unique metadata, canonical URLs, OG images, sitemap/robots, supported structured data, and actual 404 behavior are correct. | Generated HTML, deployment responses, share preview checks. |
| AC-16 | Public output contains no private source documents, internal evidence, secrets, unapproved claims, or placeholder personal data. | Curated artifact/payload review and validation. |
| AC-17 | Typecheck, lint, meaningful tests, production build, critical E2E, and required release audits pass. | CI and recorded manual release evidence. |
| AC-18 | Deployment supports direct project URLs, all résumé files, tested headers/HTTPS, and documented rollback. | Production smoke test and runbook review. |
| AC-19 | New project/internship/resume content can be added through records/prose/assets without rewriting shared components. | Follow the content guide with a draft example and validate references. |

Release requires P0 and P1 completion for the intended polished scope, with no broken critical flow or private-content leak. A functional-MVP-only publication would be an explicit change to release scope, not an implicit decision to drop the requested orbit.

## 32. Future enhancements

Prioritize only after the core portfolio is useful and stable:

1. **Recruiter view:** derived concise education/experience/skills/projects/résumé/contact with print-friendly output; no duplicate manual biography.
2. **Detailed internship/research pages:** substantive approved case studies and actual publications, with authorship and reproducibility context.
3. **Engineering playground:** route-isolated algorithms, architecture simulations, or small technical demos with clear relevance; no extra bundle on normal portfolio routes.
4. **Interactive diagrams:** keyboard-accessible exploration with complete static/text alternatives.
5. **Additional résumés:** combined AI and Blockchain or other role-specific versions through existing config.
6. **Richer avatar:** rigged asset, selective articulation, or improved art only when supported by the asset and measured budgets; preserve fallback contracts.
7. **Light appearance / localization:** complete tested token/content variants, added only when maintainable.
8. **Privacy-conscious aggregate analytics:** optional and explicitly selected; no identifying recruiter behavior or session replay.
9. **Publication updates/blog:** only with real sustained content; no empty navigation destinations.
10. **Media delivery upgrade:** CDN or adaptive video streaming if traffic/file sizes justify operational complexity.

### Implementation handoff protocol

After Rahul approves the plan, start with Phase 1 and update a concise progress log referencing FR/AC IDs. Before each phase, read the applicable sections and the relevant source records; preserve approved decisions and document deviations with their reason. After each phase, run only appropriate checks, report deliverables and real limitations, and carry unresolved content as draft. Never upgrade a proposal, application, résumé-reported metric, or unsupported animation capability into a public fact.

External technical guidance linked in this plan was consulted on 2 December 2026. Recheck version-sensitive documentation when implementation begins. The proposed stack, budgets, wording, flagship choices, and interaction constants are recommendations for review; the supplied factual boundaries and the requirement to wait for plan approval remain mandatory.
