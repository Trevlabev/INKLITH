# Validation ledger

## 2026-12-04 independent migration baseline
[Run 47428528315](https://github.com/Trevlabev/INKLITH/actions/runs/47428528315): acquisition, 413/413 Lite Node tests, 6/6 flagship tests, Worker bundle checks, 48 material audit cases, 40 artistic corpus cases, guided completion audit and desktop/phone/tablet Chromium workflows passed. WebKit skipped. No paid provider or physical device test. This validates the migrated baseline, not aesthetic superiority.

## 0.40.2 staging candidate
New tests and independent PSD artifact gate added to quality.yml. Current run must be checked before calling them passed. Existing ag-psd writer uses its own decoder, additional psd-tools (QA-only, pinned direct version, transitive versions not locked) checks actual files; artifact report is separate evidence. No production release, real Procreate or iPad validation yet. See studio/vector-forge/RELEASE_0_40_2.md.

## First 0.40.2 independent run
[Run 47431145628](https://github.com/Trevlabev/INKLITH/actions/runs/47431145628): 415/415 Lite Node tests and 6/6 flagship passed; material and artistic audits passed. New PSD fixtures were zero bytes due to QA serializer ArrayBuffer handling, causing independent decoder failure before browser workflow execution. Fixed in 0.40.3; do not treat this as physical Procreate evidence or a confirmed runtime export defect.
