# Acquisition manifest — 2026-12-04

Source public Git repository: Trevlabev/GreenKappa-Labs, pinned commit `10bb4375752b6c672645fe7e2875e7d82bd3a1a5` (INKLITHLite v0.40.1). Original production CI [run 47255858501](https://github.com/Trevlabev/GreenKappa-Labs/actions/runs/47255858501) passed Node, flagship, Chromium, build and deployment verification. Actual provider generation, authenticated physical workflows and Procreate remain unverified.

| Source/destination path | Blob count | Bytes | Expected Git tree |
|---|---:|---:|---|
| studio/vector-forge | 225 | 2,988,442 | 4c8d128ddb3d956fa09c4347fcb7ba933cf8083b |
| studio/inklith | 9 | 12,616 | ce4aad900e6002ad7719e542b26c1328d6162d8b |
| studio/asset-core | 21 | 4,729,851 | f8d5916003e3b98e5c6b3cbea7ed03f5fcc3d742 |
| Total | 255 | 7,730,909 | verified independently per subtree by acquisition workflow |

Include all three trees, original notices, lockfiles and fixtures. Public source already includes a reviewed asset allowlist and provenance records; retain them intact. No private Drive files, credentials, client artwork, unrelated studio source, original production workflow or Git history copied. Original history remains available at source; archive before removal. The separate reconstruction branch at c5b457433cec4dd9c1a866327dcae74d8d3c55a1 diverges by six branch-only commits (production has 282 unique commits). Its changes affect app.mjs, index.html, tests/browser-smoke.mjs, worker/README.md, worker/worker.mjs and worker/worker.test.mjs. Retain source branch unchanged; inspect diff before any port. No feature/inklith-full ref exists; the flagship foundation is in the pinned production tree.

Acquisition status: completed. Destination commit `d2adcf1715c1e633d766780ad018d1271be201b2`; all three exact Git tree hashes independently read back and verified, total 255 blobs. Independent quality remains a separate gate. No Cloudflare deployment is authorized by the workflow.
