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

## Exact API reference

| Surface | Contract |
| --- | --- |
| seconds attribute/property | Declared default duration 5–300 integer seconds; default 30. |
| value getter | Fresh {duration,remaining,running} snapshot. Remaining rounded up to whole seconds. |
| value setter | Normalize duration and remaining, restore paused snapshot, not running. |
| disabled | Pauses running timer, excludes form data. |
| input | Actual whole-second clock update, detail is timer snapshot. |
| change | Actual user start/pause/reset/set change or completion, detail is snapshot. |
| complete | Actual transition to zero once, detail is completed snapshot. |
| parts | frame, scene. |

The timer uses browser monotonic performance time rather than counting animation frames. Its state is local to the element, not a persistent scheduled alarm. Disconnect pauses it and cancels pending animation callbacks. The remaining display is rounded up to a whole second; FormData contains the latest synchronized snapshot. If exact timing at an arbitrary instant matters, the host should read the value getter directly. This is not intended for safety-critical or billing timers.

### State example

| Action | Snapshot meaning |
| --- | --- |
| seconds=10 initial | duration 10, remaining 10, running false |
| Set 5 while paused | duration 5, remaining 5, running false |
| Start | duration 5, real elapsed time begins, running true |
| Pause | remaining freezes, running false |
| Resume | countdown begins from paused remainder |
| Complete | remaining 0, running false, complete event |
| Reset countdown | duration 5, remaining 5, running false |
| Outer form reset | declared 10-second default |

## Example consumer logic

```js
const timer = document.querySelector('pv-ember-timer');
timer.addEventListener('complete', ({detail}) => {
  console.log('Local countdown completed', detail.remaining);
});
timer.addEventListener('change', ({detail}) => {
  console.log('Timer state:', detail.running ? 'running' : 'paused');
});
timer.value = {duration:20,remaining:12,running:false};
```

A consuming app can restore a paused snapshot and ask the user to Start or Resume. A true running value in an assigned snapshot does not launch background timing automatically. The disabled state is client interaction state; it cannot guarantee a time-based external action.

## Real elapsed-time testing and accessibility

Use a short valid five-second duration, wait for actual elapsed time, pause and observe remaining stability, then resume until complete. Verify the one-time event and form JSON at zero. Do not substitute a changed string readout or mocked image for monotonic-clock behavior. The native controls expose labeled duration input and action buttons. The timer uses role timer without announcing every tick; important state uses status text. Reduced motion removes embers' flicker, not elapsed-time logic.

The hosted gallery test waits for the real five-second duration and validates pause/resume, stable pause, completion count, completed scene, form state and reset/disabled. Independent example verification checks the declared ten-second initial snapshot. Background tab throttling or system suspensions can affect when the UI gets a frame; do not rely on a browser-local control as an alarm or system scheduler.
