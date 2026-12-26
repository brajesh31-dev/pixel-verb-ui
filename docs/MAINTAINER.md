# Maintainer playbook

Pixel Verb prioritizes real interaction quality, transparent counts and tested publication. The user-facing collection consists of registered standalone runtime modules, not the number of documentation files, art assets, generated examples or workflow runs.

## Work scope and current inventory

The authoritative source inventory is [target.json](../target.json). It contains the current registered controls and the planned target. The current collection includes 12 actual runtime modules. Do not count local drafts or planned names as published. A documentation enhancement can improve software readiness without changing the number of components.

Preserve main as the established branch. Every focused source change should be understandable, tested and traceable. Avoid inflating contribution graphs by generating meaningless changes; commits must represent actual useful modifications. Upload work in coherent verified checkpoints, while keeping source and verified live state distinct.

The following surfaces should be reconciled together whenever a legitimate future new control is authorized:

- Registered tag and one original self-contained JavaScript module.
- Actual gallery entry and accurate displayed count.
- Optional matching declaration and independent HTML example.
- Precise individual guide and public state/event contract.
- Real behavioral tests, explicit default fixture and strict type test.
- Accurate sitemap example route and repository documentation links.
- Code-only artifact inventory.

The present enhancement is documentation and maintenance work for the twelve existing controls; it does not introduce a new component.

## Review checklist

1. Identify the actual user-facing job and intended state change. A decorative variant does not establish another component.
2. Inspect public properties, event detail, form serialization, reset and disabled semantics. Compare the source to its guide.
3. Verify native interaction and equivalent keyboard path. For timed or pointer actions, inspect cancellation and cleanup.
4. Preserve originality and provenance; do not introduce externally downloaded art, fonts, audio or dependency code as required runtime resources.
5. Run local static checks and actual browser suites when available. Verify the current inventory and direct examples.
6. Check the exact diff, relative documentation links and artifact content. An example must genuinely load only its own runtime module.
7. Inspect hosted Actions results tied to the exact commit. Report a queued/failed/deployed distinction accurately.

## Pages and hosted verification

The established [Pages workflow](../.github/workflows/pages.yml) validates static source, code-only package construction, real browser interactions, isolated examples and TypeScript consumer contracts before assembling the artifact. Documentation validation supplements these gates. The hosted job is authoritative when a local Chromium runtime is unavailable.

Do not assume a successful workflow on an earlier commit validates subsequent changes. If multiple related commits trigger concurrent runs, identify the exact final commit's workflow. A stale canceled run does not mean the latest run failed; an obsolete pending run should be reviewed rather than blindly rerunning or canceling current work. Never label a gallery live until deploy actually succeeds.

When a browser test fails, read the exact job logs, identify the failing assertion and reproduce if possible. Fix the real cause or correct an accurately identified outdated fixture with a justification. Do not weaken or remove meaningful assertions simply to obtain a passing status.

## Issue and pull request handling

Use the issue forms for behavior, accessibility, documentation and distinct future control proposals. A valid report contains a minimal reproduction and expected versus observed actual state. Support questions can start from the [Support guide](../SUPPORT.md). Handle potential vulnerabilities privately under [Security](../SECURITY.md).

Review the actual diff and test evidence before approving a proposed change. Ensure the corresponding issue genuinely describes the implemented fix and is not casually closed due to lack of work. If an issue needs clarification or cannot be safely resolved, describe its blocker instead of fabricating a fix or using empty commits. Pull request templates are guidance, not substitute for review.

## Release and package boundaries

Package/archive preparation and actual publication are separate actions. Follow the current [distribution guide](DISTRIBUTION.md) and the repository's authorized release procedure. Inspect the exact source commit, archive files, registry destination and version before a publication action. A verified local package archive, staging-readiness check, or existing manual workflow is not permission to dispatch a registry write. Never add credential values to source, logs or docs.

Original code is MIT-licensed. Preserve the license and provenance. Release notes must list actual component counts and verified improvements; do not market the planned target as completed. 
