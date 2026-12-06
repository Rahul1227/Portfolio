# Verification — 5 December 2026

## Current interactions

The full-body companion bot follows scrolling, tracks the pointer with its eyes, and reacts with hand gestures and jumps. After two idle seconds it smoothly lies horizontally over one second; scrolling wakes it smoothly. Sweating starts after three seconds of sustained fast scrolling. Reduced motion keeps its presentation stationary.

The “Why hire me?” playground includes four selectable strengths with supporting evidence, exploration progress, rotation by dragging or keyboard slider, reset, and contact/Resume actions. Four focus-area scenes react to hover and keyboard focus: application layers, linked blockchain blocks, an AI chip assembling into a cute bot, and research books with a bubbling flask. Their transitions use staggered arrivals and respect reduced motion.

Two navigation defects were corrected during final verification. An intro that has already expired in CSS now dismisses without making content inert or taking focus when hydration arrives late. Fragment navigation resolves deferred grid heights before native scrolling, keeping destinations aligned for repeated jumps and direct links.

## Latest results

The complete browser suite ran against an isolated production build at `http://127.0.0.1:3101`, using installed Chrome with the configured desktop and Pixel 7 emulation projects.

| Check | Result |
| --- | --- |
| Production build | Pass; content validation and all 30 generated pages, including eleven case studies. |
| `npm run check` | Pass; ESLint, TypeScript, and all eight content/asset tests. |
| Complete browser suite | 53 passed, 1 expected skip in 5.2 minutes. The skipped magnetic-pointer test applies only to desktop. |
| Bot behavior | Pass on desktop and mobile: visibility, gestures, sleep/wake timing, horizontal pose, delayed sweating, viewport containment, and reduced motion. |
| Navigation | Pass on desktop and mobile: repeated Home/Research jumps, direct `/#research`, case-study navigation, and refresh. |
| Late hydration | Regression reproduced against the earlier build; passes on desktop and mobile with the expiry fix. |
| Resume | Pass: four PDFs, real download, default selection, dismissal/focus restoration, keyboard containment, and no-JavaScript access. |
| Accessibility and layout | No serious/critical axe violations in the tested landing/dialog flows; responsive overflow, research expansion, and capability placement checks pass. |

Focused checks of the playground and focus-area scenes also passed against the local development preview. The playground was checked at 320, 393, 768, and 1440px, including all selections, rotation, reset, and accessibility. The focus-area checks covered hover, return to rest, keyboard focus, reduced motion, and 4/2/1-column layouts at 1440, 1024, 393, and 320px. The focused captures reported no page errors or horizontal overflow; the 320px playground and AI hover images were visually inspected.

Ignored local evidence includes `.qa/continuation-e2e.json`, `.qa/test-results/`, `.qa/late-hydration-before/`, `.qa/why-hire-*.png`, and `.qa/focus-*.png`. The temporary production preview was stopped after verification; the existing development preview was retained.

These checks cover local Chrome and mobile emulation. Real-device Safari/Android, assistive technology, final domain/indexing, and public content review remain release checks. No new Lighthouse score, public deployment, or DNS change is claimed.

## Historical verification — 3 December 2026

## Current design and completed work

Resumed the interrupted request to remove Enable 3D and stop the portrait changing into the unwanted model. The persistent avatar portrait stays visible, and the GLB/scene component is not loaded by the hero. Eight skill badges drift gently back and forth on desktop. Mobile, reduced-motion, and data-saving presentations are stationary. The separate desktop pause control is retained for optional badge motion.

Completed the production checks, corrected résumé-dialog focus wrapping in both keyboard directions, and darkened the Aarambh illustration label to meet text contrast requirements. Updated the capture script to wait for the actual portrait instead of the removed model-readiness attribute. README and release instructions reflect the current design.

## Automated results

Tested the local production build at `http://127.0.0.1:3001`, using installed Chrome and the configured desktop/Pixel 7 projects.

| Check | Result |
| --- | --- |
| `npm run build` | Pass; all 22 generated pages completed, including seven case studies. |
| `npm run check` | Pass; ESLint, TypeScript, and seven content/asset validation tests. |
| `npm run test:e2e` | Pass; all 16 desktop/mobile tests, 2.1 minutes. |
| Persistent portrait regression | Pass; portrait source stays unchanged after the former swap delay, no hero canvas, no GLB requests, no Enable 3D control. |
| Résumé selection/downloads | Pass; correct PDF download, recommended default on reopen, Escape/focus restoration, forward and reverse focus wrapping. |
| Accessibility scans | Pass; no serious/critical axe violations in the landing page or open résumé dialog at the tested desktop/mobile settings. |
| Navigation and routing | Pass; section order/anchors, direct case-study navigation and refresh, no-JavaScript résumé access, real unknown-project 404. |
| Fresh screenshot diagnostics | Pass; no document overflow at 1440px, 390px, and 320px; portrait decoded, zero desktop page errors. |

Desktop hero and full 320px page screenshots were visually inspected. Captures include the loaded About portrait and résumé dialog. Ignored local evidence is in `.qa/screenshots/`, `.qa/preview-observations.json`, and `.qa/playwright-report/`.

## Remaining release checks

These results establish local Chrome behavior, not real-device Safari/Android or screen-reader coverage. Manual assistive-technology, zoom, real-device PDF/video, final domain/indexing, and public résumé/content review remain release checks. Lighthouse was not run during this focused continuation; no performance score or field INP claim is made. No public deployment or DNS changes were performed.
