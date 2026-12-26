# Contributing to Pixel Verb UI

Thank you for improving the collection. Pixel Verb values useful interaction design, real native state, independent runtime modules and transparent verification. A contribution should solve an actual problem or improve an existing control rather than generate superficial variations or inflated file counts.

## Start with the current control

Read the [README](README.md), [public contracts](docs/CONTROLS.md) and the individual guide for the affected tag. Reproduce the issue in that control's [isolated example inventory](examples/) and the gallery. Compare public properties, actual FormData and the art before proposing a change.

For questions use [Support](SUPPORT.md). For reproducible behavior, accessibility or documentation issues use the repository issue forms. Potential vulnerabilities and sensitive findings must follow [Security](SECURITY.md).

## Local development

```sh
git clone https://github.com/brajesh31-dev/pixel-verb-ui.git
cd pixel-verb-ui
node tests/static.cjs
node tests/documentation.cjs
python3 -m http.server 8000
```

The modules are intended to run directly in a browser without framework or runtime installation. Hosted browser and type checks use pinned development tools only. See [testing](docs/TESTING.md) for the tested widths, isolated example gate and compiler fixture.

If local Chromium is unavailable, preserve the exact static result and state what browser work still needs hosted verification. Do not mark browser tests passed based on source syntax. Avoid introducing external assets or a runtime import just to obtain an attractive demo.

## Interaction and architecture requirements

An actual input job is the basis of a legitimate control. Any future proposed control needs distinct application-level state, meaningful native or equivalent interaction, a stable documented public API, clear result/readout, form participation when relevant, cancellation/reset/disabled behavior, and state-driven original art. A variation of an existing control's decoration alone does not meet the component criterion.

For an existing control, preserve behavior unless a verified bug or deliberate approved API change requires alteration. Verify current value normalization and actual event payloads, preserve per-instance state, and make form/reset/disabled semantics predictable. UI artwork should be original and inline; no copied franchises, third-party images, remote fonts, audio or dependencies are needed.

Keep documented reduced-motion and keyboard alternatives. If a component relies on held or pointer input, ensure interruption behavior and an appropriate accessible path. See [Design](docs/DESIGN.md), [Architecture](docs/ARCHITECTURE.md), [Accessibility](docs/ACCESSIBILITY.md) and [Provenance](docs/PROVENANCE.md).

## Useful developer documentation

For a legitimate future new runtime (only when authorized), add its actual registry entry, gallery entry and accurate count, source module, optional adjacent declaration, isolated example, precise individual developer guide, default fixture, strict type test, actual browser assertions and example sitemap route. Do not add filler files solely to satisfy a target count. When enhancing an existing component, update the documentation or tests that correspond to actual changes. The root guide should remain accurate about current and planned controls.

A useful individual guide includes:

- The actual application input job and what it does not do.
- Direct source import example and optional type contract.
- Supported defaults, current properties, events and form shape.
- Real input behavior, keyboard path, reduced motion, reset and disabled.
- Boundary cases, state examples and verified test coverage.
- Links to runtime, isolated example and declaration.

## Pull request or focused commit

Keep changes understandable, with an actual useful purpose. Use descriptive commit messages that explain the real modification. Review the full changed content and include test results with the exact commit where relevant. Avoid duplicate or empty contributions, artificially inflated counts, unsupported claims, workflow weakening or unreviewed publication.

When preparing a contribution, check:

- [ ] Relevant current behavior preserved or corrected.
- [ ] Original one-file runtime remains usable independently.
- [ ] Actual input/state/form/accessibility paths verified.
- [ ] Static and documentation checks run.
- [ ] Browser and type verification completed or accurately marked pending.
- [ ] New artwork and code rights clear; attribution preserved.
- [ ] Registry, gallery, documentation and test counts remain accurate.
- [ ] No secret data, tokens, private state or premature publication.

The maintainer compares exact hosted run and deploy outcomes before reporting live status. Read the [maintainer playbook](docs/MAINTAINER.md) for issue triage, exact workflow evidence and distribution boundaries.

The original software is MIT licensed under [LICENSE](LICENSE). Contributions should contain only material you are entitled to submit under the project's licensing conditions.
