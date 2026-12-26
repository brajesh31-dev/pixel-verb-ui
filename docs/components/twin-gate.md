# Twin Gate

[Standalone example](../../examples/twin-gate.html) · [One-file runtime](../../controls/twin-gate.js) · [TypeScript declaration](../../controls/twin-gate.d.ts)

Twin Gate edits a bounded interval using two separate native range inputs. It is not two independent unrelated values: the lower endpoint cannot exceed the upper endpoint. Original pixel gate posts translate to each actual boundary, and the highlighted track spans precisely the selected interval.

## State model

Both endpoints cover 0–100 in increments of five. The start and end attributes define reset defaults, with 20 and 80 used for missing or nonnumeric values. The current value property returns a fresh object containing start and end. Programmatic assignment sorts reversed valid boundaries so the interval remains ordered. A zero-width interval is supported.

```html
<script type="module" src="./controls/twin-gate.js"></script>
<form>
  <pv-twin-gate name="window" start="15" end="60"></pv-twin-gate>
</form>
```

```js
const gate = document.querySelector('pv-twin-gate');
gate.addEventListener('input', e => console.log(e.detail.start, e.detail.end));
gate.value = {start:10,end:45};
```

Lower and upper ranges update actual endpoints as they are manipulated. The lower range maximum is the current upper endpoint; the upper range minimum is the current lower endpoint. A native input emits state immediately, and the native change commits the interaction. Full interval and Restore bounds are explicit dual-end actions. Programmatic assignment stays silent. FormData serializes the JSON interval object, and disabled controls are omitted.

## Accessibility

Each endpoint is labeled separately. Keyboard arrow/Home/End behavior is provided by the native range elements and respects the other endpoint. A textual range and span remain legible without using the colored track. Reduced motion removes post transition, but post position and interval width remain accurate. Form reset returns declared sorted defaults.

## Verification

The browser suite moves the lower bound to the current upper limit and proves a valid collapsed interval with zero width, extends upper to 100 and verifies actual post transform, checks JSON submission, selects Full interval, normalizes reversed programmatic endpoints, resets and disables. The isolated example uses a 15–60 interval independent of the gallery.
