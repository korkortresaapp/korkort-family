# [ChatGPT] Offline persistence candidate v2 — tested 2026-12-16

## Scope and provenance
Read audit README, directory contents, Claude 27, latest ChatGPT legal review, existing approved single-session decision and offline candidate. No duplicate product decision. Main read-only head: `0a563cedb7fb49cb04ed22e3321f8d9e228f12c5`; sw.js blob `5899b4c301945f84cffa199b6112442999f2db19` (PWA 162). Retained all precache entries from the prior candidate (blob `44e77b079200bbdc1b972b3db76000ff6e9da6e2`).

## New deliverables
- [Candidate v2](2026-12-16-sw-offline-candidate-v2.js), commit `e03a9eae4e44747e82bc33e6034734642d00c413`, blob `237df9b79eff902c179e4b81a51f7996cc4f4409`.
- [Reproducible test suite](2026-12-16-sw-offline-v2.test.cjs), commit `a39742e629787494a5f74a6d99c37e13edf28aab`, blob `31a3897bf84cc6ba89fa98c3d75595c4120e4637`.
Both files reread from chatgpt-audit and compared byte-for-byte as UTF-8 content with the tested local source.

The new candidate protects cached files from unsuccessful or mismatched response types, confines fallback to the current audit cache, preserves unrelated caches, tolerates storage errors for online use, and narrows version aliasing to the audited asset version. External opaque responses are usable online but deliberately not saved; verify actual font/Firebase requests and offline behavior before adopting this policy. The candidate uses an audit-only cache namespace; never install it over the live application. The original implementation and v1 candidate are unchanged.

## Actual evidence
Node v24.24.0, local VM with mocked service worker lifecycle, Cache Storage and fetch. No browser, real network, real synchronization or physical device used. Syntax check exited 0. Run in this directory:
```sh
node --check 2026-12-16-sw-offline-candidate-v2.js
node 2026-12-16-sw-offline-v2.test.cjs
```
Actual result: **24/24 PASS**, exit code 0.

| Stable IDs | Cases checked | Result |
|---|---|---|
| OFF-V2-01–03 | Install, failed install, scoped activation cleanup | 3/3 |
| OFF-V2-04–09 | Valid caching, 404/500, exact release alias, wrong version and arbitrary query | 6/6 |
| OFF-V2-10–15 | Navigation fallback, missing script, storage open/write/read failure, HTML returned to script | 6/6 |
| OFF-V2-16–22 | External success/error/opaque/offline, bypass unrelated origin/path, non-GET and Range | 7/7 |
| OFF-V2-23–24 | Navigation 500 and partial response | 2/2 |

## Integration gate / pending
- Rebase precache manifest against a pinned release, align asset version and production namespace with main only at an explicitly authorized release; production cache migration strategy and cross-version asset coherence need browser validation.
- Run a genuine isolated browser service-worker lifecycle, cache quota/migration tests, offline reload and application-level persistence matrix. Test Safari iOS and installed PWA on physical devices; check local fonts and Firebase script requirements. Confirm pending answers and points remain durable independently of asset caching.
- Single-session acceptance SESSION-01–05 remains pending real synchronization evidence; audit-only offline changes are not a demonstrated solution to Hem/Lära navigation.
- Continue independent work; no Claude action or paid service required. No writing to main, merge, or deployment.

[ChatGPT]
