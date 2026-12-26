# Accessibility and interaction review

Pixel Verb UI's core principle is that original expressive motion follows real accessible interaction. The current twelve controls are not an accessibility certification for every user, browser or product. The repository offers specific native keyboard paths, readable state, reduced-motion styles, native disabled/reset behavior and hosted browser checks. Manual assistive technology verification remains important.

## Supported input matrix

| Control | Primary interaction | Keyboard or alternative |
| --- | --- | --- |
| Bloom Charge | Native range then Confirm | Tab, arrows/Home/End, native confirmation/restore buttons |
| Warp Pocket | Single radio selection | Focus selected radio; native arrow navigation |
| Prism Relay | Button role switch | Space or Enter |
| Trail Compass | Radio tile grid | Roving focus, arrow keys for both axes, Home/End |
| Thump Hold | Held native typography button | Hold Space/Enter, or deliberate two-click alternative |
| Rune Sorter | Select rune, move left/right | Native radios and move buttons, no drag precision |
| Lantern Chorus | Independent checkboxes | Focus each checkbox, Space, all/clear buttons |
| Glyph Press | Native symbol/edit buttons | Space/Enter and local 1–4/Backspace shortcuts |
| Comet Page | Native navigation/jump | Native buttons and number input with Enter |
| Twin Gate | Separate labeled native ranges | Arrow/Home/End on each bound |
| Orbit Dial | Pointer angle and range | Native angle range, dial arrow/Home and ±15° buttons |
| Ember Timer | Native duration/actions | Focus duration, Set/Enter, Start/Pause/Reset buttons |

Do not require a user to infer an interaction from the artwork alone. A decorative SVG is hidden from accessibility APIs where the real native control already communicates the action. The typography button in Thump Hold is an actual button with a useful accessible name; its letter art is not another unlabeled click target.

## Focus and keyboard operation

Start outside a control, navigate with Tab into its real interaction surface, operate it, then continue to the rest of the page. Focus should remain visible through an ordinary keyboard sequence. For standard radios, arrow navigation follows the browser implementation. For the two-axis Trail Compass, only the selected tile participates in the initial focus order; movement updates active selection and focus. Do not convert it into a visually dense set of 25 independent tab stops when adapting its style.

Some controls have explicit keyboard shortcuts that are scoped to the focus context, such as Glyph Press. They are alternatives to native buttons and are not global application shortcuts. Host hotkey handlers should avoid intercepting those keys when the control is the intended target.

## State communication

Value and status text accompany the art. Numeric and structured state is not represented solely by hue. Prism Relay exposes aria-checked on its native switch. Warp Pocket and Rune Sorter expose actual native radio state. Trail Compass's role radio tiles identify each coordinate. Lantern Chorus uses native checkboxes. Bloom Charge displays draft and committed meter values separately. Thump Hold exposes progressbar value and status. Ember Timer uses the native role timer readout without forcing a live announcement on every tick.

Textual communication still needs manual testing with different screen readers and language settings. The repository does not claim that all live region behavior is ideal in every browser/AT combination.

## Reduced motion

Modules include prefers-reduced-motion styles. At a reduced-motion preference, artwork becomes static or updates immediately while the actual selected state, form serialization and labels continue to update. No interaction waits for a CSS animation to finish before its value is valid. The hosted 320-width browser pass uses reduced motion, but this does not substitute for manual evaluation of motion sensitivity.

Thump Hold retains its real measured hold threshold when motion is reduced; the two-click alternative remains available for people who cannot hold. Ember Timer retains elapsed-time logic even when ember flickering is removed. Orbit Dial still updates the actual angle when movement is instant.

## Suggested manual verification

1. Open a component's isolated example rather than the whole gallery. Use keyboard only and identify the actual focus order and labels.
2. Repeat with the browser's reduced-motion preference. The same current/default state must remain available without the motion.
3. At 200% zoom or narrow browser width, verify status text, input labels and button layout without clipping. The automated widths are not a comprehensive zoom test.
4. Use a screen reader available on your platform. Confirm the role, label, selected state, current value and any important status announcements. For Thump Hold, use the non-hold alternative too.
5. Toggle host disabled and place the element inside a disabled fieldset. Interaction must stop and native form data must omit it. Re-enable/reset and verify declared defaults.
6. On a touchscreen, check actual tap targets and Orbit Dial's native range alternative. Do not claim touch and screen reader behavior solely from a desktop headless test.
7. Compare displayed status with FormData and host value. Correct visual presentation without correct actual state is not a passing interaction.

## When adapting styles

Do not remove outline styling or hide the only native control. Avoid relying on color alone, making text unreadably small, changing the semantics of the shadow contents, or overriding reduced-motion rules. Exposed parts provide a documented style boundary, but the consuming application's design and focus management still require review. See [interaction design](DESIGN.md), [browser support](BROWSER-SUPPORT.md) and [contribution rules](../CONTRIBUTING.md).

## Reporting an issue

Use the repository accessibility issue form and provide the specific component, browser, assistive technology/version if relevant, actual keyboard/pointer sequence, expected behavior and observed state. Avoid sharing sensitive site contents or recordings containing private information. [Support](../SUPPORT.md) explains reproducible examples and safe reporting.
