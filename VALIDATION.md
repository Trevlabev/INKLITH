# Validation ledger

## 2026-12-04 independent migration baseline
[Run 47428528315](https://github.com/Trevlabev/INKLITH/actions/runs/47428528315): acquisition, 413/413 Lite Node tests, 6/6 flagship tests, Worker bundle checks, 48 material audit cases, 40 artistic corpus cases, guided completion audit and desktop/phone/tablet Chromium workflows passed. WebKit skipped. No paid provider or physical device test. This validates the migrated baseline, not aesthetic superiority.

## 0.40.2 staging candidate
New tests and independent PSD artifact gate added to quality.yml. Current run must be checked before calling them passed. Existing ag-psd writer uses its own decoder, additional psd-tools (QA-only, pinned direct version, transitive versions not locked) checks actual files; artifact report is separate evidence. No production release, real Procreate or iPad validation yet. See studio/vector-forge/RELEASE_0_40_2.md.

## First 0.40.2 independent run
[Run 47431145628](https://github.com/Trevlabev/INKLITH/actions/runs/47431145628): 415/415 Lite Node tests and 6/6 flagship passed; material and artistic audits passed. New PSD fixtures were zero bytes due to QA serializer ArrayBuffer handling, causing independent decoder failure before browser workflow execution. Fixed in 0.40.3; do not treat this as physical Procreate evidence or a confirmed runtime export defect.

## 0.40.3 independent candidate
[Run 47431536757](https://github.com/Trevlabev/INKLITH/actions/runs/47431536757) completed successfully at f0ee5b5f1b73d716f447d1bfa111098303c51c81: 416/416 Lite Node tests, 6/6 flagship tests, build, existing browser workflows, 48 material render cases, 40 artistic cases, 20 role-finish cases, and 4 real PSD exports / 73 independently decoded layers. Independent layer alpha was exact; recomposite alpha error at most 1/255 and premultiplied error at most 2/255. The stored preview alpha was exact, and premultiplied error at most 1.976/255. Artifacts contain synthetic fixtures only, retained 30 days for role-finish/PSD. Physical Procreate, Safari and Apple Pencil remain untested. Tablet-specific Body Studio smoke test added subsequently; check its exact run before claiming success.

## Tablet gate first attempt
Run 47432742680 reached browser test; earlier regression and PSD gates passed. New test timed out on a hidden document-status node even though the DOM contained the expected ready message. Changed waits to attached status and explicit model-ready text; assert actual pointer hit target. This first failure did not exercise the intended pinch, placement or transforms. New run pending.

## 0.40.4 candidate
Fixed component batch edge chosen explicitly; fail on memory budget rather than silently rescale a batch. Added two production-size PSD audit documents (960×1200; 127 regions and 11-path original oracle study), independent numpy-accelerated checks, and rebuild apply/undo browser regression. Await exact new CI evidence.

## 0.40.4 independent run completed
[Run 47433486150](https://github.com/Trevlabev/INKLITH/actions/runs/47433486150) succeeded at 3e6efe4fec1f47835102d8e5f50e9e1c36399022: 416 Lite and 6 flagship tests, build, 48 material cases, 40 artistic cases, 20 role-finish cases, 6 PSD files/211 layers including both 960×1200 fixtures, existing browser workflows, explicit reconstruct/apply/undo, and dedicated tablet pinch/import/duplicate/independent inch sizing/rotation/layout export. Physical iPad/Procreate remains untested. Subsequent safety/test commit adds actual PSD range-download/budget refusal regression and staging configuration guard; check exact new CI outcome.


## 0.40.4 final safety and download gate
[Run 47434198443](https://github.com/Trevlabev/INKLITH/actions/runs/47434198443) passed at bf56d563e1b9a0f2db7a21a2da19ea7843f043ed: 417 Lite + 6 flagship tests, all artistic and PSD audits (211 layers), tablet acceptance, staging boundary and actual PSD batch download (matching 1000 px dimensions, 1500 px refusal, 750 px recovery).

## 0.40.5 candidate
Artist-guided elliptical path completion from two centered, perpendicular diameters in actual artboard coordinates; bounded extrapolation; behind-selected placement; optional strict visible-pixel preservation (768 px long edge). New unit and browser checks pending. No hidden-pixel recovery claim. No paid generation or deployment.
### 0.93.0 local candidate — 2026-12-22
Canonical parent eec5b7a7b1955bce3e43056afe9efd185e49473e. Exact locally modified source: 673/673 Lite and Worker Node tests, 6/6 flagship, existing pinned Worker package build passed. Actual Chromium 134 browser section-loft workflow passed (tablet, original artwork unchanged, regular butterfly, one ring, open cutout visual map, editable depth, real animated GLB track, project motion save); actual pigment inventory workflow passed including target-specific comparison, select-only nonmutation, explicit scoped fill and undo, local/cross-profile project recovery; convergence-navigation classic and experience desktop, portrait/landscape tablet, phone passed. Blender 4.3.2 imported the browser-exported native ring GLB, welded identical positions, verified Euler 0 and zero nonmanifold edges, rendered it independently. The coarse morphology is visibly faceted and unsupported topology is deliberately refused. No real ink/skin model, authenticated live app, physical device or founder acceptance claimed. Pending exact canonical/destination gate. Private evidence archive preserves original captures and exact patch.
