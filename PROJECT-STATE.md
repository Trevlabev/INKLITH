# Project state — 2026-12-04

Stage: independent source acquired; baseline QA passed (413 Lite + 6 flagship tests, desktop/phone/tablet Chromium). The original three Git tree hashes and 255 tracked files match upstream exactly at destination commit `d2adcf1715c1e633d766780ad018d1271be201b2`. See [acquisition run](https://github.com/Trevlabev/INKLITH/actions/runs/47428528315). Source baseline is Lite 0.40.1 @ 10bb4375752b6c672645fe7e2875e7d82bd3a1a5. Independent ongoing CI uses quality.yml; no deploy job. Original Cloudflare Lite production remains under GreenKappa-Labs; no production configuration or credentials changed. Flagship is a document architecture prototype, not a released native app.

## Current development pass
Staging Lite v0.40.2: compositing-safe PSD group isolation, independently decoded acceptance fixture generation, tablet touch camera support, pointer ownership and reference mesh cache fixes. New QA run pending verification. No live deployment. Original source preserved. See VALIDATION.md and studio/vector-forge/RELEASE_0_40_2.md.

## Next executable pass
1. Read acquisition QA result and logs; resolve any failure with targeted regression tests. Re-run independent quality after code changes. Never infer new-repo validation from old CI alone.
2. Inventory private research and reference material through authorized Drive access; preserve manifests and third-party license evidence without copying private content into public Git. Review the six branch-only reconstruction commits against the current source before selectively porting anything.
3. Prioritize independent PSD acceptance evidence: inspect psd-export.mjs, psd.mjs, actual export path in app.mjs and existing tests. Generate representative isolated layer PSD fixtures (opaque, transparent, semitransparent overlaps, offset crops, group masks, unicode names, high-component case), compare decoded layers and composite using a second implementation, retain files for physical Procreate import. No claims of Procreate success until tested on an iPad.
4. Review actual artistic benchmark images and authorized complex illustrations, improve role-aware geometry/material construction only when there is concrete evidence. Preserve vector editability, accepted composition and deterministic baselines.
5. Exercise mobile interaction and anatomically credible Body Studio placement; verify inches, multiple placements, transforms, coverage, seams and document recovery. Use existing asset-core and record limitations.
6. Maintain flagship document interchange independently, do not expose inherited Lite production config as a flagship deploy target. Add a safe, independent staging config and rollback design before proposing a production migration.

Known gaps: actual provider output and real-device acceptance, independent PSD decoding, WebKit (optional), hidden geometry reconstruction, flagship renderer/input and native packaging. Do not pay for generation without budget approval.
