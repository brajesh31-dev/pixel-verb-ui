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
