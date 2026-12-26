# Troubleshooting

Before changing a consumer application, reproduce the issue in the independently served example listed in the [README](../README.md#individual-developer-guides-and-isolated-examples). Compare the control's public value, visible status and native form data. Original artwork is a visual aid, not the programmatic source of truth.

## Blank custom-element tag

**Observed:** An unstyled empty pv-* tag appears, or the component's public property is undefined.

1. Confirm that the correct standalone module file exists and is served over HTTP(S).
2. Open browser devtools and inspect failed module requests or syntax errors. A script referenced by the wrong path or served with an incorrect MIME type may not execute.
3. Confirm the exact custom tag in the [registry](../target.json).
4. Wait for registration before reading state.

```js
await customElements.whenDefined('pv-prism-relay');
console.log(customElements.get('pv-prism-relay'));
console.log(document.querySelector('pv-prism-relay')?.checked);
```

A server-only JavaScript environment does not have ordinary browser custom-element globals. Load runtime modules on the browser/client. Consult [Browser support](BROWSER-SUPPORT.md) when the browser lacks required APIs. Do not solve a module-loading issue by indiscriminately disabling browser security policies.

## FormData missing or unexpected field

Check these conditions in order:

- Does the host have a name attribute? A custom-element tag is not an implied form field name.
- Has the element upgraded and is it associated with the intended form?
- Is the host or ancestor fieldset disabled?
- Is a Prism Relay unchecked or Thump Hold unconfirmed? These deliberately omit their field.
- Is the value an array/object? Those serialize as JSON text, not a JavaScript object returned directly by FormData.
- Is Bloom Charge showing draft rather than committed energy? Preview does not alter submitted state until Confirm.

```js
const form = document.querySelector('form');
for (const [name,value] of new FormData(form)) console.log(name,value);
```

Avoid logging sensitive production form values; use a local reproduction with fictional data. Multiple components using the same name intentionally produce repeated values; use getAll rather than assuming exactly one. An absent Boolean field should not be confused with the valid JSON array text [].

## Reset restores a different value than expected

Native outer form reset restores the declared default attributes. Assigning the current public value does not necessarily change those defaults. A current property setter is intentionally silent; a reset is not an artificial user event. For Boolean default attributes such as checked/confirmed, presence means true even if the attribute text is "false".

Some explicit control actions are different from outer reset: Trail Compass Center selects the middle coordinate; Ember Timer Reset countdown returns its currently chosen duration, while outer form reset restores declared seconds. Refer to the specific guide for default and current state.

## Native state changes but application does not update

Listen on the actual custom element or its ancestor using addEventListener for the documented event. Don't expect programmatic writes to dispatch synthetic input/change. Read the right detail shape: Trail Compass and Twin Gate expose coordinate or interval fields directly, while many other controls expose detail.value. Prism Relay uses detail.checked. Thump Hold uses confirmed and value. Ember Timer uses its actual snapshot.

```js
const control = document.querySelector('pv-trail-compass');
control.addEventListener('change', ({detail}) => {
  console.log('Selected:', detail.x, detail.y);
});
```

If a host framework treats custom events or non-primitive properties differently, check its documented web-component integration. Avoid stringifying structured current values into undocumented attributes.

## Motion appears different or absent

Inspect the actual selected state and text before calling a missing animation a functional defect. The browser's prefers-reduced-motion preference intentionally suppresses animations and transitions. Thump Hold still requires its real measured threshold or two-click alternative. Ember Timer continues its monotonic timing independently of ember flicker. A selected state should not depend on an animation-end event.

If state and artwork disagree, record the exact input sequence, current property, screen-visible state and native form value. A screenshot without the actual interaction does not prove whether the control performed its job.

## Keyboard or pointer issue

Use the module's documented native or equivalent keyboard path. Confirm focus is inside the intended control before testing local shortcuts. Trail Compass uses arrow keys across its tile grid; Orbit Dial also offers an actual native range; Thump Hold has a non-hold alternate activation. Host-level shortcut interception, focus management or styling can affect these interactions.

For interrupted gestures, note pointer type, focus changes, disable state and component connection/removal. The standalone example isolates the runtime without host-specific overlays. See [Accessibility](ACCESSIBILITY.md) for a manual review.

## Timer appears to pause or finish later than expected

Ember Timer is browser-local. It measures actual monotonic elapsed time but depends on the browser to deliver animation frames and user events. Hidden-tab throttling, OS sleep or page disconnection can affect observation of completion. Disconnect pauses and cancels animation callbacks. A local component is not a durable alarm or safety-critical timer. When exact end-to-end scheduling is required, use an application-owned scheduling mechanism.

## Narrow layout or large text

Check the isolated example at mobile widths, verify native labels and focus, inspect whether host CSS is forcing a fixed min-width wider than available space, and remove unrelated styling temporarily. The gallery checks width at 1280, 390 and 320 CSS pixels, but a specific consumer's container and zoom may differ. Do not conceal horizontal overflow by cutting off actual controls or replacing accessible text.

## Source and live version mismatch

A repository commit can exist before the corresponding Pages deployment completes. Check the exact Actions head and conclusion in [Pages workflow history](https://github.com/brajesh31-dev/pixel-verb-ui/actions/workflows/pages.yml). If a newer source is not live, report source and deployed states separately. Refresh using ordinary browser tools rather than assuming every commit has deployed.

If the problem persists, use [Support](../SUPPORT.md) or the relevant issue form with a minimal reproduction and concrete evidence. Potential vulnerabilities should follow [Security](../SECURITY.md), not ordinary public support.
