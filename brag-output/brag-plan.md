# Brag Plan: Aarambh

## Nine-question rubric

1. Aarambh is an NGO registration, donation, and administration application built for NSS IIT Roorkee.
2. Its strongest engineering detail: registration survives a failed payment.
3. Visual hook: a saved registration remains anchored while the payment state changes beside it.
4. Show source-based registration and donation interfaces, including Create Account, Make a Donation, preset amounts, and Proceed to Payment. Recreate only what is documented in the repository; mark the scenes as an illustrative demo with sample data.
5. A 24-second film provides time to read the hook and follow the flow.
6. Polished: a warm, deliberate product film with crisp typography and restrained motion.
7. A light instrumental bed with quiet selection and confirmation sounds; no narration.
8. Share copy: I built Aarambh to connect registration, donations, and administration—with a small but important detail: a failed payment never erases a registration.
9. User flow: Create Account → choose a donation amount → payment state changes while the registration remains saved. Never contact payment or registration services during production.

## Source and factual boundaries

Read the portfolio's Aarambh case study and the public Rahul1227/ngo-management-system source: Hero.jsx, Register.jsx, DonationForm.jsx, UserDashboard.jsx, and index.css. Use actual brand names and action labels. Exclude homepage impact counters without measurement evidence. All shown form values are fictional, use example.com if an email appears, and show no real records or payment credentials. Onscreen workflow status is an explanatory simulation, not a recording of a live transaction.

## Visual identity / LOOK

1920×1080, 30 fps. Source brand accent #F97316, secondary #0284C7, warm panel #FFF7ED, primary text #111827. Surround the light UI with #101920 so it sits naturally beside the dark portfolio. Poppins 700 display; Inter 400/700 body. Headlines 80–112px; supporting copy 32–38px; key interface labels at least 30px. Action-safe margins 96px; title-safe margins 192px. Solid surfaces, radius 24px, quiet shadows, generous spacing.

BANNED: unverified donation/user totals, stock charity imagery, generic SaaS copy, neon glows, full-frame gradients, real payment screens, waveform decoration, narration.

## Storyboard — 24 seconds total

1. **Participation comes first — 0–4s.** Aarambh identity and the hook “A failed payment. A saved registration.” A saved-registration panel enters first and stays visibly stable while a smaller payment-status element arrives. Fast entrance, at least 2.8s settled hold. Sparse opening sound.
2. **Start with a person — 4–10s.** Recreate the source registration UI with fictional sample fields, “Create Account,” and a focused pointer interaction. Supporting headline: “Register once. Keep the connection.” The form resolves to registration saved. Explicit sample-data label. Quiet UI click on submit; soft confirmation.
3. **Separate the outcomes — 10–18s.** Source-based “Make a Donation” panel, preset amounts and “Proceed to Payment.” A cursor selects INR 500. Present a simulated incomplete-payment state, alongside a clearly preserved “Registration saved” state. Copy: “Payment can wait. Participation stays.” Every meaningful status holds at least 2s. No real payment calls or actual provider checkout simulation.
4. **Built with care — 18–24s.** Aarambh wordmark, large “A stronger foundation for giving.”, the settled registration/donation visual, and stack React / Node.js / Express / MongoDB / Razorpay. Credit Rahul Yadav. End slate holds over 3s. Small music credit. Pick a settled frame from this slate as the website poster and bake it into frame zero.

## Audio and cues

Music: bundled happy-beats-business-moves-vol-10-by-ende-dot-app.mp3, 24-second excerpt, gentle fade-in and 1.5s fade-out, approximately 0.18 gain. Credit “Music: Sascha Ende, ende.app (CC BY 4.0)” in the end slate and website transcript. Source license: https://ende.app/en/standard-license.

Music cue guidance: bundled preset estimated 109.96 BPM. Use 4.10s / 10.38s for subtle interaction accents if they support reading time, and 18.01s for the closing reveal. No more than three cue locks. No music-reactive effects: the film's priority is legible source-based interface behavior, not decorative modulation.

Tasteful bundled UI click/confirmation sounds, chosen after the animation. No voiceover. Provide an accessible text description and a short music-identification VTT for website playback; these are accompanying files, not burned-in captions.

## Delivery

Render a high-quality H.264 1920×1080 30fps MP4, exactly 24 seconds, with AAC audio and faststart. Provide brag.jpg and share-copy.txt. Keep editable composition source in this folder. Attach the finished video to /projects/aarambh and use the poster in the Aarambh landing card. No autoplay and no preloading the video payload.
