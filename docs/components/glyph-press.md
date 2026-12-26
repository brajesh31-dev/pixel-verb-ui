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

## Exact API reference

| Surface | Contract |
| --- | --- |
| pattern attribute | Comma-separated declared default sequence. |
| value property | Fresh array, keeps valid repeated symbols in order, at most six. |
| disabled | Blocks symbol and editing actions; omits submission. |
| input/change | Actual sequence changes emit both with detail.value. |
| parts | frame, scene. |

Only sun, leaf, wave and star are accepted. A sequence is different from the Boolean state of a switch or the order of a set of unique values. In this control an array such as ["leaf","leaf","star"] is deliberate. The same symbol can appear in several independently occupied slots.

### Sequence examples

| Operation | Pattern |
| --- | --- |
| pattern="leaf,leaf,star" | ["leaf","leaf","star"] |
| Press Wave | ["leaf","leaf","star","wave"] |
| Backspace | ["leaf","leaf","star"] |
| Clear pattern | [] |
| Assign ["sun","bad","sun","leaf"] | ["sun","sun","leaf"] |
| Assign eight valid entries | First six retained |
| Form reset | ["leaf","leaf","star"] |

## Example application integration

```js
const press = document.querySelector('pv-glyph-press');
press.addEventListener('change', ({detail}) => {
  const sequence = detail.value;
  console.log('Symbols in order:', sequence.join(' / '));
});
press.value = ['star','wave','star'];
```

The form stores a JSON sequence; parse it as an array and preserve order. Do not send passwords, tokens, one-time codes, identity documents or confidential labels through this control. It is designed for a fictional motif, pattern or local preference, not credential entry.

## Native interaction and QA

Actual buttons represent the four symbols. Numeric shortcuts act only when focus is within this control; they are not global page hotkeys. Backspace in the control's focus context removes the most recent symbol; an explicit Backspace button also works. At maximum capacity, unavailable symbol buttons prevent further input, but clear and backspace remain usable. The readout lists the actual ordered names, while optional motion only stamps the corresponding art slot. Reduced motion removes stamping animation without altering current pattern.

Manual acceptance should cover repeated symbols, empty and full states, invalid assignment, keyboard focus and disabled reset. The hosted gallery test already checks real button and number-key input, repeated order, art slot count, sequence JSON, backspace, capacity, clear, native reset and disabled. The separate example starts with repeated symbols to prove isolated default handling.
