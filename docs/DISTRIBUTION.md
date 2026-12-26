# Code-only distribution

Each control's ES module is a portable runtime file with inline original SVG and scoped CSS. Copy one from the repository and use a native module import, or install the verified umbrella archive when the GitHub Packages preview is available. There is no external asset directory or runtime dependency.

The source manifest stays private to prevent accidental registry publication. `node tools/pack.cjs` constructs a separate package in a local temporary distribution directory from the actual registered component list. It verifies that the resulting tarball contains precisely the component source files, optional adjacent TypeScript declarations, MIT license, README and generated manifest. The generated manifest specifies only GitHub Packages (`https://npm.pkg.github.com`), has no runtime dependencies, and exposes each independent control module as a subpath.

The Pages workflow also runs this code-only verification. A dedicated manual publication workflow refuses release unless GitHub Actions reports a successful Pages run for the exact commit and the static, package and browser tests pass independently. It then publishes exclusively to GitHub Packages using the repository workflow token and creates a GitHub preview release with the actual code-only archive.

After verified publication, a project can configure the GitHub Packages scope:

```ini
@brajesh31-dev:registry=https://npm.pkg.github.com
```

Follow GitHub's registry authentication guidance in your own environment; do not paste personal credentials into a component, issue, README or committed config. The package installation command after publication is:

```sh
npm install @brajesh31-dev/pixel-verb-ui
```

Then load only the module you need:

```js
import '@brajesh31-dev/pixel-verb-ui/bloom-charge';
```

The command is documented in advance, not a statement that a registry release exists. Check the repository package and release pages for actual version availability. Public npm is not a publication destination.
