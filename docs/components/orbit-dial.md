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
