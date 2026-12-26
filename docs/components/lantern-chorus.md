# Lantern Chorus

[Standalone example](../../examples/lantern-chorus.html) · [One-file runtime](../../controls/lantern-chorus.js) · [TypeScript declaration](../../controls/lantern-chorus.d.ts)

Lantern Chorus allows independent multiple choice. Each of the four original street lanterns illuminates its own glow and reflected light only when its matching native checkbox is selected. The sway follows individual user change; the street scene does not invent other selections.

## Integration

```html
<script type="module" src="./controls/lantern-chorus.js"></script>
<form>
  <pv-lantern-chorus name="lighting" selected="paper,amber"></pv-lantern-chorus>
</form>
```

Available identifiers are paper, signal, moon, and amber. The selected attribute declares default combination. The value property accepts an array, deduplicates it and returns selected identifiers in stable listed order. Unsupported values are ignored. Returned arrays are fresh copies. A selection array can contain any combination, including zero or all four.

User toggles commit a real change and emit one input/change pair with the selected array. Light all and Extinguish all change the combination only if necessary. Programmatic value assignments remain silent. The host FormData field is JSON text, including an empty array if nothing is selected; disabled is absent entirely. Outer form reset returns the declared combination.

## Interaction and motion

Each lantern has a separately labeled native checkbox; Tab and Space work as normal. Clicking visible labels and native controls are both supported. The status text lists selected lantern names, and the count displays current cardinality. Visual distinctions use glow, physical movement, checked boxes and text, never color alone. Reduced-motion mode disables swing/fades but keeps all checked and illuminated states accurate.

## Validation

The browser suite toggles Signal by keyboard, verifies the three-light selection and matching number of highlighted lanterns, checks JSON, enables all, clears all and resets. It confirms disabled suppresses the field. The standalone example begins with signal/amber rather than the gallery's paper/moon, proving independent initialization. No real street lights or hardware are affected; only local component state is changed.

## Exact API reference

| Surface | Contract |
| --- | --- |
| selected attribute | Comma-separated declared default combination. |
| value property | Fresh array of recognized identifiers, deduplicated in stable listed order. |
| disabled | Blocks native selection and all/clear actions; field omitted. |
| input/change | Actual changed selection carries detail.value (fresh ordered set array). |
| parts | frame, scene. |

All four identifiers are distinct. The order of the value array follows the component's fixed ID order, not the chronology of user selection. Repeated or unknown input is removed. This is a set, in contrast to Rune Sorter's ordered permutation and Glyph Press's sequence supporting repetitions.

### State examples

| Operation | Value |
| --- | --- |
| selected="signal,amber" | ["signal","amber"] |
| Turn Paper on | ["paper","signal","amber"] |
| Light all | ["paper","signal","moon","amber"] |
| Extinguish all | [] |
| Assign ["moon","moon","bad"] | ["moon"] |
| Native reset | ["signal","amber"] |

A cleared combination still submits the JSON text [] because emptiness is a valid choice. A disabled host, in contrast, omits the field entirely.

## Example: grouped preferences

```js
const chorus = document.querySelector('pv-lantern-chorus');
chorus.addEventListener('change', ({detail}) => {
  const wantsSignal = detail.value.includes('signal');
  console.log('Signal selected:', wantsSignal);
});
chorus.value = ['paper','amber'];
```

Use each checkbox label as the real native interaction surface. The artwork glow and its reflected light correspond one-to-one with actual selected IDs. A single selection change can animate an individual lantern, while all/clear is a single actual group transition. The visual scene is not a device control.

## Acceptance and accessibility checks

Check Space on every checkbox, click labels, toggle individually, turn all on, clear all and restore a partial declared combination. Verify visible focus and textual selected names. Do not rely solely on the color of the lantern. At reduced motion, the selected classes and readout still change and the lantern swing can be removed. Multiple instances should not share set state.

The hosted gallery test explicitly covers a native keyboard toggle, matching illuminated count, JSON value, all/clear, reset and disabled; the isolated example uses a different selected pair. Additional combinations and assistive technology checks remain valuable manual verification.
