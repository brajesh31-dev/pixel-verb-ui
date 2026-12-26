# 📦 Pixel Verb UI — distribution and staged publishing

The repository contains exactly **12 functioning controls** in the current 0.0.1 preview. The 175-control plan is a roadmap, not a shipped product. Every runtime is a single standalone ES module with original inline vector construction, scoped CSS and native interaction state. The source repository remains private in its root package manifest to prevent accidentally publishing the entire checkout; its GitHub repository and gallery are public.

## Contents

- [What each archive contains](#what-each-archive-contains)
- [Distribution matrix](#distribution-matrix)
- [Build and verify reproducibly](#build-and-verify-reproducibly)
- [GitHub Packages and releases](#github-packages-and-releases)
- [Prepared npm submissions, deferred](#prepared-npm-submissions-deferred)
- [Source CDN](#source-cdn)
- [Integrity and rollback guidance](#integrity-and-rollback-guidance)

## What each archive contains

An individual archive contains its exact original runtime file, adjacent declaration, source-specific component guide, MIT license, generated package manifest, and archive-specific README; the umbrella contains all twelve of those runtime/declaration/guide sets. There are no runtime dependencies, external sprites, separate media assets, browser binaries, test fixtures, working directories, secrets, or development package files. The original source module and type declarations remain unmodified.

```mermaid
flowchart TD
  A[Exact Git commit] --> B[Actual 12-control registry]
  B --> C[Allowlisted source and declared types]
  C --> D[Build 13 archives per scope]
  D --> E[Verify archive paths and SHA digests]
  E --> F[Offline install and match entry and type bytes]
  F --> G[GitHub-only publication after hosted checks]
  F --> H[Two npm scopes prepared and saved]
  H --> I[Owner requests staging and capacity is checked]
  I --> J[Official npm staged submission]
  J --> K[Owner reviews and separately approves]
```

The first six nodes are ordinary offline validation and do not publish anything. The dedicated GitHub workflow is manual and GitHub-only. No npm credential is needed in GitHub Actions for archive preparation.

## Distribution matrix

All entries below use version `0.0.1`; the personal npm scope is `@brajesh31`, the existing organizational npm and GitHub Packages scope is `@brajesh31-dev`. Actual npm submission is deferred. All 13 GitHub preview packages and the corresponding 13 named prereleases were verified public; the exact source is `f8e56ecafad04b39be3585539076d77251aa03de`. [Public releases](https://github.com/brajesh31-dev/pixel-verb-ui/releases) and [package listing](https://github.com/brajesh31-dev?tab=packages&q=pixel-verb-&visibility=public) confirm the available version.

| Control | Standalone import package (name suffix) | Umbrella subpath | Release tag |
|---|---|---|---|
| All 12 | pixel-verb-ui | per control | v0.0.1 |
| Bloom Charge | pixel-verb-bloom-charge | ./bloom-charge | bloom-charge-v0.0.1 |
| Warp Pocket | pixel-verb-warp-pocket | ./warp-pocket | warp-pocket-v0.0.1 |
| Prism Relay | pixel-verb-prism-relay | ./prism-relay | prism-relay-v0.0.1 |
| Trail Compass | pixel-verb-trail-compass | ./trail-compass | trail-compass-v0.0.1 |
| Thump Hold | pixel-verb-thump-hold | ./thump-hold | thump-hold-v0.0.1 |
| Rune Sorter | pixel-verb-rune-sorter | ./rune-sorter | rune-sorter-v0.0.1 |
| Lantern Chorus | pixel-verb-lantern-chorus | ./lantern-chorus | lantern-chorus-v0.0.1 |
| Glyph Press | pixel-verb-glyph-press | ./glyph-press | glyph-press-v0.0.1 |
| Comet Page | pixel-verb-comet-page | ./comet-page | comet-page-v0.0.1 |
| Twin Gate | pixel-verb-twin-gate | ./twin-gate | twin-gate-v0.0.1 |
| Orbit Dial | pixel-verb-orbit-dial | ./orbit-dial | orbit-dial-v0.0.1 |
| Ember Timer | pixel-verb-ember-timer | ./ember-timer | ember-timer-v0.0.1 |

Each individual module is independently importable. For example, once verified as available on the requested registry:

```sh
npm install @brajesh31-dev/pixel-verb-orbit-dial@0.0.1
# OR install the umbrella:
npm install @brajesh31-dev/pixel-verb-ui@0.0.1
```

```js
// Individual package
import '@brajesh31-dev/pixel-verb-orbit-dial';
// OR select the same original module from the umbrella
import '@brajesh31-dev/pixel-verb-ui/orbit-dial';
```

Use one of the two import paths, not both. The same custom-element tag is registered in each. No global stylesheet, dependency or framework is needed.

## Build and verify reproducibly

Use a clean checkout of the exact intended source commit, with Node.js and npm installed. The preparation command requires the explicit 40-character SHA and a nonexistent output directory, so a prior artifact cannot accidentally be overwritten. The workflow checks the Git checkout SHA. For local work, verify it before building:

```sh
SHA="$(git rev-parse HEAD)"
node tests/static.cjs
node tools/prepare-preview.mjs . /tmp/pixel-personal-preview brajesh31 npm "$SHA"
node tools/prepare-preview.mjs . /tmp/pixel-org-preview brajesh31-dev npm "$SHA"
node tools/prepare-preview.mjs . /tmp/pixel-github-preview brajesh31-dev github "$SHA"
```

For each variant, the script creates 13 named archives, checks the exact archive file allowlist, compares every source byte, records SHA-256, npm shasum and integrity, then installs all thirteen packages into an isolated offline consumer. Each control's individual export and umbrella subpath has both source and declaration checked. A single-package build accepts the final argument `umbrella` or a listed component ID.

The [staging-ready workflow](../.github/workflows/npm-staging-ready.yml) runs without registry writes on pushes, pull requests and manual dispatch. It saves 13 archives in one artifact bundle for each of the three scopes/registry variants, with per-archive `evidence.json`, `pack.json`, and `sha256.txt`; download the workflow artifacts, or reconstruct them when the artifact retention period expires. The GitHub archive differs from the equivalent npm archive only through necessary registry metadata and scope-specific explanatory content. The runtime and declaration are byte-identical across all variants.

## GitHub Packages and releases

The separate [GitHub-only release workflow](../.github/workflows/code-only-release.yml) requires a successful Pages and archive-validation run for the same exact main commit and an explicit matching SHA. It publishes one umbrella and twelve individual original-code packages to GitHub Packages only and creates a properly named prerelease and checksum/evidence assets for each. No normal npm registry is included in that publication workflow.

Consumers using GitHub Packages can configure their own local scope:

```ini
@brajesh31-dev:registry=https://npm.pkg.github.com
```

Follow the registry's normal authentication process if required; never put a token in repository source, a README, a template, or an issue. Confirm actual public visibility and the exact version on [GitHub Packages](https://github.com/brajesh31-dev?tab=packages) and [releases](https://github.com/brajesh31-dev/pixel-verb-ui/releases) before promising an install works.

## Prepared npm submissions, deferred

The maintainer has asked to prepare both npm scopes in the repository while actual submissions are deferred. **All 26 npm archives (13 per scope) have passed offline checks and are prepared. None have been submitted or staged. Prepared does not mean released or publicly installable.** For the exact source, recorded versions and per-archive hashes that survive temporary artifact expiry, use the [staging inventory](STAGING-INVENTORY.md). Do not automatically submit packages on a push, via a CI token or a release job.

When the owner expressly asks to resume staging, check the account's actual reservations and existing version/stage records. Use the official npm staged workflow:

1. Sign in using npm's normal account authorization. Confirm the intended personal and existing organizational scopes.
2. Check the current official stage inventory with `npm stage list --json`. Avoid displaying credentials or putting a token in this repository.
3. Check that the exact package/version has no existing staged or publicly available reservation. Compare any existing evidence; never re-submit the same version blindly.
4. Select and verify the intended **npm** archive (not the GitHub variant) with `sha256sum -c sha256.txt` inside its artifact folder. Check scope, package name, version and source SHA in `evidence.json`.
5. If the owner has requested staging and the registry has capacity, submit the selected archive with `npm stage publish ./<exact-npm-archive>.tgz --access public --tag preview --registry=https://registry.npmjs.org`. Record actual stage ID and match server shasum. Stop on any unexpected error or reservation limit. Do not use ordinary `npm publish` to avoid the staged process.
6. The owner reviews and approves the resulting staged packages in [npm Staged Packages](https://www.npmjs.com/settings/brajesh31/staged-packages), using the official account confirmation/2FA flow. An owner approval batch and the total reservation limit are separate concerns. Do not claim publication until the public registry confirms the version and matching archive hash.

See [official npm staged publishing documentation](https://docs.npmjs.com/staged-publishing/) for the currently supported approval limits and steps.

## Source CDN

A registry is optional: use a locally copied single runtime or exact source from an immutable GitHub commit. Example (replace SHA with the verified release commit):

```html
<script type="module" src="https://cdn.jsdelivr.net/gh/brajesh31-dev/pixel-verb-ui@EXACT_SHA/controls/orbit-dial.js"></script>
<pv-orbit-dial name="heading"></pv-orbit-dial>
```

Pin the SHA rather than main. All 12 runtime links at `f8e56ecafad04b39be3585539076d77251aa03de` were byte-compared against the exact original source. npm-backed jsDelivr is only available after public npm approval and independent verification. Never treat a staged reservation as a public CDN endpoint.

## Integrity and rollback guidance

Check release evidence before installing or upgrading: the source SHA, component name, registry scope, tarball hash and the declared export must match. If a published immutable version has a problem, keep past versions untouched, document the issue, prepare a corrected version and repeat verification. Do not force-replace a released tag or delete a stage to make space. If a consumer requires a prior known-good control, pin its actual artifact version or source SHA.

See [security reporting](../SECURITY.md), [contribution process](../CONTRIBUTING.md) and [component guides](CONTROLS.md).
