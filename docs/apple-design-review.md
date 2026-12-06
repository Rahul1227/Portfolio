# Apple design review

Prepared 3 December 2026. Design review for Rahul Yadav's recruiter-facing, responsive web portfolio.

## Scope and status

The Apple design skill and ten relevant reference documents were read: accessibility, layout, typography, color, designing for iOS, cross-platform translation, motion, materials, modality, and buttons. Apple's foundations apply to this website; native app menu bars, tab bars, or appearance conventions are not imposed on web navigation.

At preparation time, the application was not yet available. Guidance below is an implementation brief, not a claim that browser testing, contrast sampling of rendered glass, keyboard flows, or screen-reader checks have passed.

## Design thesis

A clear engineering profile with one memorable personal visual: Rahul's avatar and four orbiting skills. Typography, professional evidence, navigation, and résumé actions stay quiet and immediately usable around that visual. The signature earns its place because it represents Rahul and his actual technical skills; unrelated cosmic scenery would not.

## Implementation guidance

| Area | Concrete guidance | Reference |
| --- | --- | --- |
| Hierarchy | Name, IIT Roorkee degree, concise professional focus, résumé, and contact precede the decorative visual in document order. | `layout.md › Visual hierarchy`: “Order content by relative importance.” |
| Composition | Keep hero text readable within roughly 38–50 characters per line; constrain case-study prose to about 65–75 characters. Use section spacing and alignment instead of adding accessory labels. | `layout.md › Visual hierarchy`: “Group related items to clearly express related information or functions.” Exact measures are reviewer judgment. |
| Typography | Native system stack, body 16–18 CSS px, readable supporting labels at least 14 px, 400/500/600 weights. Fluid large headings must wrap without clipping. | `typography.md › Ensuring legibility`: “In general, avoid light font weights.” |
| Glass | Apply subtle blur to the floating navigation only. Keep cards and the résumé dialog near-opaque so text has predictable contrast. | `materials.md › Liquid Glass`: “Don’t use Liquid Glass in the content layer.” |
| Primary action | Give Get Résumé one prominent style; Contact and social destinations remain quieter. Match button heights rather than making the preferred action physically oversized. | `buttons.md › Style`: “Use style — not size — to visually distinguish the preferred choice among multiple options.” |
| Controls | Comfortable 44×44 CSS px hit regions, recognizable text, visible focus, hover and press feedback. | `buttons.md › Best practices`: “Always include a press state for a custom button.” Web target sizing is the project implementation choice. |
| Accent | Use #64D2FF sparingly. Filled accent buttons need #0A0A0A labels: about 11.51:1 contrast. #F5F5F7 labels on that fill are only about 1.58:1 and must not be used. | `color.md › Inclusive color`; ratios computed from plan tokens. |
| Supporting copy | #A1A1AA on #161618 is about 7.05:1. Do not reduce opacity on already-muted text without checking the composite. | `accessibility.md › Vision`; ratios computed from plan tokens. |
| Borders | #292929 on #161618 is about 1.24:1: suitable as decoration, insufficient as the only control outline. #707078 is about 3.68:1 against the card surface. | `accessibility.md › Vision`; exact token use is reviewer judgment. |
| Motion | Orbit and avatar have a stationary Pause animation control. Reduced motion stops CSS orbit, cursor response, animation mixer, and smooth scrolling. Do not merely hide the canvas while its renderer runs. | `motion.md › Best practices`: “Make motion optional.” |
| Modal | Résumé selection is one brief task, one dialog, obvious Close, radio descriptions, explicit View/Download, Escape, and focus restoration. | `modality.md › Best practices`: “Aim to keep modal tasks simple, short, and streamlined.” |
| Adaptation | Respond to available width/height; do not detect an iPhone model. Preserve the same core links and résumé options on mobile. | `layout.md › Adaptability`; `cross-platform.md › Vocabulary`. |

## Review checklist for the working site

- [ ] Desktop hero explains the profile before any WebGL finishes loading.
- [ ] Narrow hero keeps résumé/contact above a compact visual; no enormous empty canvas area.
- [ ] Avatar and orbit badges stay inside the visual column and away from the face, text, and controls.
- [ ] All four requested icons are recognizable and remain upright; the skill list also exists as ordinary text.
- [ ] Pause actually stops active model/orbit work; reduced motion is stationary before and after preference changes.
- [ ] Top navigation has exact requested order, active state beyond color, comfortable targets, and an opaque fallback.
- [ ] Anchor destinations and focused elements are not hidden behind the floating bar.
- [ ] Project cards have clear hierarchy and truthful previews, without nested links/buttons inside another interactive card.
- [ ] Keyboard opens/closes résumé dialog, traverses its radio group, and returns to the original trigger.
- [ ] Long résumé descriptions fit short-height mobile screens; dialog action area stays reachable.
- [ ] The ordinary `/resume` destination works without JavaScript.
- [ ] Native PDF download/view behavior is checked on desktop and a real mobile browser where available.
- [ ] Case-study contribution and trade-offs are readable without dense card nesting.
- [ ] 320px width, 200% text zoom, and 400% reflow have no page-wide horizontal overflow.
- [ ] Forced colors and reduced transparency/unsupported blur preserve legibility and focus.
- [ ] No invented publication, disputed current grade, résumé-only performance result, or job availability appears as an established fact.

## Content caveats to retain

Use certificate-supported Nethermind and EPAM dates. Timechain's program date/completion wording remains unresolved and should be conservative. Do not publish a current IIT Roorkee CGPA until confirmed; KIIT's 9.63/10 is documented. Supplied Max Planck/NTU application materials establish interests rather than appointments or publications. Four-versus-six-agent ResearchBuddy variants and the ScoreResume/ResumeIE naming overlap need version clarification. Quantified impact without measurement evidence should remain omitted or explicitly reviewed before release.

## Verification log

### Source review — first implementation

Inspected `src/app/page.tsx`, `globals.css`, `layout.tsx`, project/resume routes, and navigation, résumé, project-card, project-visual, and hero components. Source review confirms a coherent direction: one personal hero, opaque project cards, a restrained floating navigation, clear case-study sections, and truthful labels identifying workflow sketches as conceptual illustrations. The glyph/rendered-media composition still requires visual inspection.

**Fixed in this review:**

- **High — undersized substantive text:** Initial project summaries, experience descriptions, research descriptions, and education/about prose were 12–14px, with additional mobile reductions. Updated actual body copy to `1rem` (16px at the default font setting), important labels/technology tags/experience dates to `.875rem` (14px), and retained small type only for secondary metadata and the `aria-hidden` workflow artwork. Files: `src/app/globals.css`.
- **Medium — custom control feedback and target size:** Added explicit press feedback, made primary-navigation/case-contents/mobile-summary targets at least 44px, and preserved clear focus styling. Files: `src/app/globals.css`.
- **Medium — native browser navigation:** Modified-clicking an anchor previously closed the mobile disclosure and moved focus in the source tab. The handler now preserves Ctrl/Cmd/Shift/Alt/non-primary click behavior. File: `src/components/navigation.tsx`.
- **Medium — short-height dialog legibility:** Explicit internal vertical scrolling and contained overscroll support enlarged résumé labels/descriptions. File: `src/app/globals.css`.
- **Medium — list hierarchy:** Restored `list-style: disc` for experience/case-study lists, since Tailwind Preflight removes native list markers. File: `src/app/globals.css`.
- **Low — reduced transparency:** Added an opaque floating-nav variant for `prefers-reduced-transparency`, alongside existing higher-contrast and forced-colors handling. File: `src/app/globals.css`.

**Reported to implementation owner:**

- Initial experience summary placed an H3 within a span. The owner is correcting it to valid heading/phrasing markup; confirm the rendered HTML after integration.
- The hero used a command-key glyph beside university education. A book/education glyph communicates the content more directly; owner is updating it.
- Supplied résumé PDFs can still contain older/disputed dates and unverified metrics even when HTML avoids them. Keep the editorial limitation explicit and do not silently modify original PDFs.

**Browser checks pending:** At this review stage there is no screenshot/device evidence. Do not treat source inspection as passing 320px reflow, 200% zoom, real focus containment/restoration, WebGL failure, frame-loop suspension, or screen-reader verification. The testing checklist above remains open until actually exercised.

### First production screenshot and diagnostic review

Reviewed `.qa/screenshots/desktop-hero.png`, `desktop-full.png`, `mobile-hero.png`, `mobile-full.png`, `mobile-320.png`, `resume-dialog.png`, and `case-study.png`. These captures predate the readable-text and markup fixes above; they establish composition, not the final integrated layout. The personal hero, restrained bento composition, opaque cards, spacing, and editorial case-study presentation are coherent and do not need a broad restyle.

Substantive findings and follow-up:

- **Fixed — narrow experience reading column:** At 320px the decorative company-icon column unnecessarily narrowed every experience paragraph. Below 360px, the icon/date retain their first-row relationship while the experience disclosure spans the full content width.
- **Fixed — actual contrast failures:** `.qa/accessibility-diagnostic.json` reported rendered workflow-caption contrast of 3.90–4.09:1 after opacity compositing, and footer copyright at 4.49:1. Removed caption opacity and changed copyright to `#8F8F9E`; verify the revised build rather than treating these changes as an already-passed rescan.
- **Reported — orbit-induced horizontal overflow:** Diagnostic found full-size transformed orbit nodes extending the document past viewport width. Avatar owner is correcting the bounding strategy; do not mask it by hiding all page overflow.
- **Reported — portrait capture:** Full-page screenshots show the About photo's reserved rectangle while the image is still lazy. Confirm actual loading after scrolling into view and capture its settled state before calling it verified.
- **Reported — accessible wordmark name:** Diagnostic identified the visible `ry.` not included in its accessible name. Application owner is adding the visible label to the accessible name.
- **Observed — résumé layout:** The desktop modal cleanly presents all four choices and both actions; the provided dialog diagnostic reports no violations. This does not replace a narrow/short-viewport keyboard and focus test.
- **Unverified — active 3D:** Captured desktop hero used the still fallback after the model load timed out. Avatar owner is diagnosing it; these screenshots verify the fallback composition only.

No additional dependency installation or broad test run was performed by this reviewer. Final integrated overflow, contrast, reduced-motion, frame work, and zoom checks remain owned by the release test pass.

### Resumed portrait and floating-badge revision — 3 December 2026

The latest user direction supersedes the initial orbit/3D brief: eight badges now drift gently back and forth around the persistent portrait. Enable 3D and the delayed model replacement are removed. The separate pause control remains available for desktop badge motion; mobile and reduced-motion views are stationary. `motion.md › Best practices`: “Make motion optional.”

Reviewed fresh production screenshots at 1440px, 390px, and 320px. The portrait loads, all eight badges fit within their visual column, and the About photo loads after scrolling into view. Capture diagnostics report no horizontal overflow at these widths, no desktop page errors, and no hero canvas. These checks supersede the earlier screenshot findings about orbit overflow, the lazy portrait, and the failed model swap.

Also corrected keyboard wrapping in the résumé dialog in both directions and increased the Aarambh illustration label contrast from 3.69:1 to approximately 5.3:1 (`#55614D` on `#E5E8DC`). The production build, lint, TypeScript, and seven content tests pass. See `verification.md` for the completed browser test results and remaining real-device limits.
