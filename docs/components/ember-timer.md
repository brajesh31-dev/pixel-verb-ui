# Ember Timer

[Standalone example](../../examples/ember-timer.html) · [One-file runtime](../../controls/ember-timer.js) · [TypeScript declaration](../../controls/ember-timer.d.ts)

Ember Timer is a local countdown. The original pixel-art hearth contains twelve ember units representing proportions of actual remaining time. As time passes, the fires extinguish from the committed remaining value. Countdown ends with a distinct completion indicator. No audio, external service or hardware is involved.

## Public contract

```html
<script type="module" src="./controls/ember-timer.js"></script>
<form>
  <pv-ember-timer name="countdown" seconds="10"></pv-ember-timer>
</form>
```

Duration is an integer from 5 through 300 seconds; absent or nonnumeric values default to 30. The seconds attribute/property establishes the declared default. The native duration input and Set button adjust current duration while stopped. Start runs from current remaining time, Pause freezes, Resume continues, and Reset countdown restores the chosen current duration. Outer form reset differs from inner reset: it restores the original declared seconds attribute.

The current value is a fresh snapshot {duration, remaining, running}. Remaining is in rounded-up whole seconds. Assigning a snapshot normalizes duration and clamps remaining; it restores paused state rather than launching a timer without an intentional Start action.

```js
const timer = document.querySelector('pv-ember-timer');
timer.addEventListener('input', e => console.log(e.detail.remaining));
timer.addEventListener('change', e => console.log(e.detail.running));
timer.addEventListener('complete', e => console.log('Finished',e.detail.remaining));
```

Timing uses the monotonic browser clock, not accumulated animation frame counts, so frame jitter does not stretch the countdown. Periodic input reflects whole-second updates; user start/pause/reset and actual completion use change. Complete fires once when zero is reached. FormData is JSON snapshot text; a disabled timer pauses and is excluded. Disconnect cancels animation callbacks and pauses remaining time.

## Interaction and verification

The native setting input, Start/Resume, Pause, Reset and Set buttons work with keyboard focus. The timer value is textual and does not announce every animation frame. Status communicates ready/paused/complete. Reduced motion removes ember flicker without changing measured time.

Browser tests verify actual monotonic decrement, paused stability, reset to configured value, disabled behavior and independent example initialization. For a full completion test, the suite starts the shortest five-second duration and waits for a real complete event, rather than modifying hidden state. Browser timers are not a safety-critical scheduling mechanism.
