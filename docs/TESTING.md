# Verification protocol

## Static source
Run `node tests/static.cjs`. The script verifies target and component registry integrity; each module exists, parses in Node, registers its documented tag, uses Shadow DOM and form association, implements reset, supports reduced motion, and has no imports, network fetches or asset URL construction. The gallery must include each registered component and corresponding source module.

## Browser
The pinned development Playwright runtime is installed in GitHub Actions. Run `node tests/browser.cjs` with Playwright already available and Chromium installed. The optional CHROMIUM_PATH setting is for a supplied system browser. The suite serves the actual repository gallery and tests desktop 1280, mobile 390, narrow 320 with reduced motion. It checks actual keyboard control, native range preview/confirmation, submitted state, radio selection, sprite position, real switch geometry state, two-axis coordinate clamping and scout position, timed typography hold cancellation/confirmation and alternate path, actual ordered sequence and rune sprite re-positioning, multiple lantern selection and illumination, pattern text alternatives and slot capacity/editing, configurable page bounds/jump, linked interval constraints and actual gate transforms, genuine rotary pointer drag/keyboard angle, monotonic countdown pause/resume/completion, reset, disabled semantics, browser runtime errors, and absence of horizontal overflow.

No result is marked passed before the corresponding run succeeds. A local browser may be unavailable; the hosted verified deployment is the release gate.

## Isolated consumer examples and types

The browser isolation suite visits each individual HTML example—not the gallery—and asserts that exactly one runtime module loads, that the custom element upgrades, default form values match the explicit fixture, disabled omits submission, and reset restores default. A separate pinned TypeScript development compiler verifies actual import resolution, typed tag maps, valid contracts and intentional compile-time invalid examples. No test dependency ships in the runtime archive.
