# Security model

The current twelve Pixel Verb components are original client-side controls. They perform local presentation and input state updates. No runtime module makes network requests, controls account access, stores secrets, opens a payment channel or controls a physical device. This document describes the current architecture's trust boundaries, not a claim of an exhaustive production security audit.

## Trust boundary: the host application

The consuming page controls imports and DOM. It can read host properties, listen to events, modify state programmatically and collect native form data. A user with browser tooling can also manipulate client-side state. Therefore:

- Do not treat a disabled attribute as a security boundary.
- Do not treat a Thump Hold confirmation as authentication or authorization.
- Do not use Glyph Press as a password, one-time-code, or credential entry field.
- Do not use a client-side countdown for safety-critical timing or external scheduling.
- Do not rely on a visual state or form value as the only validation of a server request.

Server-side permission and business validation remain the consuming application's responsibility. Rendered values and native form serialization are convenient local input mechanisms, not attestation that the user has privileges to perform an external operation.

## Data and rendering

Each control manages private instance state and normalized public values. Important value families include finite known identifiers, bounded integers, sets and ordered arrays, and small structured JSON objects. Input normalization constrains the local state domain; it does not establish trust in downstream actions.

The controls' innerHTML templates are authored locally and incorporate static code-native art and known configuration records. Dynamic readouts generally assign textContent or safe SVG/CSS properties derived from normalized values. Do not extend a control by interpolating arbitrary user-supplied HTML, executable code, CSS URLs, selectors, file paths or remote resources into its runtime template. Review changes that add any dynamic HTML construction.

No runtime dependency is required. The hosted verification installs pinned development browser and compiler tools; this is separate from runtime use. The Pages workflow assembles static HTML, JavaScript, declarations and examples. It should not include secrets, unregistered drafts, credentials, local caches or unrelated private data.

## Sensitive values and privacy

Use fictional or ordinary application setting values. Public element state and FormData are readable by the host page. Do not enter private identity details, account credentials, recovery codes or secret tokens as demonstration input. Repository issue examples should be minimal and anonymized.

The component itself does not persist state to localStorage or send data to a server. Native browser form restoration behavior may restore supported state, but sensitive data should not be stored in the controls or passed into examples. An application that sends form data is responsible for privacy, secure transport and retention.

## Lifecycle and interruption

Timed and pointer interactions are especially important for correctness. Thump Hold cancels unfinished progress on early release, blur, canceled pointer capture, disable or disconnect. Orbit Dial restores starting angle on canceled drag; Ember Timer pauses and cancels browser animation callbacks when disabled or disconnected. Review any change to these interaction boundaries carefully. Avoid leaving hidden callbacks active after the element has been removed.

The current control-level tests cover actual hold, drag, countdown and form behavior. They are not formal analysis of all race conditions, browser defects, accessibility issues or security properties.

## Content policy and supply-chain review

Do not weaken a consuming site's CSP indiscriminately to make an example run. The browser must support ES modules, custom elements and Shadow DOM; the host should evaluate its own policy for scoped inline styles and script origin. The project deliberately avoids external runtime images, fonts, requests and libraries.

For changes in CI or distribution, scope permissions to the required job, pin development tooling, retain validation, inspect actual artifacts, and avoid logging secrets. A successful static or package preparation test is not publication. The maintainer verifies the exact commit and artifact before any separately authorized publication action.

## Issue response

See the [Security policy](../SECURITY.md) for private reporting. Provide a minimal reproduction containing only fictional data and relevant public source details. Do not post credentials, exploit payloads, user data or private endpoints in ordinary issues. Possible vulnerability reports require triage and targeted validation before public disclosure or fixes. No response SLA or audit certification is implied by this policy.
