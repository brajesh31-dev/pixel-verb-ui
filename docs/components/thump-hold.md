# Thump Hold

[Standalone example](../../examples/thump-hold.html) · [One-file runtime](../../controls/thump-hold.js) · [TypeScript declaration](../../controls/thump-hold.d.ts)

Thump Hold is an intentional local confirmation control. The expressive manga-inspired “THUMP!” lettering is the native button itself. As the user holds it, the individual letter arrangement compresses, a real progressbar advances, then an original comic-burst visual indicates confirmation. The component does not play audio or operate a device. A consumer owns whatever local confirmation represents.

## Contract

```html
<script type="module" src="./controls/thump-hold.js"></script>
<form>
  <pv-thump-hold name="approved" value="accepted"></pv-thump-hold>
</form>
```

A continuous primary pointer press or held Space/Enter triggers confirmation after 700 milliseconds measured via the browser's monotonic performance timer. Early release, blur, canceled pointer capture, disability or disconnection cancels incomplete progress. There is no stale confirmation timer left after disconnection.

The confirmed attribute establishes initial state; confirmed property is the current Boolean. Value property supplies the string submitted after confirmation, default confirmed. Unconfirmed is absent from FormData. User completion emits a bubbling input/change pair with detail containing confirmed and submitted value (or null), while programmatic writes and outer form reset are silent. The internal Reset action clears committed confirmation and emits if it changed.

## Alternative access

Holding can be difficult or impossible for some users. A separate “Confirm without holding” button arms a two-click alternative; the second deliberate press commits the same Boolean. No reliance on timing or precise pointer control is required. The progressbar exposes current hold progress, status text announces cancellation and completion, and keyboard activation is supported. Reduced motion suppresses transforms and comic burst animation without changing timing or confirmation state.

## Test coverage

The browser suite attempts a short keyboard hold and verifies cancellation plus zero progress, holds for the complete threshold and verifies checked form submission, resets, attempts a short pointer hold, and completes the alternative two-click confirmation. Disabled excludes the value. The isolated consumer example uses a custom submitted value and verifies the initial omitted field. Host applications should never use this visual control as an authorization boundary; implement application-level permissions and action validation separately.
