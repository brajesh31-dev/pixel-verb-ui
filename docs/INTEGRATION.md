# Application integration cookbook

This guide uses direct, dependency-free source imports so it remains useful before any package registry publication. Runtime files are listed in the [registry](../target.json). The optional matching .d.ts files provide types; the isolated examples demonstrate each actual control with an ordinary form.

## 1. Load exactly one control

Serve the desired runtime file with your application's static assets.

```html
<script type="module" src="./controls/prism-relay.js"></script>
<form id="settings">
  <pv-prism-relay name="mode" value="enabled" checked></pv-prism-relay>
  <button type="reset">Restore defaults</button>
</form>
```

The module performs registration. Do not register the class a second time. If you need to interact programmatically at startup, wait for the actual tag:

```js
await customElements.whenDefined('pv-prism-relay');
const relay = document.querySelector('pv-prism-relay');
console.log(relay.checked); // true
console.log(new FormData(document.querySelector('#settings')).get('mode')); // enabled
```

Serve through HTTP(S); do not count on file URL module access. No framework runtime is needed. A consuming app may manage its own rendering around the custom element.

## 2. Control current state without changing declared reset defaults

For a control with a current value property, use the property to apply application state.

```html
<script type="module" src="./controls/warp-pocket.js"></script>
<form id="resources">
  <pv-warp-pocket name="resource" value="leaf"></pv-warp-pocket>
  <button type="reset">Reset</button>
</form>
```

```js
await customElements.whenDefined('pv-warp-pocket');
const pocket = document.querySelector('pv-warp-pocket');
pocket.value = 'orb';
console.log(pocket.value); // orb, but the declared default is still leaf
document.querySelector('#resources').reset();
console.log(pocket.value); // leaf
```

Changing the attribute itself intentionally establishes a new declared value/default for that specific control. Do not expect a silent property assignment or outer form reset to dispatch the same user events as a native interaction.

## 3. Distinguish commit and preview

Bloom Charge is useful when a user should inspect a candidate before choosing it. Listen for preview without persisting the value, and for change only after actual confirmation.

```html
<script type="module" src="./controls/bloom-charge.js"></script>
<form id="editor">
  <pv-bloom-charge name="energy" value="25"></pv-bloom-charge>
</form>
```

```js
const bloom = document.querySelector('pv-bloom-charge');
bloom.addEventListener('preview', event => {
  console.debug('Temporary draft:', event.detail.value);
});
bloom.addEventListener('change', event => {
  console.log('Committed:', event.detail.value);
});
```

Twin Gate and Orbit Dial instead emit real continuous input and a final change. Their current value is already synchronized during interaction. Thump Hold emits a committed local confirmation only at the real hold threshold or the deliberate alternate activation path. [Exact event map](CONTROLS.md) documents these differences.

## 4. Parse structured native form values safely

```html
<script type="module" src="./controls/trail-compass.js"></script>
<script type="module" src="./controls/twin-gate.js"></script>
<form id="filter">
  <pv-trail-compass name="position" x="1" y="3"></pv-trail-compass>
  <pv-twin-gate name="window" start="15" end="60"></pv-twin-gate>
</form>
```

```js
function jsonField(data, name) {
  const raw = data.get(name);
  if (typeof raw !== 'string') return undefined;
  return JSON.parse(raw);
}
const data = new FormData(document.querySelector('#filter'));
console.log(jsonField(data,'position')); // {x:1,y:3}
console.log(jsonField(data,'window')); // {start:15,end:60}
```

The source controls serialize their current state into known shapes. Applications receiving serialized values from an untrusted channel should still validate and catch parse errors. Client-side state can be modified by the host or user and is not proof of authorization.

## 5. Understand empty, absent and disabled

An unchecked Prism Relay or an unconfirmed Thump Hold omits its field. By contrast a cleared Lantern Chorus or Glyph Press has a valid empty array that serializes to the text []. Native form disabled excludes all disabled control values from successful form data.

```js
const data = new FormData(form);
if (!data.has('confirmation')) {
  console.log('No committed confirmation field');
}
if (data.has('lights')) {
  const lights = JSON.parse(String(data.get('lights')));
  console.log('Explicit combination:', lights);
}
```

An absent field may mean a Boolean is false, a control is disabled, a name is missing, or the element has not upgraded. Interpret absence in the context of the actual host form and supported control contract. Do not use one missing field as an authentication decision.

## 6. Independent instances

```html
<script type="module" src="./controls/warp-pocket.js"></script>
<form id="inventory">
  <pv-warp-pocket name="primary" value="leaf"></pv-warp-pocket>
  <pv-warp-pocket name="secondary" value="orb"></pv-warp-pocket>
</form>
```

Both controls have independent private state. Use distinct form names for distinct settings. If repeated names are intentional, read FormData.getAll. The internal shadow radio group does not add an unrelated extra field to the outer form.

## 7. TypeScript consumers

Keep the adjacent .d.ts file relative to the JavaScript module. It is only used by development tooling.

```ts
import type {GateInterval} from './controls/twin-gate.js';
import './controls/twin-gate.js';
const control = document.createElement('pv-twin-gate');
const range: GateInterval = {start:20,end:70};
control.value = range;
```

Event detail types differ by control; do not cast every event to a universal value shape. For example the trail detail contains x and y directly, whereas a Warp Pocket change uses detail.value. Consult the matching declaration and guide. The consumer TypeScript fixture verifies imports and expected errors, not runtime authorization.

## 8. Framework and SSR boundaries

The modules are browser-side code that extends HTMLElement and uses customElements, ElementInternals and the DOM. In a server-rendered environment, import them on the browser/client rather than evaluating them in a server process without browser globals. Server rendering of a plain tag can occur before client upgrade; allow the browser module to register and upgrade before accessing current properties. This repository does not provide or claim verified React, Vue, Angular, Svelte or SSR adapters.

Use the host framework's supported custom-element property/listener mechanism instead of writing private shadow DOM. If a framework handles non-primitive values differently, set the public JavaScript property after the element upgrades, rather than stringifying an object into an undocumented attribute. Native CustomEvents can be observed with addEventListener on the actual element.

## 9. Layout and styles

Host sizing is ordinary CSS. The internal visual surface is scoped to its Shadow DOM. Exposed parts are documented in the individual guide; there is no global shared theme stylesheet.

```css
pv-orbit-dial { display: block; width: 100%; max-width: 420px; }
pv-orbit-dial::part(frame) { box-sizing: border-box; }
```

Do not hide focus, collapse the native action area or force a layout that makes a label unusable. Keep the readable status and native interaction surface present even when changing decorative styles. [Accessibility](ACCESSIBILITY.md) outlines the manual review checklist.

## 10. Lifecycle and time

Thump Hold cancels incomplete activation if disconnected or disabled. Orbit Dial cancels active drag when hidden by disconnection or when disabled. Ember Timer pauses on disable or disconnect and cancels browser animation callbacks; its setter restores a paused snapshot rather than automatically starting a timer.

For a local countdown, listen to complete for actual completion. Do not use an arbitrary CSS animation end event as a timer signal. Browser suspension and background throttling can affect UI updates, and a local control is not a durable alarm. A host that needs reliable external scheduling should implement that separately.

## Integration failure checklist

Before filing an issue, reproduce in the isolated example, verify the actual tag has upgraded, inspect public current/default state, test ordinary form serialization and remove unrelated framework or style changes. See [Troubleshooting](TROUBLESHOOTING.md). For implementation assumptions use [Architecture](ARCHITECTURE.md), and for supported browser API requirements use [Browser support](BROWSER-SUPPORT.md).
