# Glyph Press

[Standalone example](../../examples/glyph-press.html) · [One-file runtime](../../controls/glyph-press.js) · [TypeScript declaration](../../controls/glyph-press.d.ts)

Glyph Press is a non-sensitive symbolic sequence editor. Every actual entry appears as an original pixel-art stamp in the next slot. The control records ordered symbols, including repeated symbols; it is not a multi-selection set, password field or authentication system.

## Contract

The four identifiers are sun, leaf, wave and star. The pattern attribute declares a comma-separated default of up to six valid symbols. Longer arrays are truncated and unknown identifiers omitted. Repeats stay in their original sequence. The public value property reads or silently assigns a copied array.

```html
<script type="module" src="./controls/glyph-press.js"></script>
<form>
  <pv-glyph-press name="motif" pattern="leaf,leaf,star"></pv-glyph-press>
</form>
```

```js
const glyph = document.querySelector('pv-glyph-press');
glyph.value = ['sun','wave','sun'];
glyph.addEventListener('change', e => console.log(e.detail.value));
```

A symbol button commits one new item until the maximum capacity of six. Backspace removes the latest symbol and Clear empties the entire pattern. Actions that cannot change state emit nothing. User changes emit input/change with a copied pattern. FormData supplies JSON array text even when empty. Disabled excludes submission; outer form reset returns the declared default.

## Keyboard

Use Tab to focus the native buttons and activate a symbol with Enter or Space. Keys 1–4 act as shortcuts only while focus is within the control; Backspace removes the last item from that same focus context. At full capacity symbol buttons are disabled, while editing actions remain available. Count and textual pattern feedback communicate every symbol, including repetition. The stamping motion is removed under reduced motion without hiding current symbols.

## Verification

Tests append by pointer and keyboard, verify ordered repeated values and the number of occupied art slots, edit via Backspace, enforce capacity after a programmatic assignment, clear, reset and disable. The independent example declares a repeated leaf pattern and proves correct initial JSON without importing the gallery.
