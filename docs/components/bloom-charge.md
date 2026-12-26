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

## Exact API reference

| Surface | Type | Behavior |
| --- | --- | --- |
| value attribute | numeric text | Declared reset default; mutation updates both current values. |
| value property | number | Current committed value; writing normalizes both committed and draft. |
| draft | read-only number | Current preview. Reading it does not commit. |
| commit() | Boolean result | Commit a distinct draft if enabled; false if no change is possible. |
| disabled | Boolean | Presence reflects host disabled attribute. |
| name | form field name | Native associated form uses this attribute. |
| preview | CustomEvent with value number | Actual native range movement, no submitted-state change. |
| input/change | CustomEvent with value number | Confirmation only, one event of each type on actual committed change. |

Supported parts are frame, scene, value, range and confirm. Styling a part changes appearance but must not hide its focus indicator or native interaction surface. The artwork should remain secondary to the text and range state.

### State transition walkthrough

| Action | Draft | Committed | Submitted energy | Event |
| --- | --- | --- | --- | --- |
| Initially value=25 | 25 | 25 | 25 | none |
| Move range to 80 | 80 | 25 | 25 | preview |
| Restore | 25 | 25 | 25 | no committed event |
| Move range to 65 | 65 | 25 | 25 | preview |
| Confirm | 65 | 65 | 65 | input and change |
| Confirm again | 65 | 65 | 65 | unavailable/no change |
| Form reset | 25 | 25 | 25 | native reset; no synthetic commit |

The draft energy gauge is a visual representation of a potential choice. The committed gauge represents the actual submitted value. Don't attach a server action to the preview event if the application expects the user to confirm first. A delayed preview computation should be canceled or superseded by later previews rather than mistaken for a commit.

## Practical application pattern

```js
const form = document.querySelector('form');
const control = form.querySelector('pv-bloom-charge');
control.addEventListener('preview', ({detail}) => {
  console.debug('Previewing local intensity', detail.value);
});
control.addEventListener('change', ({detail}) => {
  // The application can now update its committed setting.
  console.log('Confirmed', detail.value, new FormData(form).get('intensity'));
});
```

For example, a visual editor can use draft for temporary effects and persist only a host change. Ensure both independent instances have distinct names if they are intended as independent fields. Programmatic assignment updates current state silently, so update any application-owned model separately instead of expecting a callback.

## Boundaries and acceptance checklist

- Assign 103: the state becomes 100. Assign -10: the state becomes zero. Assign 63: the nearest five-step value is 65.
- A disabled control cannot commit through its native buttons or commit method; FormData omits its field. Programmatic value mutation is still a silent host operation and should not be treated as authorization.
- Confirm is unavailable when current draft equals committed value. Restore is similarly unavailable; no synthetic event is necessary.
- Native reset after a series of commits must restore the value attribute and both visual gauges.
- At reduced motion the petal states still correspond to actual draft thresholds; animation itself is not part of the value.
- The hosted test checks these central interaction paths on the gallery. Any new boundary or integration scenario above that is not covered by an actual automated assertion belongs in manual QA until a test is added.
