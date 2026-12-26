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

## Exact API reference

| Surface | Contract |
| --- | --- |
| x and y attributes | Declared 0–4 coordinates. Missing uses 2. |
| value property | Fresh {x,y} coordinate object; integer normalization and clamping. |
| disabled | Interaction disabled and field omitted. |
| input/change | Genuine user move emits both; detail is the fresh coordinate object `{x,y}`, not a nested value. |
| Center action | Sets current coordinate to {x:2,y:2}, independent of reset default. |
| parts | frame, scene. |

The distinction between one-based labels and zero-based state is intentional. Column 1, row 1 is x=0, y=0. Column 5, row 5 is x=4, y=4. Don't subtract one twice in a host that already stores a zero-based grid coordinate.

### Coordinate examples

| Operation | Result |
| --- | --- |
| Initial x=1 y=3 | {x:1,y:3} |
| ArrowRight | {x:2,y:3} |
| ArrowDown | {x:2,y:4} |
| ArrowDown at bottom | unchanged |
| Home | {x:0,y:0} |
| End | {x:4,y:4} |
| Center | {x:2,y:2} |
| Form reset | {x:1,y:3} |

## Example: select a tile for a local board

```js
const board = document.querySelector('pv-trail-compass');
board.addEventListener('change', ({detail}) => {
  const {x,y} = detail;
  const linearIndex = y * 5 + x;
  console.log('Selected board cell:', linearIndex);
});
board.value = {x:4,y:1};
```

Only the local coordinate is emitted. No GPS, mapping service or physical direction sensor is accessed. The renderer's translated scout coordinate is derived from state. Use the event detail or public value when deriving application indices.

## Interaction QA

The selected tile has the active radio state and the single keyboard tab stop. Arrow keys update both visual selection and focus. A pointer can select any tile, including a corner. Hitting a boundary retains the valid coordinate; repeated boundary movement is not a meaningful user change. The text label communicates the selected row and column without requiring the map image.

In application QA, test asymmetrical defaults, both axes, every corner, an already selected cell, reset and multiple instances. The hosted tests explicitly exercise the two axes and top-left direct selection; the independent example checks a noncentered default and native form lifecycle. Reduced-motion inspection verifies immediate placement rather than smooth transition.
