# Rune Sorter

[Standalone example](../../examples/rune-sorter.html) · [One-file runtime](../../controls/rune-sorter.js) · [TypeScript declaration](../../controls/rune-sorter.d.ts)

Rune Sorter is an actual ordered permutation editor. Three distinct illustrated tiles correspond exactly to ember, moss and tide. Choosing a rune does not affect the submitted order. The selected rune moves one position in the ordered sequence through a native left or right action. The artwork travels to the new position in the same state transaction.

## State

The order attribute accepts a comma-separated permutation as the reset default. Unsupported and repeated identifiers are normalized by retaining the first valid occurrence of any supported rune, then appending missing identifiers in stable order. The value property is a fresh array; consumer mutation of the returned array does not mutate component state. The selected property identifies the rune being edited, separate from the submitted permutation.

```html
<script type="module" src="./controls/rune-sorter.js"></script>
<form>
  <pv-rune-sorter name="priority" order="tide,ember,moss"></pv-rune-sorter>
</form>
```

```js
const sorter = document.querySelector('pv-rune-sorter');
sorter.value = ['ember','tide','moss'];
sorter.selected = 'tide';
sorter.addEventListener('change', e => console.log(e.detail.value));
```

The field is a JSON array string. Radio selection does not emit a reorder event: it only changes which tile will move. Actual movement commits a single input/change pair with a copied ordered list. The left/right buttons disable at the actual edge, so moving outside the permutation cannot occur. Restore order commits the declared default if changed; outer form reset restores silently. Disabled excludes form submission.

## Accessibility

The editor uses native radio labels for choosing a tile, arrow keys to select within the group, native move buttons with visible focus, and textual feedback listing current positions and ordered names. The illustrated tiles are hidden from assistive technology rather than adding a second interaction model. Reduced motion removes transition and spark animation. Users do not need drag-and-drop precision.

## Verification

Browser tests swap the actual selected rune, check edge disabling, SVG translation, and submitted JSON. They verify that native radio selection does not change the permutation, restore order, normalize invalid and duplicate items, and test outer reset and disabled states. The independent example defaults to a nonstandard permutation, proving the order attribute works without the gallery.

## Exact API reference

| Surface | Contract |
| --- | --- |
| order attribute | Comma-separated declared permutation; reset default. |
| value property | Fresh array containing each recognized rune exactly once. |
| selected property | Editing selection only: ember, moss, tide. |
| disabled | Blocks native movement and selection; field omitted. |
| input/change | Actual order changes carry detail.value (fresh array). |
| parts | frame, scene. |

The application data is the ordered permutation. The highlighted rune is only which item is being edited; it is not a second submitted form field. Changing the selected property alone is not a reorder event.

### Normalization examples

| Assigned value | Normalized ordered value |
| --- | --- |
| ["tide","ember","moss"] | ["tide","ember","moss"] |
| ["moss","moss","unknown"] | ["moss","ember","tide"] |
| [] | ["ember","moss","tide"] |
| Non-array input | default complete stable order |

Native left/right controls move a selected tile one position. If a tile is at the first or last position, the impossible movement is disabled. The operation changes the order, not tile count, identifier or selection.

## Example: priority order in a settings form

```js
const sorter = document.querySelector('pv-rune-sorter');
sorter.addEventListener('change', ({detail}) => {
  const [first,second,last] = detail.value;
  console.log({first,second,last});
});
sorter.value = ['tide','ember','moss'];
sorter.selected = 'ember';
```

When reading from FormData, parse the JSON array. The host can validate that all expected items are present before accepting a persisted priority list. Don't assume the current editing selection equals the first item.

## Keyboard and regression checklist

The native radios choose an item and expose text labels. Focus the desired radio, then activate Move left or Move right. The rendered tile position should move with actual list order. The text readout identifies the selected tile and lists all current positions. The movement buttons and visible focus work without drag-and-drop.

Test every edge, repeated movement, editing selection with no reorder, external array mutation, invalid programmatic input, restore order, form reset and disabled. The hosted gallery tests verify moving a tile, edge disabling, actual SVG translation, native JSON submission and normalization. The standalone example uses a different declared default order to test reset isolation. These are concrete acceptance checks, not a statement that a screen reader or every browser engine has been independently certified.
