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

Native controls handle focus and keyboard activation; the number input has an explicit label. Text presents selected and total page, not only the comet position. The bookmark's motion is stepped and decorative; the actual page state is independent of motion preferences. A current page change should trigger consumer data navigation rather than interpreting internal SVG geometry.

## Verification

Browser tests move next, jump to last, verify disabled forward control and actual final marker position, check FormData, perform an Enter jump, reduce page total to force clamping, reset and disable. The independently loaded example has eight pages and initial page two to establish configurable initialization.
