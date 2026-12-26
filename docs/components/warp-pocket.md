# Warp Pocket

[Standalone example](../../examples/warp-pocket.html) · [One-file runtime](../../controls/warp-pocket.js) · [TypeScript declaration](../../controls/warp-pocket.d.ts)

Warp Pocket is a finite, single-choice input. Four independently labeled native radio buttons are the control, and the small pixel scout physically travels to the corresponding portal as actual value changes. The station has separately drawn columns, track tiles, pocket cargo and an animated warp halo. The scene is original inline art, not a screenshot or external sprite.

## Values and state model

The valid identifiers are leaf, spark, orb and shell. The attribute value defines default selection; the property value describes current selection and normalizes unsupported values to leaf. Current value always corresponds to exactly one selected radio and one highlighted portal.

```html
<script type="module" src="./controls/warp-pocket.js"></script>
<form>
  <pv-warp-pocket name="resource" value="orb"></pv-warp-pocket>
</form>
```

```js
const picker = document.querySelector('pv-warp-pocket');
picker.addEventListener('change', ({detail}) => console.log(detail.value));
picker.value = 'shell';
```

Property assignment is silent. A real user radio change commits immediately and dispatches a bubbling input/change pair with a fresh value detail. Native form data uses the host name and the selected identifier as plain text. Native reset reverts to the value attribute, not the last selected value. A disabled component is absent from submission.

## Navigation

Use Tab into the selected radio, then Arrow keys to navigate. Clicking the visible label gives direct selection without needing to interact with the illustrated portal. The portal's highlighted state and runner position are both derived from the radio selection. If motion reduction is active, the runner relocates immediately and warp flash is suppressed. Ordinary focus indication and textual heading still communicate the selection.

## Verification

The hosted browser test begins at spark, presses ArrowRight to select orb, checks actual selected value, portal identifier, transform position and FormData, resets the host form and verifies disabled state. The independent example initializes spark and proves no other runtime module is imported. Consumers should not depend on internal shadow nodes or CSS class names: use the public value, disabled and change interface instead.
