# Pixel Verb UI

**Controls in motion.** Original pixel-art UI elements whose action expresses real input, not decorative cards. Each control is a standalone ES module containing its own CSS, hand-built SVG pixels, interaction logic and accessibility semantics. No external imagery, fonts, audio, network dependencies or frameworks.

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

The target is not a claim that 175 components already exist. The fifth control uses a non-audible manga-style sound-effect graphic as the button itself. All future entries must be distinct controls and pass both dependency and functional verification.

## Quick start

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

Preview changes in Bloom Charge are explicitly separate from the confirmed value. In Warp Pocket and Prism Relay, values commit on actual native radio/switch input. Programmatic property changes do not synthesize input/change events.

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

## Architecture

Each module registers a custom element, attaches a Shadow DOM, and uses ElementInternals for form participation. Inline original shape-rendered SVG drives visual feedback. The same state drives the programmatic API, actual interaction, readout, animation, accessibility and form submission. Motion uses short step-based timings, and reduced-motion users receive immediate state updates instead of animated choreography. No component makes an external request.

Use the browser keyboard normally: arrow keys / Home / End for the native range, arrow keys across the radio group, and Space or Enter for the switch and normal buttons. Resetting the containing HTML form returns the declared default. Disabled controls do not submit values.

## Development and verification

```sh
node tests/static.cjs
python3 -m http.server 8000
```

The static gate verifies actual file inventory, syntax, standalone modules, form association, original pixel art and gallery linkage. The Playwright test suite runs independent interactions at desktop and mobile widths; the repository workflow pins the browser test dependency only for development, not runtime. See [testing details](docs/TESTING.md). Each examples/<component>.html is a separate consumer page with only its corresponding single-module import, actual default FormData, disabled compatibility and form reset. TypeScript declarations sit beside runtime modules and are not additional runtime files.

## Distribution

The current package manifest is private. A public, code-only GitHub Packages release will require a separately verified registry workflow. The direct one-file source remains usable without any package registry. Do not confuse source availability with registry publication.

## License

MIT applies to original code, including the inline original pixel-art construction. No protected characters or copied reference assets are included. The controls are fictional interface metaphors and do not manipulate real-world devices.
