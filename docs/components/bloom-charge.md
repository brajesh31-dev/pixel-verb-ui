# Bloom Charge

[Standalone example](../../examples/bloom-charge.html) · [One-file runtime](../../controls/bloom-charge.js) · [TypeScript declaration](../../controls/bloom-charge.d.ts)

Bloom Charge is a deliberately committed numeric selection, not a decorative progress illustration. The draft range covers 0–100 in steps of five. The bloom gets physically fuller as the draft rises; each petal appears at its own threshold. The left gauge reports draft energy and the right gauge reports the confirmed value. The preview can be changed repeatedly before confirmation without altering the outer form.

## Integration

Import the module once, then use the element wherever a native form control is accepted.

```html
<script type="module" src="./controls/bloom-charge.js"></script>
<form>
  <pv-bloom-charge name="intensity" value="30"></pv-bloom-charge>
</form>
```

The attribute specifies the reset default. Current value is a numeric property. Assigning a property silently updates both draft and committed state. Non-finite values normalize to zero, valid values clamp to the 0–100 range and round to five. Read-only draft is useful for a live preview while value records the actual committed selection. Call commit only when explicit confirmation is intended; its Boolean result identifies whether a state change occurred.

```js
const c = document.querySelector('pv-bloom-charge');
c.addEventListener('preview', event => console.log(event.detail.value));
c.addEventListener('change', event => console.log('Committed', event.detail.value));
```

Preview emits a custom preview event only; confirmation emits one bubbling input/change pair. Programmatic assignment and restore do not emit committed events. If draft is already committed, Confirm and Restore are disabled. A disabled ancestor fieldset or host disabled attribute stops changes and suppresses FormData submission.

## Interaction and accessibility

The real native range takes arrow, Home and End keys. Confirm and Restore are native buttons; their accessible names stay stable. The textual readout exposes both values rather than relying on color. Focus remains visibly outlined. Reduced-motion preference removes step animations, but every petal still displays the accurate draft state. The bloom and gauges are visual aids hidden from assistive technologies, not extra duplicated controls.

## Validation

The gallery test moves to 100 via keyboard, proves confirmed value remains 25, checks all ten petal thresholds, commits once, verifies FormData and the confirmed fill width, restores a draft, then exercises form reset and disabled submission. The isolated example loads exactly one source file and independently verifies default, reset and disabled semantics. Do not infer applied intensity from number of painted petals; read the committed property instead.
