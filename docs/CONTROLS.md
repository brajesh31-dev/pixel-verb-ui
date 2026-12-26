# Control contracts

All six elements are open Shadow DOM custom elements. Each can be imported independently. Common behavior: `disabled` reflects the attribute; a disabled ancestor fieldset also disables the interactive surface and excludes submission. The host's `name` attribute determines the form field. Native form reset returns declared initial state. Programmatic changes are silent. Committed user input dispatches bubbling, composed `input` and `change` events whose detail carries the committed value.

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

## Consumer considerations

Load each module once, use unique field names for independent controls, and listen on the host for committed input. If multiple independent custom elements use the same form name, FormData may include repeated values. Allow the browser to upgrade custom elements before reading state. The browser needs modern custom-element, Shadow DOM, and form-associated custom-element support; no compatibility polyfill is bundled. All visuals and interaction stay within the component's shadow.
