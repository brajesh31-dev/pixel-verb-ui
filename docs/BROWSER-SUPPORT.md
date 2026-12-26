# Browser support and verification scope

Pixel Verb is intentionally standards-based and dependency-free at runtime. A consuming browser must provide the APIs the standalone components actually use. This page distinguishes feature requirements from the tested combinations; it does not claim universal compatibility.

## Required browser features

| Feature | Purpose |
| --- | --- |
| JavaScript ES modules | Load and register a standalone source file |
| Custom elements | Upgrade pv-* tags and define public element APIs |
| Shadow DOM | Isolate scoped component markup, original CSS and native controls |
| ElementInternals and form-associated custom elements | Native form value, disabled/reset and restoration callbacks |
| Inline SVG and CSS transforms | Original pixel-art state feedback |
| Native input/range/radio/checkbox/button behavior | Accessible real interaction |
| Pointer Events and pointer capture | Actual Orbit Dial drag and Thump Hold hold/cancellation |
| performance.now and requestAnimationFrame | Real local hold timing and countdown |
| prefers-reduced-motion | Optional motion reduction styling |

No runtime polyfill bundle is included. If a target environment lacks required form-associated custom element functionality, an application may choose a different control or design a tested adapter. Do not claim fallback support merely because a tag renders before upgrade.

A simple browser capability check can help diagnose integration:

```js
const supportsBasics =
  'customElements' in window &&
  'attachShadow' in Element.prototype &&
  'attachInternals' in HTMLElement.prototype &&
  'ElementInternals' in window &&
  'setFormValue' in ElementInternals.prototype;
console.log(supportsBasics);
```

This is a capability hint, not a substitute for actually testing form-association behavior in the browser. It does not verify event ordering, keyboard interaction, pointer capture, reduced motion or assistive technology.

## Actual verification matrix

The Pages workflow currently installs a pinned Playwright/browser runtime for development verification. The integrated gallery is tested using Chromium at these CSS viewport widths:

- 1280 × 840: typical desktop layout.
- 390 × 740: narrow mobile-like viewport.
- 320 × 700 with reduced-motion preference: narrowest covered viewport.

The separate example suite checks each standalone module at 390 pixels, verifying that exactly one runtime JS file is requested, the custom element upgrades, the declared FormData default matches the explicit fixture, disabled omits submission, reset restores default, and the document does not create horizontal overflow.

The strict TypeScript compiler checks actual declaration imports, custom tag map entries and expected compile-time errors. It is development tooling, not a runtime dependency.

No automated cross-engine Firefox/WebKit suite is currently claimed by the existing workflow. No specific Safari, iOS, Android, screen-reader combination or older embedded WebView is certified by the Chromium result. A consumer should run its target platform tests, especially for form-associated elements, radio keyboard order and pointer capture.

## Environment considerations

Serve modules via HTTP or HTTPS with an appropriate JavaScript MIME type. A file URL may trigger origin restrictions. If a Content Security Policy restricts module execution or inline shadow styles, test the consumer's policy in context; the project does not ask applications to weaken their policy blindly. Runtime components make no external asset or API calls.

Server-side rendering systems may not provide HTMLElement, customElements or the DOM. Import the runtime on the client rather than evaluating it in a server-only process. The tag may exist before upgrade; wait for customElements.whenDefined when reading public state.

Modern browsers can throttle background animation frames. Thump Hold and Ember Timer measure real monotonic elapsed time but are local UI interactions, not durable system timers or alarms. Check the host-specific requirements rather than relying on a browser page for safety-critical timing.

## Practical verification for a consuming app

Reproduce an issue in the isolated example. Compare your target browser, app shell, origin policy, zoom/text size and actual interaction to the supported APIs. Test native FormData, keyboard, touch, focus, disabled and reset. Then adapt your host and rerun those checks. [Troubleshooting](TROUBLESHOOTING.md) contains likely causes for blank elements and state mismatches; [Accessibility](ACCESSIBILITY.md) contains manual acceptance recommendations.
