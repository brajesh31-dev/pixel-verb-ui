# Pixel Verb architecture

Pixel Verb UI is a collection of independent browser custom elements. The application-facing unit is one JavaScript ES module per control. There is no central runtime, shared state store, asset loader or gallery component dependency. This architectural constraint is intentional: an application that embeds one control should not fetch or instantiate the other eleven.

![Input to canonical state and state-driven art](assets/state-flow.svg)

## Module boundaries

The registry [target.json](../target.json) identifies each actual module and custom-element tag. Each file under [controls](../controls/) registers its element once using customElements.get/define, implements its own state and Shadow DOM, and contains scoped original CSS and inline SVG. The corresponding declaration is optional developer tooling. A consumer imports one JS module and uses its custom tag; the static gallery imports all modules only to demonstrate the collection.

An isolated page under [examples](../examples/) loads exactly one corresponding module. It contains a conventional outer HTML form and a local display of actual FormData. This is an integration example, not a replacement library runtime. It is independently checked by the browser suite so an accidental shared gallery global cannot hide a missing dependency.

## Initialization and state ownership

An instance creates native form internals and a ShadowRoot in its constructor. The default attributes are observed per module; connected initialization establishes current initial state once. Native form-associated element callbacks synchronize disabled, reset and restoration state as supported by the browser. Private instance state remains independent when several controls share a page.

Current property setters update individual state and repaint silently. Observed default attributes deliberately remain distinct from current state: e.g. Bloom's value attribute is the declared numeric default, while its value property is current committed value; Rune Sorter's order attribute declares a permutation while the value array is current order. For Boolean defaults, presence matters rather than textual "false". Attributes such as Prism Relay's submission value and Comet Page's page count have specific contracts; use the individual guide rather than assuming all attributes behave identically.

Most controls normalize incoming values to their actual domain. Numbers may clamp or wrap; token IDs can be normalized to known identifiers; arrays are returned as fresh copies. No control exposes writable references to its private state. Invalid input is never used to build network URLs or execute external code. Normalization improves predictable presentation but is not server-side validation.

## Render path

The artwork is not a separate source of value. A paint operation reads canonical state and updates the original SVG geometry/classes, state readout, relevant native control attributes, accessibility state and form serialization together. The native UI controls themselves remain present and directly actionable. In some controls the stage is also interactive: Trail Compass exposes true tile selection; Orbit Dial accepts drag; Thump Hold's sound-effect word is the actual native button.

Important examples:

- Bloom Charge separates draft and committed value. Petal thresholds and left gauge reflect draft; actual form value and right gauge reflect committed selection.
- Twin Gate's two native range bounds are linked. The post positions and track width follow an ordered interval, including zero width.
- Rune Sorter distinguishes the selected item being edited from the actual submitted list order.
- Ember Timer reads actual monotonic remaining time; changing embers is visual feedback, not the clock itself.

Component classes contain private implementation details, not a supported name-based DOM API. Tests can intentionally inspect open Shadow DOM to confirm that geometry reflects state, while external applications should rely on documented properties, events, attributes, and exposed parts.

## Events and forms

User commits emit CustomEvents named input and change where defined by the actual control. They bubble and are composed so host listeners outside the shadow can receive them. The event detail shape varies with the data family. Some controls add preview or complete events, or distinguish continuous input from final change. Native internal events may be consumed by the component to prevent duplicate notifications.

The current collection uses ElementInternals.setFormValue. Plain numeric/enum values serialize as strings. Array/object values serialize as JSON. Prism Relay and Thump Hold omit their value when their Boolean is false. Empty arrays remain valid JSON fields; disabled elements are excluded. Read [control-specific contracts](CONTROLS.md) for exact distinctions, and [integration recipes](INTEGRATION.md) for consumer code.

Native form reset restores declared defaults without pretending a new user action occurred. This should not be conflated with a component's own explicit editing command, such as Clear pattern or Center. Native form state restoration is supported using each module's documented value normalization; do not use it as a persistence API for sensitive data.

## Interaction and lifecycle

Native controls handle ordinary input; pointer capture appears only where meaningful. Orbit Dial cancels an unfinished drag to initial state, while Thump Hold cancels unfinished progress on early release, lost focus or capture, disable and disconnection. Ember Timer uses performance.now and requestAnimationFrame to compute real local remaining time. It pauses and cancels its callback on disconnection or disability. No control background process continues as a scheduler outside the page.

The public UI has reduced-motion styles. The resulting state is never conditional on animation completion. Some artistic transitions use discrete steps to maintain pixel character; reducing motion removes interpolation, not values, focus, labels or meaningful interactions.

## Static and dynamic verification boundaries

[Static tests](../tests/static.cjs) check source and inventory constraints; [browser tests](../tests/browser.cjs) exercise real actions in the integrated gallery; [isolated examples](../tests/standalone.cjs) demonstrate one-module imports; the [consumer types](../tests/types.ts) are compiled with strict typing. The documentation gate checks local assets, actual guide links, API headings and supported current modules. These gates do not certify every application behavior, browser assistive technology, or future source version. [Testing](TESTING.md) defines what evidence is actually used before deployment.

Architecture changes must preserve the one-file runtime boundary. Avoid extracting a shared runtime helper into a second required module, hiding required art assets behind an external URL, or counting a decorative panel as a new control.
