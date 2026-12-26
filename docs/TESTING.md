# Verification protocol

## Static source
Run `node tests/static.cjs`. The script verifies target and component registry integrity; each module exists, parses in Node, registers its documented tag, uses Shadow DOM and form association, implements reset, supports reduced motion, and has no imports, network fetches or asset URL construction. The gallery must include each registered component and corresponding source module.

## Browser
The pinned development Playwright runtime is installed in GitHub Actions. Run `node tests/browser.cjs` with Playwright already available and Chromium installed. The optional CHROMIUM_PATH setting is for a supplied system browser. The suite serves the actual repository gallery and tests desktop 1280, mobile 390, narrow 320 with reduced motion. It checks actual keyboard control, native range preview/confirmation, submitted state, radio selection, sprite position, real switch geometry state, two-axis coordinate clamping and scout position, timed typography hold cancellation/confirmation and alternate path, actual ordered sequence and rune sprite re-positioning, multiple lantern selection and illumination, pattern text alternatives and slot capacity/editing, configurable page bounds/jump, linked interval constraints and actual gate transforms, genuine rotary pointer drag/keyboard angle, monotonic countdown pause/resume/completion, reset, disabled semantics, browser runtime errors, and absence of horizontal overflow.

No result is marked passed before the corresponding run succeeds. A local browser may be unavailable; the hosted verified deployment is the release gate.

## Isolated consumer examples and types

The browser isolation suite visits each individual HTML example—not the gallery—and asserts that exactly one runtime module loads, that the custom element upgrades, default form values match the explicit fixture, disabled omits submission, and reset restores default. A separate pinned TypeScript development compiler verifies actual import resolution, typed tag maps, valid contracts and intentional compile-time invalid examples. No test dependency ships in the runtime archive.

## Documentation graph and governance

Run `node tests/documentation.cjs` from the repository root. This gate reads the actual registry, not the planned target. It checks required documents and per-control guides, verifies local Markdown links (including linked headings), confirms every developer guide links the correct JavaScript file, optional declaration and isolated HTML example, and requires concrete API, form, keyboard/reduced-motion and verification guidance. It also parses the original README illustrations as SVG XML, checks descriptive title/desc, rejects active/external illustration content, and verifies the actual issue and pull-request template paths.

A static prose check does not certify the correctness of every claim. Review documentation against the source and behavior tests when enhancing an existing component. The user-facing README should distinguish twelve implemented controls from the planned target. A successful documentation check does not establish that a package was published or a newer Pages commit deployed.

## Exact functional test matrix

| Control | Actual interaction tested in gallery |
| --- | --- |
| Bloom Charge | Keyboard range draft, petal thresholds, confirm, actual committed field and restore |
| Warp Pocket | Arrow-key radio selection, portal/scout movement, submitted ID |
| Prism Relay | Native switch activation, checked scene and checkbox-like form presence |
| Trail Compass | Both coordinate axes, direct tile selection, proportional scout location and JSON |
| Thump Hold | Early keyboard/pointer hold cancellation, threshold completion, alternate confirmation |
| Rune Sorter | Actual order movement and edge disabling, selection stasis, restore and normalize |
| Lantern Chorus | Independent native checkbox, all/clear, matching illuminated count and JSON |
| Glyph Press | Pointer and keyboard symbol input, repeated sequence, editing and six-slot capacity |
| Comet Page | Navigation, direct numeric jump, total clamping and final bookmark location |
| Twin Gate | Actual lower/upper linked range collapse/extend, interval and gate geometry |
| Orbit Dial | Real pointer angle and keyboard/range, rotor transform and plain form value |
| Ember Timer | Real five-second countdown, pause, measured stability, resume, one-time completion and JSON |

All current gallery controls are also checked for form reset and disabled behavior. The isolated examples have independent default/reset/disabled checks without importing other runtime modules.

## Interpreting verification

- `node tests/static.cjs` verifies structural constraints and module syntax.
- `node tests/documentation.cjs` verifies local documentation/illustration link integrity.
- The code-only archive gate checks the actual file allowlist, not registry status.
- `tests/browser.cjs` and `tests/standalone.cjs` use a pinned browser runtime; inspect actual job outputs rather than assuming source syntax proves behavior.
- Strict TypeScript consumer checks validate typed use and deliberate invalid examples, independent of runtime tests.

The Pages deployment must succeed for the exact commit whose live result is reported. See [maintainer playbook](MAINTAINER.md) for failures and stale runs. Cross-browser/assistive-technology manual review remains necessary for a consuming application: see [Browser support](BROWSER-SUPPORT.md) and [Accessibility](ACCESSIBILITY.md).
