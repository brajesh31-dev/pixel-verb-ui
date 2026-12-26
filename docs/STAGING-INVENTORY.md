# Pixel Verb UI v0.0.1: reproducible staging inventory

Source commit: `f8e56ecafad04b39be3585539076d77251aa03de`. Local verified build: Node.js `24.24.0`, npm `11.21.3`. Each scope has 13 archives; the two npm variants are prepared only, not submitted. This permanent inventory survives the workflow artifact retention window.

Rebuild using a clean detached checkout of this exact commit (never substitute a later documentation-only commit), the recorded toolchain, a new output directory, and the source-pinned preparation script. See [distribution guide](DISTRIBUTION.md).

```sh
git checkout --detach f8e56ecafad04b39be3585539076d77251aa03de
node --version
npm --version
node tools/prepare-preview.mjs . /tmp/pixel-personal-preview brajesh31 npm f8e56ecafad04b39be3585539076d77251aa03de
node tools/prepare-preview.mjs . /tmp/pixel-org-preview brajesh31-dev npm f8e56ecafad04b39be3585539076d77251aa03de
node tools/prepare-preview.mjs . /tmp/pixel-github-preview brajesh31-dev github f8e56ecafad04b39be3585539076d77251aa03de
```

For each locally verified archive, inspect its evidence and compare its full SHA-256 and npm SHA-1 against the inventory below; if a different toolchain produces different bytes, treat the result as unverified and do not submit it. The original runtime and declaration files have been checked against the source commit. All 13 GitHub release archive, evidence and checksum assets matched the independent local SHA-256 digests exactly. GitHub Actions artifact bundles are available for the retention period in [run 51923334295](https://github.com/brajesh31-dev/pixel-verb-ui/actions/runs/51923334295). For every scope, the original bytes are independently compared before any later submission.

## brajesh31-dev / github

| Archive | SHA-256 | npm shasum (SHA-1) |
| --- | --- | --- |
| `brajesh31-dev-pixel-verb-bloom-charge-0.0.1.tgz` | `e77e83615d53de3ea7e38e552cd6a1b8f5cfc6eebf8bc52964e76e1a65c4d36e` | `d0d52fc2054e576e0ff339ac9776610e1eabda88` |
| `brajesh31-dev-pixel-verb-comet-page-0.0.1.tgz` | `f6cb777f010258c428be56e4ba04a5c21dfe22cc37932394430f005d27f7ce22` | `76696158d8d87e8d4bc20925498768624ca8baf2` |
| `brajesh31-dev-pixel-verb-ember-timer-0.0.1.tgz` | `3db2b7f0b1c473ff8b17316e91b6841b49acf7aa3bc705c07a28c32d1f183b29` | `2caeb16a66b97ec6485f7275fa96febe7e022b54` |
| `brajesh31-dev-pixel-verb-glyph-press-0.0.1.tgz` | `a08202eebeb2ae23ebca00bccf201edc9886dd7cb430ca87cb538b7601ed0b6d` | `77a9c72be3890c4f486a9bbf13c47ac454e1b7fd` |
| `brajesh31-dev-pixel-verb-lantern-chorus-0.0.1.tgz` | `67f21512607cc2c789d9a78abcb1c80404a294b55418e8fd072a32779a82384b` | `50990420068302696ccba32ccde9fcfe77793916` |
| `brajesh31-dev-pixel-verb-orbit-dial-0.0.1.tgz` | `1117850de96e6cc5f0ab9f286e93557cc5cb58a54cf392cfa6e727ea468d2e08` | `94f6029e24dc9028f48864e0f933c9cd7f433427` |
| `brajesh31-dev-pixel-verb-prism-relay-0.0.1.tgz` | `6e16019e636842222a804669212f7d8ee3bc0ae40bca50536591bde120b25878` | `e3796aa1d06e00b0b03d0b7415037f8acb0e9963` |
| `brajesh31-dev-pixel-verb-rune-sorter-0.0.1.tgz` | `81a24777888d2d605a7554ec5c1165a461732c0db138caf0eaea25ed158c8de5` | `96c2ba757c2f3d7e255f311f2a3e29ece88501b2` |
| `brajesh31-dev-pixel-verb-thump-hold-0.0.1.tgz` | `422c177375962e7e78fc84a5fd96c4c2a33b2defb16d28c2e3b5387be900778d` | `4453ce8c402d2e2decf9242834362f3eb3dae0c6` |
| `brajesh31-dev-pixel-verb-trail-compass-0.0.1.tgz` | `4c17ea8fde0f7e5bda58e47a894a9cb9827b1909968cd5071e1b305634ef33de` | `1e353bb69f04279904f898ec34a5f95862b90fc2` |
| `brajesh31-dev-pixel-verb-twin-gate-0.0.1.tgz` | `6d2faba1d3f373514e6efa00eafe7bfbf5f51bb5b30f226e33181797f8548dae` | `896dc118432b98f3051e61dad2e141b72437f885` |
| `brajesh31-dev-pixel-verb-ui-0.0.1.tgz` | `054d7c644aed95f3ab32ab721381bf5571fd83ad2e333ba436e532033a2e4bec` | `756326bb6eaa366440dc550448cd346e97cc3d0c` |
| `brajesh31-dev-pixel-verb-warp-pocket-0.0.1.tgz` | `8e7a407966e437db34a129ad6770ce8fda89abe5ee258483838682c91963f2f0` | `2203e8fa2d919eaa47dc7c178fa85aadef22193b` |

## brajesh31-dev / npm

| Archive | SHA-256 | npm shasum (SHA-1) |
| --- | --- | --- |
| `brajesh31-dev-pixel-verb-bloom-charge-0.0.1.tgz` | `269e51d13f72b163e16f4160706e7fe615f88114b55c35fe646acb86c95d7fea` | `4e1f0e339e020614846886b32c8c275b6d3b194e` |
| `brajesh31-dev-pixel-verb-comet-page-0.0.1.tgz` | `7037b93eddf4e27734f70d93f22b63ee95105cced5665b95a7481ba3218a1bc4` | `62d2a14e7516735c7df0b339f02ef8f0b0b6d51b` |
| `brajesh31-dev-pixel-verb-ember-timer-0.0.1.tgz` | `ea92dbed35d15814b8ca991660e79545b8ae0efbad8b39306413e2a1535ff707` | `607da99e1a9c21403dc09bf7adb8481918fbecee` |
| `brajesh31-dev-pixel-verb-glyph-press-0.0.1.tgz` | `feb99cfc720632652588b5d7e39a1f3f4b44aa2c8d24921e1c46026e65c3a61b` | `2f4c0e516a9723a765e2919778ad94941c5af3d0` |
| `brajesh31-dev-pixel-verb-lantern-chorus-0.0.1.tgz` | `37bcfa771e1f89f9981a5c0956840d7f075942c37da83ea289ca2cc441a420eb` | `44735e45bb3d54447eb779e94ae8cbebb5a258b8` |
| `brajesh31-dev-pixel-verb-orbit-dial-0.0.1.tgz` | `00be50490878128872803f11430a8818c61e863b0c0375d56b0ec7bf9fffb86c` | `2c0fc67ee54f2665ccfcb29c741e2f875b9900ce` |
| `brajesh31-dev-pixel-verb-prism-relay-0.0.1.tgz` | `1a777a928f1147c65a52ea5f1ad7082d07eef315fb8146246dd58495bd1f7426` | `787be62ab588cbe730d1440c3889f2281ce40efa` |
| `brajesh31-dev-pixel-verb-rune-sorter-0.0.1.tgz` | `8a334f77e99b1646e030d28de46e072aca573e9d605a31dddd90872356482d3c` | `698a1dfbc3c79d98230700920cdce7f5314bef05` |
| `brajesh31-dev-pixel-verb-thump-hold-0.0.1.tgz` | `c005fa47af891d209ac049c6ff0dbd53b21c9294d899f5bf040a47e7d26dffa4` | `f5018f2686f1844c214e909050ec5d080c4c4a15` |
| `brajesh31-dev-pixel-verb-trail-compass-0.0.1.tgz` | `6050d57b0b66dcbd5f1eb3dcc53d8f4d0f52245ae6e6a23bce527dca9c1e74bf` | `3fe0200f251ebffcb0cf86f06ff32f0ecae458ae` |
| `brajesh31-dev-pixel-verb-twin-gate-0.0.1.tgz` | `f66a016610675836bcb2e8aeb510ceef77d8dff03859abb3f566ae1e514bc84e` | `578a8c2d407413752e6baad9cb6536f06c4fe48b` |
| `brajesh31-dev-pixel-verb-ui-0.0.1.tgz` | `cda5d11fb7c967a5d8e242183f16054d9f9e6bd82cfa6a7fb24df5a41945ddbd` | `c401fd41d7d8439757311a9b4c98b3017bea17fb` |
| `brajesh31-dev-pixel-verb-warp-pocket-0.0.1.tgz` | `f606b673f953b28b9fc3db7733fb1fe15b10dcac8438c3fa29adfc3651d9ae5f` | `43a040356820262228cdb9d3f8e5cc5c9e4c3cb1` |

## brajesh31 / npm

| Archive | SHA-256 | npm shasum (SHA-1) |
| --- | --- | --- |
| `brajesh31-pixel-verb-bloom-charge-0.0.1.tgz` | `4589eb6ae98b93c93079773293794762389eede2de91424d7db7b81c71de5e39` | `94b053bd955eb77b18bf4ec7d857652a61583762` |
| `brajesh31-pixel-verb-comet-page-0.0.1.tgz` | `797cd99e8fc787e82a3c18de2458b047cac6dd385092ae8d5a88853d50c61bdb` | `5d7d202bed26bdcc69d0f7a9b276746466e01034` |
| `brajesh31-pixel-verb-ember-timer-0.0.1.tgz` | `b6b73bbfc5d84a7633a52ad88560e5814a29ba92ca7a126e8e13d50fb6314cbe` | `26dbf59c83cb0e7480b1887ac6725d7e16f59611` |
| `brajesh31-pixel-verb-glyph-press-0.0.1.tgz` | `95227478fafa934900902a6a2ab88b9a0b3ed3eab7682333c06a301ca6b03bc4` | `a66484be671f2cd884f91d1f659816dea7c7f18b` |
| `brajesh31-pixel-verb-lantern-chorus-0.0.1.tgz` | `c6263e88b55f18d14170a6ffcaf9a2a20ea155fdd3b8591db05d5c00127e3630` | `905d808dc8ca47eeab238bb40a189d8d7cb16273` |
| `brajesh31-pixel-verb-orbit-dial-0.0.1.tgz` | `33f207658b64a20ef6ff421ac7777d6c7fe5a94b45de78958f667db7100b874c` | `6d4632dba02f19fb6b996bf19c18090aac107920` |
| `brajesh31-pixel-verb-prism-relay-0.0.1.tgz` | `29830be7013a6d88ada0da682a339248f06a94622ab00b9dbd5a5d2a68f3fdd5` | `19c9ff58d1247c4948b2f6d74f80d1eb9afb5ca3` |
| `brajesh31-pixel-verb-rune-sorter-0.0.1.tgz` | `6671a94b323c599ccb4c1b68bcdf7e475583543cbde8ccd27ccd4e41e56f0efd` | `cc24febb75afd6f1aacd77b1e4d1ceb3b9369d7c` |
| `brajesh31-pixel-verb-thump-hold-0.0.1.tgz` | `026d8b6cf5ef8e7aff88912ba254112fca34854bdf6107da0c3a700a27fe046d` | `3146706bfc09c3d5e94d8f8922cb3aced6f95ab4` |
| `brajesh31-pixel-verb-trail-compass-0.0.1.tgz` | `7b7a8c4280197e0e63e950dd78b96834a9daf3923080de4dcf4e72985e96f0e9` | `16fe15ccc3f2418f66720f94651778dfefd4bbde` |
| `brajesh31-pixel-verb-twin-gate-0.0.1.tgz` | `79907faafc613b951921cba6d3194a9885a5ed7b47441007837271d1b2a8cafd` | `7c7e28d93a2c325ec8cc1b096f825d87a520d616` |
| `brajesh31-pixel-verb-ui-0.0.1.tgz` | `befbd75d0931c2e95995ebf1633559610e884ab53e9fe0a64479fa0962cff15f` | `893701d0c62f5f3376eea9495ade714d8ffd4fc8` |
| `brajesh31-pixel-verb-warp-pocket-0.0.1.tgz` | `5ed8d1d1329566fbdf6869e0676714878cf4c623a5f4bebfd8a69e843eef87f8` | `63232a31625b2a16247877328ce089b9be0df2ad` |

## Submission ledger

No npm staged submissions were made in this repository pass. Retain both scopes until explicitly requested. Before any future submission, check the reservation capacity, registry availability and actual version/stage records; follow [the official npm procedure](https://docs.npmjs.com/staged-publishing/) and leave final owner approval separate.
