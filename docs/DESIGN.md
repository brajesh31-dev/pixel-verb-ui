# Interaction and visual design field manual

Pixel Verb explores original expressive pixel-art UI controls whose visuals represent their actual application state. The design language takes cues from hand-crafted graphical interfaces, discrete animations and manga-style action typography without reproducing protected characters or art.

![Original workshop artwork from the live gallery](assets/gallery-workshop.svg)

## Design principle 1: every control has an actual input job

Before describing a scene, state what data the control changes:

- Bloom Charge: bounded pending numeric input, explicitly confirmed.
- Warp Pocket: one of a finite set of resource identifiers.
- Prism Relay: local Boolean with checkbox-like form presence.
- Trail Compass: two-axis bounded coordinate.
- Thump Hold: local deliberate timed or alternative confirmation.
- Rune Sorter: permutation of unique identifiers.
- Lantern Chorus: an independently selected subset.
- Glyph Press: an editable ordered sequence where duplicates are meaningful.
- Comet Page: numeric bounded page index with configurable total.
- Twin Gate: two linked ordered endpoints.
- Orbit Dial: normalized circular heading.
- Ember Timer: a local timed state with real pause/resume/completion.

These are twelve distinct interaction families. A different illustration or color theme alone is not a separate component. A proposed component must have a coherent application contract, real user action and state-driven feedback.

## Design principle 2: original art is part of the control's feedback

The pixel scenes are hand-authored geometry in inline SVG and CSS. CrispEdges and integer-like tile silhouettes create a pixel-art character without external raster sprites. The gallery hero combines a twilight workshop, bloom, moving-scout metaphor and crystal study as original editorial artwork. Each stage has its own visual environment: transit station, garden, carved relay chamber, map, comic burst, rune tray, lantern street, printing slots, sky route, gated rails, compass and hearth.

Material design comes from layered silhouettes, restrained palettes, shadows and intentional negative space. The visual hierarchy separates the main moving mechanism, real readout and native action surfaces. Avoid replacing them with generic card grids or unrelated decoration that hides the function.

## Design principle 3: state first, movement second

Motion is a rendering of existing state. The selected page moves the comet; the actual set lights the selected lanterns; the current coordinate translates the scout. Never update a displayed percentage solely because a CSS animation reached its final frame. The timer uses measured performance time; the comic hold uses actual threshold progress; native constraints prevent invalid ranges. If an animation is canceled or reduced, state and form semantics must remain correct.

Control-specific motion uses short transitions or discrete steps. An actual confirmation can trigger a burst, flash or movement, but the same application value must be exposed via text, properties and normal browser form semantics. In ready or disabled states, the visual scene should not imply a completed user action.

## Design principle 4: accessibility is part of the choreography

An original illustration can be interactive only when the user has an accessible path to the same function. Trail Compass uses actual radio tiles and roving focus, Orbit Dial has a native range and explicit keyboard increments, Thump Hold has a deliberate non-hold confirmation path. Select controls use real labeled radios or checkboxes. Readable state communicates changes independently of motion or color.

Use documented exposed parts rather than editing private shadow UI from a host. Native controls should retain visible focus and meaningful action names. See [Accessibility](ACCESSIBILITY.md).

## Design brief template for a future proposed control

1. Data model: identifiers, bounds, defaults and normalization.
2. Input job: what application setting or selection actually changes.
3. State-to-art mapping: which original piece moves and what each visual state represents.
4. Native interaction: pointer, keyboard and accessible alternative where appropriate.
5. Form behavior: serialization, omission, reset and disabled.
6. Lifecycle: disconnection, cancellation and repeated independent instances.
7. Motion reduction: state remains correct without animation.
8. Source provenance: original code-native art, no copied franchises, sounds or runtime external assets.
9. Verification: real state, events, visible scene, form value, standalone consumption and documentation.

The sketch should not count toward the live collection until its runtime, actual behaviors, independent example and hosted verification are complete. This manual describes existing design constraints, not a claim that additional planned controls have been implemented.
