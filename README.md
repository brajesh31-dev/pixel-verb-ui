# Pixel Verb UI

**Controls in motion.** Original pixel-art UI elements whose action expresses real input, not decorative cards. Each control is a standalone ES module containing its own CSS, hand-built SVG pixels, interaction logic and accessibility semantics. No external imagery, fonts, audio, network dependencies or frameworks.

![Original Pixel Verb gallery artwork: a twilight pixel-art workshop with garden bloom, transit scout and crystal relay](docs/assets/gallery-workshop.svg)

*Illustrated field study from the actual gallery's original inline artwork; this is source art, not a screenshot of an unsupported feature.*

**MIT original code · 0 runtime dependencies · 12 distinct source controls**

## Contents

- [Why Pixel Verb](#why-pixel-verb)
- [Collection progress](#collection-progress)
- [Quick start](#quick-start)
- [Individual developer guides and isolated examples](#individual-developer-guides-and-isolated-examples)
- [Public state and event map](#public-state-and-event-map)
- [Form integration patterns](#form-integration-patterns)
- [Optional TypeScript contracts](#optional-typescript-contracts)
- [Architecture](#architecture)
- [Using and adapting the art](#using-and-adapting-the-art)
- [Accessibility and browser support](#accessibility-and-browser-support)
- [Development and verification](#development-and-verification)
- [Documentation map](#documentation-map)
- [Distribution](#distribution)
- [Support and contribution](#support-and-contribution)
- [License](#license)

## Why Pixel Verb

A UI control should perform a job rather than merely display an illustration. In Pixel Verb, changing a value moves part of the original pixel-art mechanism. Bloom Charge's petals follow the real draft energy; Warp Pocket's scout follows the actual selected resource; Prism Relay's two illuminated crystal pieces join only when the Boolean is true. The visual reaction and programmatic state are not independent.

The collection deliberately uses standards-based browser APIs. Every runtime module contains its own original SVG pixel scene, scoped styles, accessible controls and state management. A consumer can copy exactly one JavaScript file, import it as a browser module and embed the custom element. No unrelated library, external artwork or gallery runtime is required. The companion HTML examples, guide documents and TypeScript declarations are optional developer aids, not runtime dependencies.

There are twelve distinct current interactions rather than a set of recolored cards. Each exposes meaningful state and a native or equivalent keyboard path, and every current component participates in ordinary HTML forms through ElementInternals. The gallery is an exploration surface, not the required host app. Use the isolated examples when evaluating whether a component can become part of a different product.

The visual system draws on hand-authored geometric pixel art: restrained palettes, discrete tile silhouettes and step-based motion. Manga-style typographic reactions can be part of the interaction itself, as in Thump Hold, but the work is original and does not reproduce specific anime characters, protected artwork or sound recordings. All interactions are local and fictional. No component controls a physical system.

[Working gallery](https://brajesh31-dev.github.io/pixel-verb-ui/) • [Architecture and API](docs/CONTROLS.md) • [Security](SECURITY.md) • [Contributing](CONTRIBUTING.md)

## Collection progress

The target **175 distinct controls** was drawn once from the requested inclusive 30–300 range. The first twelve implemented files are:

| Control | Input family | Real action | One-file source |
| --- | --- | --- | --- |
| Bloom Charge | Confirmable bounded range | Draft bloom grows with energy; confirmation updates submitted value and radiates petals | [bloom-charge.js](controls/bloom-charge.js) |
| Warp Pocket | Single selection | A pixel runner travels to the selected inventory pocket; native radio state and submitted value change | [warp-pocket.js](controls/warp-pocket.js) |
| Prism Relay | Boolean | Separate crystal halves connect when enabled; the switch and form state follow the same Boolean | [prism-relay.js](controls/prism-relay.js) |
| Trail Compass | Two-axis coordinate | A small scout travels to the actual selected grid cell | [trail-compass.js](controls/trail-compass.js) |
| Thump Hold | Deliberate timed confirmation | Press and hold the actual manga-style moving typography; early release cancels | [thump-hold.js](controls/thump-hold.js) |
| Rune Sorter | Reordering | Move one selected rune tile in an actual ordered list | [rune-sorter.js](controls/rune-sorter.js) |
| Lantern Chorus | Multiple selection | Illuminate any combination of four independently moving street lights | [lantern-chorus.js](controls/lantern-chorus.js) |
| Glyph Press | Symbol pattern entry | Stamp individual symbols into an ordered six-slot pattern, with real editing | [glyph-press.js](controls/glyph-press.js) |
| Comet Page | Pagination | Move an actual sky-map bookmark to the selected page using bounded navigation and direct jump | [comet-page.js](controls/comet-page.js) |
| Twin Gate | Interval range | Move linked gate posts to define real ordered lower and upper limits | [twin-gate.js](controls/twin-gate.js) |
| Orbit Dial | Rotary angle | Physically turn the original pixel compass to a heading | [orbit-dial.js](controls/orbit-dial.js) |
| Ember Timer | Local countdown | Start/pause/resume a monotonic countdown with state-driven pixel embers | [ember-timer.js](controls/ember-timer.js) |

The target is not a claim that 175 components already exist. The active collection contains 12 original, distinct controls. The source registry is [target.json](target.json); it is the authoritative inventory, rather than the number of decorative assets, docs or files. A previous verified deployment at commit 981243bc passed all twelve native interaction suites, twelve isolated consumer examples, strict type compilation and the code-only artifact gate. The fifth control uses a non-audible manga-style sound-effect graphic as the button itself. All future entries must be distinct controls and pass both dependency and functional verification.

## Quick start

### A. Try without installing anything

Open the [working gallery](https://brajesh31-dev.github.io/pixel-verb-ui/) and interact with a control. Its readout beneath the form shows actual submitted state, not just an animation. Each isolated example below loads only the corresponding runtime module. It is useful for checking mobile behavior, form reset, disabled state and independent consumption.

### B. Serve a local source checkout

```sh
git clone https://github.com/brajesh31-dev/pixel-verb-ui.git
cd pixel-verb-ui
python3 -m http.server 8000
```

Open localhost on port 8000 from the same computer. Serve files over HTTP rather than directly opening an HTML file with a file URL; browser module loading and local origin rules can otherwise prevent registration. This local server is only a development convenience. A deployed application can serve the module with its other static files.

### C. Embed one component in an existing app

Copy only the required `.js` file into an application and import the file as a module. There is no required stylesheet, asset directory, runtime install or build step. Optional matching TypeScript declarations and independently verified HTML consumer examples accompany each module. For example:

```html
<script type="module" src="./controls/bloom-charge.js"></script>
<form id="editor">
  <pv-bloom-charge name="energy" value="25"></pv-bloom-charge>
  <button type="reset">Reset editor</button>
</form>
```

```js
const form = document.querySelector('#editor');
form.addEventListener('change', () => {
  console.log(new FormData(form).get('energy'));
});
```

Preview changes in Bloom Charge are explicitly separate from the confirmed value. In Warp Pocket and Prism Relay, values commit on actual native radio/switch input. Programmatic property changes do not synthesize input/change events. Use the registered custom-element name exactly as documented.

To read state after the module loads:

```js
await customElements.whenDefined('pv-bloom-charge');
const control = document.querySelector('pv-bloom-charge');
control.value = 35;          // silent programmatic state update
console.log(control.value);  // 35, a real numeric value
console.log(control.draft);  // 35, a separate preview value
```

The module registers its tag itself, so a second call to customElements.define is not needed. Assigning a property and mutating an initial-value attribute have different semantics: use a property for current application state; use the attribute to declare or update the default expected after native form reset. Don't access a component's internal named CSS classes as a supported API. Its documented properties, events and parts are the integration surface.

For a disabled application state set the host's disabled property (or present disabled attribute). A disabled ancestor fieldset also participates in browser-native form semantics. Disable handling is not an authorization system; it is the client's interaction state.

## Individual developer guides and isolated examples

| Component | Detailed API, use and QA | Standalone example | Optional type declarations |
| --- | --- | --- | --- |
| Bloom Charge | [Guide](docs/components/bloom-charge.md) | [Try standalone](https://brajesh31-dev.github.io/pixel-verb-ui/examples/bloom-charge.html) | [Types](controls/bloom-charge.d.ts) |
| Warp Pocket | [Guide](docs/components/warp-pocket.md) | [Try standalone](https://brajesh31-dev.github.io/pixel-verb-ui/examples/warp-pocket.html) | [Types](controls/warp-pocket.d.ts) |
| Prism Relay | [Guide](docs/components/prism-relay.md) | [Try standalone](https://brajesh31-dev.github.io/pixel-verb-ui/examples/prism-relay.html) | [Types](controls/prism-relay.d.ts) |
| Trail Compass | [Guide](docs/components/trail-compass.md) | [Try standalone](https://brajesh31-dev.github.io/pixel-verb-ui/examples/trail-compass.html) | [Types](controls/trail-compass.d.ts) |
| Thump Hold | [Guide](docs/components/thump-hold.md) | [Try standalone](https://brajesh31-dev.github.io/pixel-verb-ui/examples/thump-hold.html) | [Types](controls/thump-hold.d.ts) |
| Rune Sorter | [Guide](docs/components/rune-sorter.md) | [Try standalone](https://brajesh31-dev.github.io/pixel-verb-ui/examples/rune-sorter.html) | [Types](controls/rune-sorter.d.ts) |
| Lantern Chorus | [Guide](docs/components/lantern-chorus.md) | [Try standalone](https://brajesh31-dev.github.io/pixel-verb-ui/examples/lantern-chorus.html) | [Types](controls/lantern-chorus.d.ts) |
| Glyph Press | [Guide](docs/components/glyph-press.md) | [Try standalone](https://brajesh31-dev.github.io/pixel-verb-ui/examples/glyph-press.html) | [Types](controls/glyph-press.d.ts) |
| Comet Page | [Guide](docs/components/comet-page.md) | [Try standalone](https://brajesh31-dev.github.io/pixel-verb-ui/examples/comet-page.html) | [Types](controls/comet-page.d.ts) |
| Twin Gate | [Guide](docs/components/twin-gate.md) | [Try standalone](https://brajesh31-dev.github.io/pixel-verb-ui/examples/twin-gate.html) | [Types](controls/twin-gate.d.ts) |
| Orbit Dial | [Guide](docs/components/orbit-dial.md) | [Try standalone](https://brajesh31-dev.github.io/pixel-verb-ui/examples/orbit-dial.html) | [Types](controls/orbit-dial.d.ts) |
| Ember Timer | [Guide](docs/components/ember-timer.md) | [Try standalone](https://brajesh31-dev.github.io/pixel-verb-ui/examples/ember-timer.html) | [Types](controls/ember-timer.d.ts) |

Examples deliberately load only one runtime module. No gallery code or other control is needed.

## Public state and event map

The control contract is intentionally not one generic slider API. Choose the actual data family the product needs. Each table entry refers to the current 12 source modules.

| Component | Reset/default attribute(s) | Current property and shape | Submitted form text | User action |
| --- | --- | --- | --- | --- |
| Bloom Charge | value | value number; draft read-only number | number as text | range preview, then commit |
| Warp Pocket | value | value of leaf, spark, orb, shell | selected ID | native radio |
| Prism Relay | checked; value for submission | checked Boolean; value string | supplied string only if checked | native switch |
| Trail Compass | x, y | value coordinate object | JSON object | two-axis tile movement |
| Thump Hold | confirmed; value for submission | confirmed Boolean; value string | supplied string only when confirmed | hold or two-step confirm |
| Rune Sorter | order | value ordered array; selected editing ID | JSON array | reorder selected tile |
| Lantern Chorus | selected | value array of independently selected IDs | JSON array | native checkboxes |
| Glyph Press | pattern | value ordered array (duplicates allowed) | JSON array | append/edit symbols |
| Comet Page | page; pages total | value integer; pages integer | selected number as text | navigation / number commit |
| Twin Gate | start, end | value ordered interval object | JSON object | constrained dual ranges |
| Orbit Dial | heading | value normalized numeric angle | angle as text | pointer angle or range |
| Ember Timer | seconds | value local snapshot; seconds default duration | JSON object | start/pause/resume/reset |

When listening from the application, read the committed host properties or documented custom-event detail instead of peeking at shadow children. Input and change events bubble and are composed, so they can reach listeners attached to the host or an ancestor. Input does not always mean confirmation: Bloom Charge intentionally provides a separate preview event while editing; Orbit Dial and Twin Gate provide continuous input and a final change; Ember Timer emits input on whole-second state changes and a distinct complete event at zero. Consult the [public contracts](docs/CONTROLS.md) and each guide for exact event payload and timing.

Array and object values are returned as fresh copies. This keeps unrelated consumers from mutating internal state accidentally. When an application wants to replace the control's value, use its public setter. If a property setter normalizes out-of-range, duplicate or unknown input, the current getter and rendered UI reflect normalized state. A direct programmatic assignment does not imitate a user activation.

## Form integration patterns

### Plain values and absence

```html
<script type="module" src="./controls/warp-pocket.js"></script>
<script type="module" src="./controls/prism-relay.js"></script>
<form id="preferences">
  <pv-warp-pocket name="pocket" value="spark"></pv-warp-pocket>
  <pv-prism-relay name="relay" value="linked"></pv-prism-relay>
</form>
```

Read native form data only after the browser upgrades the element. For the pocket the value is the selected ID. For an unchecked Prism Relay the relay field is absent. It is not the string false. Once checked, it submits linked.

```js
const form = document.querySelector('#preferences');
const data = new FormData(form);
console.log(data.get('pocket')); // spark initially
console.log(data.has('relay'));  // false initially
console.log(data.get('relay'));  // null initially
```

An unconfirmed Thump Hold follows the same omission principle. By contrast Lantern Chorus can meaningfully submit the JSON text [] when no lights are selected. That is a distinct user choice, not a missing field. Disabled fields are always excluded regardless of their current selection.

### Structured values

```html
<script type="module" src="./controls/twin-gate.js"></script>
<form id="filters">
  <pv-twin-gate name="interval" start="20" end="80"></pv-twin-gate>
</form>
```

```js
const data = new FormData(document.querySelector('#filters'));
const interval = data.get('interval');
if (typeof interval === 'string') {
  const {start,end} = JSON.parse(interval);
  console.log(start,end); // 20, 80 initially
}
```

Structured fields are JSON text and should be parsed deliberately. Native form collection transports values but does not validate application permissions, business rules or server constraints. A disabled field being omitted is not a signal that a security check succeeded. The consuming application owns validation, error handling and any network request. No component sends data by itself.

### Multiple components

Each component manages independent state even when repeated. Choose unique form names for unrelated fields. Reusing a name is ordinary repeated-value form behavior; use FormData.getAll when that is intentional. Native form reset restores declared defaults on each associated control. This is distinct from a control-specific action such as Center, Restore bounds, Clear pattern or the timer's inner Reset countdown. See [integration cookbook](docs/INTEGRATION.md) for complete examples and lifecycle caveats.

## Optional TypeScript contracts

Each runtime module has an identically named adjacent optional declaration file. Copy it beside the module if using TypeScript locally, or use the documented declaration import paths. Runtime imports remain JavaScript.

```ts
import type {TrailCoordinate} from './controls/trail-compass.js';
import './controls/trail-compass.js';

const scout = document.createElement('pv-trail-compass');
const destination: TrailCoordinate = {x:3,y:1};
scout.value = destination;
document.body.append(scout);
```

The declarations include HTMLElementTagNameMap entries for typed DOM creation. The browser tests still exercise the actual runtime rather than treating a declaration as evidence of behavior. The checked consumer test compiles valid uses and asserts deliberate invalid examples at compile time. No TypeScript compiler is required by a runtime consumer.

## Architecture

Each module registers a custom element, attaches a Shadow DOM, and uses ElementInternals for form participation. Inline original shape-rendered SVG drives visual feedback. The same state drives the programmatic API, actual interaction, readout, animation, accessibility and form submission. Motion uses short step-based timings, and reduced-motion users receive immediate state updates instead of animated choreography. No component makes an external request.

![Documented architecture diagram of native input, canonical state, artwork, accessible readout and native form data](docs/assets/state-flow.svg)

Native input is the source, not the generated art. Each module initializes state from its supported default attributes, normalizes incoming values, updates the canonical property, paints the original scene and synchronizes accessibility and form state from the same contract. One instance does not read another's private fields. Timed controls use actual performance time and cancel animation callbacks when disconnected. Pointer gestures use capture and cancellation where meaningful. A keyboard pathway does not require hover, dragging or reading the art.

Use the browser keyboard normally: arrow keys / Home / End for the native range, arrow keys across the radio group, and Space or Enter for the switch and normal buttons. Resetting the containing HTML form returns the declared default. Disabled controls do not submit values. [Architecture](docs/ARCHITECTURE.md) describes initialization, emitted events, lifecycle, isolation and typed/public boundaries; [interaction design](docs/DESIGN.md) describes what the visual response means.

## Using and adapting the art

Every control's original scene is included as inline SVG in its standalone module. Use its documented Shadow DOM part names to style exposed surfaces without taking a dependency on private shadow structure. The host can be positioned using ordinary CSS. Some visual details are part of the authored scene and intentionally do not accept arbitrary input; do not assume a CSS part or custom property exists unless documented in the relevant guide.

```css
pv-thump-hold {
  display: block;
  width: 100%;
  max-width: 420px;
}
pv-thump-hold::part(frame) {
  margin-inline: auto;
}
```

The illustration in this README is a source-art excerpt from the actual gallery. The separate explanatory architecture figure is project-authored documentation. Neither is an additional control or an external runtime asset. Artwork and code attribution are recorded in [design and provenance](docs/PROVENANCE.md). Controls use no downloaded sprites, fonts, fan illustrations, audio or external runtime calls. The original code license does not grant rights over unrelated third-party materials.

## Accessibility and browser support

A distinctive control still has to perform its task when illustration or animation is unavailable. Use Tab to reach actual native interaction surfaces and verify the documented keyboard path. The map grid and rotary drag both have keyboard alternatives; Thump Hold provides a two-activation alternative for people who cannot hold a pointer or key. Status text accompanies important state changes. Reduced-motion media preference disables state transitions while keeping values and final geometry accurate.

These are design and test claims, not a blanket accessibility certification. The repository hosts Chromium interaction tests at 1280, 390 and 320 CSS-pixel widths, with reduced motion at the narrowest width; isolated consumer pages are also checked at mobile width. Other browser engines and assistive technology configurations are not claimed fully tested. ElementInternals, form-associated custom elements, Shadow DOM and native ES module support are required; no compatibility polyfill is shipped. See [accessibility guidance](docs/ACCESSIBILITY.md) and [browser support](docs/BROWSER-SUPPORT.md).

## Development and verification

Start from an exact commit and use the actual public gallery and isolated examples instead of visual inspection alone. Current tests are organized in layers:

| Gate | What it proves | What it does not prove |
| --- | --- | --- |
| Static inventory | source/module registration, manifest count, direct example and guide linkage, no expected imports/assets/network calls | actual browser geometry or all malicious input |
| Gallery browser behavior | real keyboard, buttons, pointer gestures, form submission/reset/disabled, visible state and mobile width | all browser engines and assistive tools |
| Isolated examples | only the corresponding runtime module loads; declared form state and lifecycle work without the gallery | framework-specific integration |
| Strict TypeScript | consumer import resolution, typed element creation, expected compile-time errors | runtime correctness by itself |
| Code-only artifact | precise package file list and no runtime dependency declaration | actual public registry publication |
| Pages deployment | verified static artifact published by Actions | external availability forever or later commits |

A completed GitHub Actions run must correspond to the source commit in question. Check the [Actions history](https://github.com/brajesh31-dev/pixel-verb-ui/actions/workflows/pages.yml) rather than assuming that the latest source is already live. The documented prior successful run for the 12-control checkpoint is [51877120126](https://github.com/brajesh31-dev/pixel-verb-ui/actions/runs/51877120126). New documentation enhancements still use full hosted validation.


```sh
node tests/static.cjs
node tests/documentation.cjs
python3 -m http.server 8000
```

The static gate verifies actual file inventory, syntax, standalone modules, form association, original pixel art and gallery linkage. The Playwright test suite runs independent interactions at desktop and mobile widths; the repository workflow pins the browser test dependency only for development, not runtime. See [testing details](docs/TESTING.md). Each examples/<component>.html is a separate consumer page with only its corresponding single-module import, actual default FormData, disabled compatibility and form reset. TypeScript declarations sit beside runtime modules and are not additional runtime files.

## Documentation map

| Area | Guide |
| --- | --- |
| Actual component contracts | [Control catalog](docs/CONTROLS.md), linked individual developer guides above |
| Application embedding and form patterns | [Integration cookbook](docs/INTEGRATION.md) |
| Browser feature requirements and limits | [Browser support](docs/BROWSER-SUPPORT.md) |
| Keyboard, motion, screen-reader and manual QA | [Accessibility guide](docs/ACCESSIBILITY.md) |
| Module/state lifecycle and architecture | [Architecture](docs/ARCHITECTURE.md) |
| Original art, motion style and interaction principles | [Design system](docs/DESIGN.md), [Provenance](docs/PROVENANCE.md) |
| Validation, test matrix and troubleshooting | [Testing](docs/TESTING.md), [Troubleshooting](docs/TROUBLESHOOTING.md) |
| Security threat model and private reporting | [Security policy](SECURITY.md), [security model](docs/SECURITY-MODEL.md) |
| Maintainer safeguards and issue workflow | [Contributing](CONTRIBUTING.md), [maintainer playbook](docs/MAINTAINER.md) |
| Support and reproducible reports | [Support](SUPPORT.md) |
| Package and archive status | [Distribution](docs/DISTRIBUTION.md) |

## Distribution

The source manifest stays private to prevent accidental publication. **13 original-code GitHub Packages and 13 named v0.0.1 GitHub prereleases are public and verified**, including the umbrella and twelve individually installable controls. All 26 npm archives (13 personal and 13 organization) are ready for future staged submission; none have been submitted. Actual npm publication is deferred until explicitly requested and the owner completes their approval. All twelve exact-source jsDelivr runtime links match the verified release commit. The direct one-file import remains available without any registry. Consult the [distribution guide](docs/DISTRIBUTION.md) and [durable staging inventory](docs/STAGING-INVENTORY.md) for exact source, package coordinates, local toolchain versions, archive digests, and rebuild instructions.

## Support and contribution

If a control is not behaving as expected, first reproduce it in its isolated example. Provide the component tag, browser/version, exact steps, expected versus observed value and a minimal local snippet with no private data. For questions or integration problems, consult [Support](SUPPORT.md) and [Troubleshooting](docs/TROUBLESHOOTING.md). For a potential vulnerability, use the [Security policy](SECURITY.md) and avoid public exploit details.

Contributions are reviewed against real user-facing intent and existing behavior. A visual recolor alone is not another component. A motion enhancement must remain state-driven, maintain native semantics, and not introduce external artwork or audio. Add tests for actual behavior, preserve one-file runtime use and provide precise documentation. Each component's optional developer artifacts should help real consumers, not inflate the repository file count. See [Contributing](CONTRIBUTING.md) and the [maintainer playbook](docs/MAINTAINER.md).

## License

MIT applies to original code, including the inline original pixel-art construction. No protected characters or copied reference assets are included. The controls are fictional interface metaphors and do not manipulate real-world devices.
