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
