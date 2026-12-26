# Trail Compass

[Standalone example](../../examples/trail-compass.html) · [One-file runtime](../../controls/trail-compass.js) · [TypeScript declaration](../../controls/trail-compass.d.ts)

Trail Compass is a two-axis coordinate selector on a five-by-five grid. This is not a map of real-world locations or external navigation. The scene's layered original topographical tiles provide a playful context; the scout moves to the actual selected row and column.

## Coordinates

Both axes are integers in the inclusive 0–4 range. Coordinates are zero-based in programmatic state. The display and accessible label use one-based columns and rows. The x and y attributes declare defaults; missing or nonnumeric defaults use 2. Values outside the range clamp. The value property returns a fresh coordinate object, so mutating a returned object cannot change internal state.

```html
<script type="module" src="./controls/trail-compass.js"></script>
<form>
  <pv-trail-compass name="tile" x="1" y="3"></pv-trail-compass>
</form>
```

```js
const compass = document.querySelector('pv-trail-compass');
compass.value = {x:4, y:0};
compass.addEventListener('change', event => console.log(event.detail));
```

FormData produces JSON text such as {"x":4,"y":0}. Consumers should parse the field as JSON. User movement emits bubbling input/change with the fresh coordinate object; programmatic assignments remain silent. The Center action selects the middle coordinate independently of the outer form reset, which restores declared x/y attributes.

## Keyboard and pointer behavior

Tiles use a radiogroup with exactly one selected tile and roving tabindex. Arrow keys move one step on either axis, Home selects top-left and End selects bottom-right. Coordinates clamp rather than wrapping at boundaries. Pointer/touch can directly select a tile. Focus remains on the selected tile when navigating via keyboard. Disabled state blocks all move actions and submission. Reduced motion simply updates the position without tweening.

## Validation

Browser tests start centered, use both axes by keyboard, check actual coordinate and proportional scout position, verify JSON form data, click top-left, then exercise reset and disable. The separate example initializes x=1/y=3 and verifies its asymmetric default. Do not use internal tile transforms as application state; use the value property and committed change events.
