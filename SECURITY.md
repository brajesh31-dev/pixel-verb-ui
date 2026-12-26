# Security policy

Pixel Verb UI is a dependency-free-at-runtime collection of original local browser controls. It handles ordinary client-side values, not credentials, network services, permissions or real equipment. Its current implementation and test scope are described in the [security model](docs/SECURITY-MODEL.md).

## Supported source

| Source state | Maintenance |
| --- | --- |
| Latest verified default branch preview | Primary review and fix target |
| Earlier preview commits | May lack later fixes; review or update before use |
| Unreleased/local drafts | No support or deployment claim |

This is a development preview, not a certified production security product. No audit certification, guaranteed service level or response deadline is implied. Verify the actual source and deployment commit when reporting an issue.

## Reporting a vulnerability

Use [GitHub private vulnerability reporting](https://github.com/brajesh31-dev/pixel-verb-ui/security/advisories/new) if it is available for this repository. Do not post a working exploit, credentials, real user values, private company source, sensitive system screenshots, or access tokens in ordinary issues.

If private reporting is not available, use a public issue only to request a private reporting channel, without including details that would enable exploitation. Prefer fictional data and a local standalone demonstration. An ordinary accessibility, visual or integration problem can use the relevant issue form when it does not involve security or privacy impact.

A useful private report contains:

- Exact affected component tag and reproduction page.
- Commit SHA/version, browser/OS and relevant host integration details.
- Expected versus observed state and impact.
- Minimal steps to reproduce using fictional input and non-sensitive details.
- Any known practical mitigation or relevant constraints, without private credentials.

## How reports are handled

The maintainer should acknowledge a report when possible, reproduce the issue, assess the actual affected code and exposure, prepare a targeted correction, run relevant browser/static tests, and communicate verified status. If disclosure is necessary, coordinate timing and redact sensitive material. A fix is not considered ready merely because a code path was changed; actual affected behavior and the appropriate deployment must be verified.

## Consumer responsibility

Client-side state is not authorization. A disabled control, confirmation, selection or timer cannot prove identity, permission or completion of an external operation. Validate data and business rules in the consuming application. Do not use Glyph Press or other demonstrative controls for passwords, secret tokens or high-sensitivity input. No component performs a network request or controls a physical device.

Review any new dependency or remote asset separately if proposed. Current controls use inline original code-native art. CI tooling is development-only; publication requires review of the actual artifact and registry destination, not merely source availability.

For ordinary usage questions see [Support](SUPPORT.md). For architecture and trust boundaries see [Security model](docs/SECURITY-MODEL.md).
