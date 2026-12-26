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

## Exact API reference

| Surface | Contract |
| --- | --- |
| value attribute | Initial reset choice; supported IDs leaf, spark, orb, shell. |
| value property | Current selected ID, normalizes unknown input to leaf. |
| disabled property/attribute | Native interaction off, host field omitted. |
| name attribute | Field name; serialized as the selected ID string. |
| input/change | User selection changes emit both, carrying detail.value. |
| parts | frame, scene. |

A value is a domain identifier, not the visible label or the index of the selected option. Persist the identifier rather than the visual portal position.

### Example application integration

```js
const pocket = document.querySelector('pv-warp-pocket');
const resourceDetails = {
  leaf: 'Garden material', spark: 'Energy token',
  orb: 'Navigation token', shell: 'Archive material'
};
pocket.addEventListener('change', ({detail}) => {
  console.log(resourceDetails[detail.value]);
});
pocket.value = 'orb'; // silent selection when loading saved preferences
```

If a host sets the property when loading saved preferences, the corresponding radio and scout repaint immediately without dispatching a fake user selection. The reset default remains the attribute. To establish a new default choice for reset, update the value attribute intentionally.

## State and native radio semantics

The radio group always represents exactly one option. Selecting the already active choice is not a distinct application change. Moving one radio with the arrow keys changes the current selection according to browser-native radio navigation. The component does not add a custom application action to unrelated buttons. The original art's warp halo is a visual response to the real change, not a second control requiring separate activation.

| Scenario | Result |
| --- | --- |
| Initial value spark | spark selected and submitted |
| Assign property shell | shell selected, no input/change |
| Select leaf by native radio | leaf selected; input/change once |
| Assign unknown ID | leaf normalized; no event |
| Form reset | reset to spark if attribute remains spark |
| Disable host | no submitted field; selected state can still be read |

## Manual integration acceptance

- Verify that Tab reaches the checked native radio and arrow keys change the selected item.
- At narrow width, ensure the visible label remains reachable and focus is obvious.
- In reduced motion, check the selected portal and text even when the warp animation is disabled.
- Verify two instances remain independent when placed into the same form with separate names.
- A filter panel should read the host's current choice when reopening; it does not need to inspect the artwork.

Current hosted tests explicitly check keyboard navigation, portal ID, scout translation and form lifecycle. Treat additional manual scenarios as acceptance guidance rather than a claim of separate browser-engine coverage.
