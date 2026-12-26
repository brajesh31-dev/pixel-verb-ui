# Prism Relay

[Standalone example](../../examples/prism-relay.html) · [One-file runtime](../../controls/prism-relay.js) · [TypeScript declaration](../../controls/prism-relay.d.ts)

Prism Relay is a Boolean switch with actual checkbox-like form participation. The control's two crystal halves slide together only when enabled; rays appear simultaneously. The mechanism's switch exposes the same Boolean as its visible labels and its native accessible aria-checked state.

## Integration

```html
<script type="module" src="./controls/prism-relay.js"></script>
<form>
  <pv-prism-relay name="filter" value="linked" checked></pv-prism-relay>
</form>
```

The checked attribute declares the initial state. The checked property is the current Boolean; programmatic assignment updates the scene and native switch state silently. The value property is the submission string, default on. If checked, FormData includes the value; if unchecked, the field is omitted. This mirrors ordinary checkbox submission semantics. Reset restores default checked state, and a disabled host or disabled ancestor adds no form entry.

```js
const relay = document.querySelector('pv-prism-relay');
relay.addEventListener('change', event => {
  console.log(event.detail.checked);
});
```

The event detail reports a Boolean checked value. Change occurs only on user activation. The event is bubbling and composed, so consumer listeners can remain outside the shadow root. There are no remote operations, audio, account permissions or hidden effects.

## Interaction

The native button uses role switch and aria-checked. Tab to the button, activate via Space or Enter, or click/tap the switch. The descriptive state label and status indicate whether the mechanism is open or linked. Motion is optional: reduced-motion disables crystal transition and still shows correct geometry and status. The illustrated chamber is non-interactive because the actual accessible button is the sole switch.

## Verification

Tests check field omission while open, toggle with Space, verify actual checked property, aria/scene state and submitted value, reset and disable. The isolated consumer example starts checked with a custom submission value so test coverage includes explicit declared default rather than only the empty unchecked case. If a consumer needs a remote action, that belongs in the consuming application after an intentional state change; this component only represents local interface state.

## Exact API reference

| Surface | Contract |
| --- | --- |
| checked attribute | Boolean-by-presence declared default. |
| checked property | Current Boolean; setter is silent. |
| value attribute/property | Submitted string when checked; empty/missing resolves to on. |
| name attribute | Associated native form field. |
| disabled | Boolean property and presence attribute; interaction unavailable and field omitted. |
| input/change | User toggle emits both with detail.checked Boolean. |
| parts | frame, scene, switch. |

Do not confuse the checked property with value. Setting value to a nonempty string does not switch the relay on. Likewise a checked attribute written as checked="false" is still present and therefore true as a default; remove the attribute to declare false.

### State table

| Default / action | checked | FormData value |
| --- | --- | --- |
| No checked attribute | false | missing |
| User activates once | true | current configured string |
| User activates twice | false | missing |
| Set checked=true in JS | true | configured string, no event |
| Disable while true | true (retained state) | missing |
| Reset and no default checked | false | missing |

## Consumer pattern

```js
const relay = document.querySelector('pv-prism-relay');
relay.addEventListener('change', ({detail}) => {
  // checked is the actual Boolean, not a string field.
  console.log('Filter enabled:', detail.checked);
});
const form = relay.closest('form');
console.log(new FormData(form).has(relay.getAttribute('name')));
```

This model matches checkbox-style submission. When mapping an optional field to a Boolean, use the presence of the field rather than comparing it to the literal string false.

## Accessibility and verification

The visual switch includes both a textual status and moving physical parts. The native button has role switch and its aria-checked mirrors the current Boolean. Press Space or Enter once and verify exactly one state change. Do not hide the native button under an unrelated decorative overlay. In reduced motion, the crystal halves can change immediately rather than sliding.

For application-level QA, test an initially checked custom string, an initially unchecked relay, a disabled ancestor fieldset and a host disable/re-enable sequence. The current hosted example specifically covers a checked default with a non-default submitted value; the gallery test covers open, user toggle, form submission, reset and disabled. Server-side permission checks remain entirely outside this component's responsibility.
