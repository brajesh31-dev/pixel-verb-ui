# Security Policy

Pixel Verb UI ships original self-contained client-side components. No runtime dependencies, requests, persistence, account access or external assets are required. Components should not receive secret values: values are visible to the host page and submitted through ordinary browser form semantics.

Report a vulnerability using [GitHub private vulnerability reporting](https://github.com/brajesh31-dev/pixel-verb-ui/security/advisories/new) if available. If it is unavailable, open an issue describing the affected component and safe reproduction steps without posting secrets or exploit payloads. Include the version/commit, browser, affected state, expected versus observed behavior, impact and minimal reproduction.

Only the latest verified main preview is currently maintained. Do not assume unreleased source has received a production audit. Browser support and visual defects belong in ordinary issues, unless they create a security or privacy problem. A fix is considered ready only after review, targeted tests, and canonical deployment verification.
