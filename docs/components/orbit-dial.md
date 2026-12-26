# Orbit Dial

[Standalone example](../../examples/orbit-dial.html) · [One-file runtime](../../controls/orbit-dial.js) · [TypeScript declaration](../../controls/orbit-dial.d.ts)

Orbit Dial is a genuine rotary heading selector rendered as a mechanical pixel-art compass. It reports a local angle, not a physical direction sensor or navigation service. The needle rotates around a fixed center, and both the numeric heading and cardinal readout follow the same state.

## Integration

```html
<script type="module" src="./controls/orbit-dial.js"></script>
<form>
  <pv-orbit-dial name="heading" heading="90"></pv-orbit-dial>
</form>
```

Heading is normalized to the nearest increment of five degrees, wrapping within [0,360). Thus 360 is 0, negative 15 becomes 345, and a non-finite value becomes zero. The heading attribute supplies reset default; the value property reads or silently updates current heading. A primary pointer drag changes the actual heading according to the position measured around the illustrated center. Pointer cancellation restores the heading at gesture start, and release commits a change if the gesture moved.

```js
const compass = document.querySelector('pv-orbit-dial');
compass.addEventListener('input', e => console.log('Preview heading',e.detail.value));
compass.addEventListener('change', e => console.log('Selected heading',e.detail.value));
compass.value = 135;
```

Keyboard arrow/Home navigation on the needle moves by five or returns north. The separately labeled native range is a redundant accessible control, with steps of five and bounded native endpoints. Plus/minus fifteen buttons wrap angular values; North returns zero. User input details report the current numeric angle and bubbling composed events. The host form submits a plain decimal string.

## Motion and accessibility

Needle rotation and numeric readout share state. The drag target is a labeled native button with keyboard behavior, while a traditional native range offers an alternate input. Reduced motion removes interpolation but updates the angle. Focus is visible. Disabled cancels an active gesture, blocks new input, and excludes the field from submission.

## Validation

Tests use real pointer and keyboard gestures and inspect state, degree display, actual rotor transform, numeric form value, reset and disabled behavior. The independent consumer loads only this module and starts east (90 degrees), without gallery context.

## Exact API reference

| Surface | Contract |
| --- | --- |
| heading attribute | Declared default normalized to nearest 5° in [0,360). |
| value property | Current numeric angle; writing cancels active drag and normalizes silently. |
| disabled | Cancels active gesture, prevents native interaction, omits field. |
| input/change | Actual angle movement; detail.value numeric. Drag emits input during movement and final change when moved. |
| parts | frame, scene, dial. |

The public angle is a local selector, not compass sensor input. The normalization wraps negative values and a complete rotation; the separate native range offers bounded keyboard endpoints from 0 to 355. The directional label is the nearest cardinal/octant display for the selected angle.

### Input and boundary examples

| Operation | Result |
| --- | --- |
| heading=90 | 90°, east |
| +15 action | 105° |
| ArrowRight on dial | 110° |
| Native range Home | 0° |
| Assign 360 | 0° |
| Assign -15 | 345° |
| Assign 87 | 85° |
| Pointer cancel | initial angle at start of gesture |
| Native reset | 90° if heading attribute remains 90 |

A pointer drag measures angular position around the scene's center rather than tracking a linear slider. The dial hit area uses native button semantics with an explicit keyboard path. A pointer release commits the final normalized angle; canceled gestures restore the starting angle. The native range and incremental buttons offer equivalent choices without requiring precise pointer motion.

## Example host integration

```js
const orbit = document.querySelector('pv-orbit-dial');
orbit.addEventListener('input', ({detail}) => {
  console.log('Preview heading', detail.value);
});
orbit.addEventListener('change', ({detail}) => {
  console.log('Committed local heading', detail.value);
});
orbit.value = 270;
```

A graphic application can rotate a preview during input and apply its own setting on change. FormData submits a plain decimal string. The browser never reads geographic location, device orientation, physical heading or a sensor.

## Acceptance and accessible operation

Verify a drag around the center, actual angle readout and rotor transform, keyboard increments, wraparound, native range Home, pointer cancellation, reset and disabled. At reduced motion, angular state and needle position still update. The hosted gallery test includes actual pointer angle measurement and a keyboard path; the isolated example starts at 90 degrees. Broader touch-device and assistive technology validation should still be done for a consuming product.
