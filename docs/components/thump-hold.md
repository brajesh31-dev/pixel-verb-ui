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

## Exact API reference

| Surface | Contract |
| --- | --- |
| confirmed attribute | Presence declares initial confirmed state, not a string Boolean. |
| confirmed property | Current local confirmation; programmatic assignment remains silent. |
| value attribute/property | Submitted string after confirmation; default confirmed. |
| name attribute | Native form field. |
| disabled | Blocks interaction and cancels an active hold; field omitted. |
| input/change | User confirmation or clearing a committed state carries detail.confirmed and detail.value (string or null). |
| parts | frame, scene, hold. |

### Interaction state diagram in words

1. Ready: no committed confirmation and no active hold.
2. Holding: elapsed time measured with a monotonic clock, letter compression and progressbar reflect actual elapsed fraction.
3. Canceled: early release, blur, pointer cancellation, disabling or removal stops incomplete progress. No confirmation event is emitted.
4. Confirmed: at the real threshold or after the second deliberate alternative activation. FormData contains the configured string.
5. Reset: the internal Reset action clears current state and emits a change only if a committed confirmation was cleared; outer form reset restores declared default silently.

The two-step alternative makes hold duration unnecessary for users who cannot sustain a pointer or key. The first alternative activation arms, and the second commits. This is a deliberate confirmation interaction, not proof of identity or permission.

### Integration example

```js
const hold = document.querySelector('pv-thump-hold');
hold.addEventListener('change', ({detail}) => {
  if (detail.confirmed) {
    console.log('Local choice confirmed:', detail.value);
  } else {
    console.log('Local confirmation cleared');
  }
});
```

A consumer can use that event to update local state or enable a subsequent review step. For a costly or irreversible action, the consuming application must separately validate user intent, authorization and current context. The browser UI alone is not a security boundary.

## Timing, accessibility and manual QA

The 700 ms threshold relies on actual monotonic browser time. It is not a frame-counted animation. Releasing too early is canceling, not merely hiding a graphic; focus loss and pointer capture cancellation are handled as interaction interruptions. Reduced motion removes compression and burst animation, while actual timing and the status text remain available.

Test both a short and a full pointer hold, short and full keyboard holds, interrupted focus, disabling during progress and the ordinary two-click alternative. Confirmed state should be read from the host; do not inspect whether a decorative burst is currently playing. The hosted gallery suite demonstrates actual early keyboard/pointer cancellation, a complete timed keyboard hold, alternative activation, form reset and disabled semantics. Additional interruption and assistive-technology checks are recommended manually rather than assumed as certification.
