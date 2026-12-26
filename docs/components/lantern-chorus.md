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

User toggles commit a real change and emit one input/change pair with the selected array. Light all and Extinguish all change the combination only if necessary. Programmatic value assignments remain silent. The host form field is JSON text, including an empty array if nothing is selected; disabled is absent entirely. Outer form reset returns the declared combination.

## Interaction and motion

Each lantern has a separately labeled native checkbox; Tab and Space work as normal. Clicking visible labels and native controls are both supported. The status text lists selected lantern names, and the count displays current cardinality. Visual distinctions use glow, physical movement, checked boxes and text, never color alone. Reduced-motion mode disables swing/fades but keeps all checked and illuminated states accurate.

## Validation

The browser suite toggles Signal by keyboard, verifies the three-light selection and matching number of highlighted lanterns, checks JSON, enables all, clears all and resets. It confirms disabled suppresses the field. The standalone example begins with signal/amber rather than the gallery's paper/moon, proving independent initialization. No real street lights or hardware are affected; only local component state is changed.
