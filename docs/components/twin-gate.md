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

## Exact API reference

| Surface | Contract |
| --- | --- |
| start/end attributes | Declared reset endpoints, default 20/80. |
| value property | Fresh object with start and end; 0–100 inclusive in steps of five; sort reversed bounds. |
| disabled | Both ranges and actions disabled; field omitted. |
| input | Real native endpoint movement, detail is {start,end}. |
| change | Native interaction commit; explicit dual-end action emits input/change. |
| parts | frame, scene. |

Unlike two independent fields, lower and upper constrain one another: lower max equals current upper; upper min equals current lower. A zero-width interval is valid. Programmatic reversed values normalize to an ordered pair.

### Example host filter

```js
const gate = document.querySelector('pv-twin-gate');
gate.addEventListener('input', ({detail}) => {
  console.log('Current interval midpoint:', (detail.start+detail.end)/2);
});
gate.addEventListener('change', ({detail}) => {
  console.log('User finished selecting:', detail.start, detail.end);
});
gate.value = {start:70,end:20}; // normalizes to {start:20,end:70}
```

The form value is a JSON object. The consumer can parse that structured value and apply its own filtering rules. The visible highlighted track is a proportional measurement of actual selected endpoints; it is not the source of truth.

## Boundary examples

| Operation | Result |
| --- | --- |
| start 15/end 60 initially | {start:15,end:60} |
| Lower End key | {start:60,end:60} |
| Upper End key | {start:60,end:100} |
| Full interval | {start:0,end:100} |
| Assign 75/25 | {start:25,end:75} |
| Native reset | {start:15,end:60} |

## Accessibility and QA

Two labeled native range controls provide distinct lower and upper keyboard paths. The readout reports both endpoints and their numeric span, so the selected interval is meaningful without color or gate art. A collapsed interval is visible as zero span; moved posts track values and reduced motion disables interpolation.

Check linked bounds at both edges, collapsed intervals, external reversed assignment, explicit Full interval and Restore bounds, reset, disabled, and focus. The hosted test exercises collapsing the lower to upper, extending upper to max, actual gate transform, form JSON, full interval, sorting a reversed assignment, reset and disabled. The isolated example verifies a separate 15–60 default. Consumers requiring range validation against external data still own that application logic.
