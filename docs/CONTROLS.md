# Control contracts

All twelve elements are open Shadow DOM custom elements. Each can be imported independently. Common behavior: `disabled` reflects the attribute; a disabled ancestor fieldset also disables the interactive surface and excludes submission. The host's `name` attribute determines the form field. Native form reset returns declared initial state. Programmatic changes are silent. Committed user input dispatches bubbling, composed `input` and `change` events whose detail carries the committed value.


## Individual contract guides

The following detailed guides describe actual defaults, current state, event shapes, native form behavior, application examples, accessibility and test boundaries. The runtime modules remain independently usable; these are optional developer resources.

| Control | Developer guide | Independent example |
| --- | --- | --- |
| Bloom Charge | [Guide](components/bloom-charge.md) | [Example](../examples/bloom-charge.html) |
| Warp Pocket | [Guide](components/warp-pocket.md) | [Example](../examples/warp-pocket.html) |
| Prism Relay | [Guide](components/prism-relay.md) | [Example](../examples/prism-relay.html) |
| Trail Compass | [Guide](components/trail-compass.md) | [Example](../examples/trail-compass.html) |
| Thump Hold | [Guide](components/thump-hold.md) | [Example](../examples/thump-hold.html) |
| Rune Sorter | [Guide](components/rune-sorter.md) | [Example](../examples/rune-sorter.html) |
| Lantern Chorus | [Guide](components/lantern-chorus.md) | [Example](../examples/lantern-chorus.html) |
| Glyph Press | [Guide](components/glyph-press.md) | [Example](../examples/glyph-press.html) |
| Comet Page | [Guide](components/comet-page.md) | [Example](../examples/comet-page.html) |
| Twin Gate | [Guide](components/twin-gate.md) | [Example](../examples/twin-gate.html) |
| Orbit Dial | [Guide](components/orbit-dial.md) | [Example](../examples/orbit-dial.html) |
| Ember Timer | [Guide](components/ember-timer.md) | [Example](../examples/ember-timer.html) |

See [Integration](INTEGRATION.md) for common form patterns, [Accessibility](ACCESSIBILITY.md) for supported keyboard paths, and [Testing](TESTING.md) for concrete verification evidence.

## Bloom Charge — `pv-bloom-charge`

- `value` attribute defines default committed value, rounded to increments of five in the inclusive 0–100 range.
- `value` property returns or silently sets current committed value; `draft` is read-only and follows the native range.
- `commit()` applies a distinct draft while enabled. It returns true only if value changed.
- `preview` event carries `detail.value` while the range is adjusted. It does not mutate submitted form data.
- Confirm highlights the current applied energy, radiates pixel petals and emits exactly one input/change pair. Restore returns draft to committed value without submitting anything new.
- Development module export: `BloomCharge`. Part names: frame, scene, value, range, confirm.

## Warp Pocket — `pv-warp-pocket`

- `value` is one of leaf, spark, orb or shell; invalid values normalize to leaf.
- Attribute value defines default; property changes update the selected radio and move the runner silently.
- Native radio changes immediately commit a selected pocket and update submitted form value.
- Arrow keys navigate the native radio group. Focus indication surrounds the radio's visible label.
- Parts: frame, scene. Export: `WarpPocket`.

## Prism Relay — `pv-prism-relay`

- `checked` attribute defines the initial Boolean; `checked` property is current state.
- `value` attribute/property is the submitted string, default "on".
- Native button role switch uses `aria-checked` and responds to keyboard Space/Enter. It is not a decorative element.
- Checked submits the value; unchecked is absent from FormData, matching checkbox semantics.
- Crystal geometry joins only when checked, separates on release.
- Parts: frame, scene, switch. Export: `PrismRelay`.

## Trail Compass — `pv-trail-compass`

- `x` and `y` attributes define the default position. Both accept integer values from 0 through 4; missing or nonnumeric fields default to 2.
- Read or assign `value` as a fresh `{x,y}` object. Values clamp to the five-by-five map. User moves emit input/change with the same coordinate object; programmatic writes are silent.
- The map is a radio group with exactly one selected cell, moving roving tabindex, arrow keys for both axes, Home/End for extreme corners, or direct pointer/touch selection.
- The scout translates to the selected cell; reduced motion immediately updates without animation. The independent Center button moves to {x:2,y:2}, rather than resetting the whole form.
- Native reset restores initial attributes, and the form value is JSON text containing x and y.
- Parts: frame, scene. Export: `TrailCompass`.

## Thump Hold — `pv-thump-hold`

- Original typographic "THUMP!" is a native button itself, not overlay art behind a detached input.
- A primary pointer press or keyboard Space/Enter held for 700ms progressively compresses the letters and updates a progressbar. Releasing, loss of pointer capture, blur, disable or disconnect cancels an incomplete hold. No confirmation event is fired on cancellation.
- Click the alternate confirmation button twice for a deliberate non-hold path. Completing either path commits Boolean `confirmed` and emits input/change with `detail = {confirmed, value}`.
- Attribute `confirmed` defines initial state; property `confirmed` silently sets current state. Attribute/property `value` supplies the submitted string (default "confirmed"). An unconfirmed element is absent from FormData.
- Reset clears current local confirmation and emits if state changed; outer form reset restores the declared default silently.
- Part names: frame, scene, hold. Module export: `ThumpHold`.
- This component does not play audio or perform any external action; host applications own whatever confirmation represents. No background timer survives disconnection.

## Rune Sorter — `pv-rune-sorter`

The order is an actual application-level ordered permutation of ember, moss and tide. Separate native radios select a specific rune to move; move controls commit an actual left/right adjacent swap and pixel sprites animate along the same positions. Selecting a rune does **not** modify the ordered value or emit an order change.

- Use `<pv-rune-sorter name="priority" order="tide,ember,moss"></pv-rune-sorter>` after loading its standalone ES module.
- The host's value is a fresh array; assignments silently normalize unknown and repeated identifiers, retaining first known occurrence then appending absent identifiers in stable default order.
- FormData serializes committed order as JSON. The selected property is independent of order and accepts one of the recognized identifiers.
- Native radio keyboard selection and move buttons provide equivalent keyboard operation. Activated move calls dispatch input/change once, with a copied ordered array in detail.
- Restore and outer form reset revert to declared initial order (outer reset silently). Selecting a token is only a selection for editing, not a change to the submitted permutation.
- Part names: frame, scene. Export: `RuneSorter`.

## Lantern Chorus — `pv-lantern-chorus`

- Attribute `selected` supplies initial comma-separated identifiers chosen from paper, signal, moon, amber. The property `value` accepts a selected array, deduplicates and normalizes in stable listed order, and returns a fresh array.
- Every native checkbox independently controls its lantern; the state-driven scene uses glow, cast light and actual swing only when toggled. Light all and extinguish all are explicit actions that emit one input/change pair if the selection changed.
- Form data is JSON representing the selected array, including [] when nothing is chosen. Outer reset returns declared selected defaults. Disabled prevents interaction/submission.
- Part names: frame, scene. Export: `LanternChorus`.

## Glyph Press — `pv-glyph-press`

- `pattern` attribute declares an initial comma-separated pattern of sun, leaf, wave and star. Unlike ordering/multi-selection, repeated symbols are meaningful and retained; the maximum is six entries.
- Native button presses or numeric keys 1–4 while focused within the control append one symbol. Backspace removes the most recent symbol. Clear empties the pattern. All use the same state and emit a committed event pair only when changed.
- Values are a fresh array through the `value` property; programmatic writes normalize unsupported entries, cap length at six, and remain silent.
- FormData contains the JSON pattern, including an empty array. This is a non-sensitive design/configuration input, NOT a secret or authentication system.
- Outer form reset restores initial declared pattern, and disabled excludes the control from form submission.
- Parts: frame, scene. Export: `GlyphPress`.

## Comet Page — `pv-comet-page`

- `pages` attribute/property configures total pages, clamped to an integer between 1 and 24. `page` declares default page; current `value` is an integer clamped within actual total.
- Native first/previous/next/last action buttons commit a page and disable at their actual boundary. Jump input is a draft number; Go or Enter commits its normalized page. Invalid empty jumps are not a new state. Changing current page moves the bookmark and filled trace to the selected point while rebuilding the actual count markers.
- Inputs emit committed page detail `{value,pages}`; programmatic writes silently update. FormData submits the page string. Outer reset restores default within current page count, and disabled excludes form data.
- Parts: frame, scene. Export: `CometPage`.

## Twin Gate — `pv-twin-gate`

- Attributes `start` and `end` declare default endpoints in steps of 5 within 0–100. Current `value` is a fresh `{start,end}` object. Programmatic reversed endpoints normalize to sorted bounds, and invalid bounds use respective defaults.
- Two separately labeled native ranges constrain each other. Lower cannot travel above current upper; upper cannot travel below current lower. Keyboard arrows/Home/End follow the native range constraints, and a zero-width interval is valid.
- Each actual native input changes its corresponding endpoint and the SVG post/interval immediately and emits an input event; finishing the native change emits change. Full interval and Restore bounds commit both ends together.
- The form value is JSON, outer form reset restores declared defaults, and disabled excludes submission. Both endpoints are rendered with actual proportional transforms.
- Parts: frame, scene. Export: `TwinGate`.

## Orbit Dial — `pv-orbit-dial`

- `heading` attribute defines default angular heading. `value` is current numeric angle normalized to the closest 5° in [0,360). Negative values and multiples of a complete turn wrap.
- The compass's native button accepts primary pointer drag around its center. Pointer cancellation restores initial gesture state; releasing emits the final change if it moved. Arrow keys adjust by 5°, Home selects North.
- Native range offers an alternative, with 0–355 bounds; ±15° buttons and North provide explicit angular actions.
- User changes emit input/change with `detail.value`; programmatic assignments are silent. FormData is a numeric string, disabled excludes the field and outer reset restores declared heading.
- Parts: frame, scene, dial. Export: `OrbitDial`.

## Ember Timer — `pv-ember-timer`

- `seconds` attribute/property sets declared default duration (5–300 seconds). Actual countdown is local browser state with no external action. Native Set updates current duration while stopped, Start/Resume runs, Pause freezes, inner Reset returns current chosen duration and outer form reset restores declared default.
- `value` returns a fresh `{duration,remaining,running}` snapshot with whole-second remaining value rounded up; assigning a snapshot restores paused state rather than starting a timer.
- Actual timing uses monotonic performance.now with requestAnimationFrame scheduling, not frame-counted timing. Input fires on whole-second updates; Start/Pause/Reset and actual completion emit changes. A completion emits a separate `complete` event once.
- Disabled pauses and excludes submission. Disconnect pauses without leaving animation tasks. FormData carries JSON snapshot. Reduced motion removes ember flicker, not elapsed-time logic.
- Parts: frame, scene. Export: `EmberTimer`.

## Consumer considerations

Load each module once, use unique field names for independent controls, and listen on the host for committed input. If multiple independent custom elements use the same form name, FormData may include repeated values. Allow the browser to upgrade custom elements before reading state. The browser needs modern custom-element, Shadow DOM, and form-associated custom-element support; no compatibility polyfill is bundled. All visuals and interaction stay within the component's shadow.
