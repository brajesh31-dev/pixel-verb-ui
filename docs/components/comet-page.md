# Comet Page

[Standalone example](../../examples/comet-page.html) · [One-file runtime](../../controls/comet-page.js) · [TypeScript declaration](../../controls/comet-page.d.ts)

Comet Page is a real bounded pagination control with a moving pixel-art bookmark. It does not fetch or render pages on its own. The host application maps the selected page number to its own data. The sky map and proportional comet position are a representation of real selected page state.

## Contract

```html
<script type="module" src="./controls/comet-page.js"></script>
<form>
  <pv-comet-page name="page" page="2" pages="8"></pv-comet-page>
</form>
```

The pages property/attribute establishes total pages, clamped to a 1–24 integer. Page attribute declares the default selected page. The value property is the current page, clamped within the available count. Reducing pages silently clamps current page if necessary. The component always has a valid current page even for a single-page result.

```js
const pageControl = document.querySelector('pv-comet-page');
pageControl.addEventListener('change', e => console.log(e.detail.value,e.detail.pages));
pageControl.pages = 10;
pageControl.value = 4;
```

Native First/Previous/Next/Last buttons commit immediately, with impossible directions disabled. The number input is a draft jump until Go or Enter is activated. Empty or invalid input is not a distinct page; numeric values normalize within bounds. Actual user page changes emit one input/change pair containing current page and total count. Programmatic writes are silent. FormData submits selected page as a string, outer reset restores declared default within the current count, and disabled excludes submission.

## Interaction

Native controls handle focus and keyboard activation; the number input has an explicit label. Text presents selected and total page, not only the comet position. The bookmark's motion is stepped and decorative; the actual page state is independent of reduced-motion preferences. A current page change should trigger consumer data navigation rather than interpreting internal SVG geometry.

## Verification

Browser tests move next, jump to last, verify disabled forward control and actual final marker position, check FormData, perform an Enter jump, reduce page total to force clamping, reset and disable. The independently loaded example has eight pages and initial page two to establish configurable initialization.

## Exact API reference

| Surface | Contract |
| --- | --- |
| pages attribute/property | Total pages clamps to integer 1–24 (missing default 12). |
| page attribute | Declared reset page, normalized to current total. |
| value property | Current numeric page in 1–pages, silently assignable. |
| disabled | Navigation/jump unavailable, submitted field omitted. |
| input/change | Actual user page commits carry detail.value and detail.pages. |
| parts | frame, scene. |

The component has no knowledge of records per page, HTTP routes, loading state or total results. It controls only the page index and allowed count. The application is responsible for its own data and loading behavior.

### Example host paging

```js
const pager = document.querySelector('pv-comet-page');
pager.pages = 8;
pager.value = 2;
pager.addEventListener('change', ({detail}) => {
  console.log('User requested page', detail.value, 'of', detail.pages);
});
```

When the host's result count changes, set pages to the number of available pages before setting a new current page. If pages decreases below current page, current state is silently clamped. Because this is a programmatic change, an application should explicitly update its own record view rather than waiting for a user event.

## Boundary examples

| Action | State effect |
| --- | --- |
| pages=8, page=2 initial | 2 of 8 |
| Next | 3 |
| Last | 8; next/last unavailable |
| Enter jump 5 | 5 |
| Enter jump 999 | 8 |
| Empty or nonnumeric jump | unchanged |
| Change total to 2 | current clamps to 2 |
| Restore total to 8; native reset | declared page 2 |

Native buttons communicate their real unavailable boundaries. Jump entry is not a continuous page change; Go or Enter commits it. The bookmark's position and tick count derive from actual normalized state. For a one-page context, first/previous/next/last are unavailable as appropriate.

## Acceptance guidance

Check first and last boundaries, direct jump, total changes, one-page behavior, native reset and disabled. Ensure the text readout communicates current and total even if animation is suppressed or artwork is hidden. The current hosted gallery tests next, last, actual final comet transform, plain form value, Enter jump, reducing total, reset and disabled; the standalone example uses eight pages independently of the gallery's twelve. Large application result sets above the supported count require a host-level pagination model or a different control, not a false display of unsupported pages.
