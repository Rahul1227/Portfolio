# Release and maintenance

1. Review public profile/case-study copy and the four supplied résumé PDFs. Keep ambiguous data as draft; do not promote proposals, testnet work, third-party papers, or unverified résumé figures into new claims.
2. Confirm the final canonical origin through `NEXT_PUBLIC_SITE_URL`, real project/demo destinations, and selected social links. Check that preview indexing/access controls are appropriate.
3. Run reproducible install, content validation, lint, typecheck, Node tests, and the production build. Run Playwright against that production output and review fresh desktop/mobile/320px screenshots.
4. Inspect `out/` for unintended source folders, extraction artifacts, personal applications, secrets, or PDFs. Publish `out/` on the static host.
5. Verify keyboard and screen-reader flows, 200%/400% zoom, a real iOS/Safari device for PDFs/video, an Android device, and a typical laptop. Automated Chrome/WebKit engines alone do not establish that coverage.
6. Measure Lighthouse under documented conditions using the actual portrait and floating badges. Do not disable a feature only to obtain a score. Real-user INP needs enough real traffic and is not established by a lab score.
7. Deploy a reviewed build with its lockfile. Verify direct project refresh, every PDF response/download, sitemap/robots/canonical/OG URLs, security headers, HTTPS, and true unknown-route 404 behavior.
8. Verify the production origin in Google Search Console, submit `/sitemap.xml`, and inspect the homepage and case-study URLs. Review indexed pages and query impressions in Search Console as data becomes available. [Google Search Console indexing guide](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
9. Retain a known-good deployment/build ID. Roll back atomically through the host if a critical flow/content issue appears. Retain previous versioned media while older pages may be cached.

## Updating a résumé

Use a new clean filename if replacing a publicly cached file, update its configuration, and verify `%PDF-` signature and real download. Do not silently modify a source résumé to reconcile content. Keep only configured files in the public résumé directory; adding an option should not require dialog changes.

## Updating the avatar

The hero currently displays `public/images/avatar-poster.webp` throughout, as requested; the unused GLB and scene component are retained for possible future work. Replace the portrait with an approved image of the same proportions and verify the narrow layout. Do not reintroduce automatic model swapping or an Enable 3D button. Badge animation must stop while paused/offscreen/hidden, and mobile/reduced-motion views remain stationary.

## Dependency maintenance

Review automated updates, preserve React/Fiber peer compatibility, run `npm audit`, and address concrete advisories without an indiscriminate force upgrade. Re-run the affected visual/interaction checks after framework, renderer, image-loader, or accessibility-library updates.

## Deliberately deferred

Recruiter summary, detailed research/internship routes, playground, CMS, analytics, further résumé categories, rigging, and generated project videos are not needed for the present core experience. The video component and data registry are ready for supplied recordings; no fabricated footage is included.
