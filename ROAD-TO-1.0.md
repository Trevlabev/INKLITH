# INKLITH Road to 1.0 — M0/M1 candidate, 2026-12-10
AI interprets. INKLITH executes. The artist decides.

## Evidence
IK-BUG-001 53a13f7 and 687c973 passed canonical quality (48595900586 and 48597129386). Latest run reports 495 Lite and 6 flagship Node tests. Both production mirrors and optional WebKit skipped. Concurrent changes were landing page only then docs/CNAME (fc46b1b), preserved. Destination GreenKappa-Labs feature/vector-forge-studio 727fbe8 mirrors canonical 2718efc (0.42.17); run 48593687557 passed deploy-and-verify. Canonical live probe HTTPError; independent authenticated acceptance outstanding. Original failed artwork/provider response unavailable.
Private Glyph benchmark verified outside Git: 3 CRC-valid ZIPs, 106 registered layers, 107 objects, 259 tracks, 5977 keys, 21,042,909 decoded pixels including two artboards; exact artwork/manifest source hashes match v1 sidecar. Both masters H.264/AAC, 1080x1920, 30fps, 660 frames, 22s. Original renderer: Gaussian influence deformation, 36 moving landmarks + 12 fixed anchors, seeded water, retimed audio. Interchange uses 60 baked pose plates; prior independent browser renderer is not authenticated native acceptance. No private bytes copied into Git.

## IK-ADR-001 v1 — shared spatial primitives
Implemented candidate. Reuse existing affine matrix convention. transformedBounds is four-corner AABB, not exact contour/occlusion. boundsOverlapFraction uses smaller rectangle as denominator. Exact preflight validates immutable source IDs, selected scope and prior deletion; existing operation-specific construction remains. Motion registration overlap retains original crop-coordinate meaning. No identity migration.

## IK-ADR-002 v1 — bounded pin operation and motion anchor
Implemented candidate. Reuse Body Studio 3x3 piecewise-affine lattice, fold and boundary validation. spatial.move-pin v1 returns isolated candidate; caller owns placement authorization, allowed pins and history; retains existing gesture clamp/backtrack. Existing manual API delegates to registered operation. No general Director dispatcher yet. evaluateMotionAnchor v1 consumes compiled scene, exact object ID and local pixel point, returns world point, inherited visibility and opacity; arbitrary timestamp, no camera projection. No persisted changes; motion v1–5/document v2 unchanged. Mesh animation and new anchor UI pending.
Proposed motion v6 (not implemented): source-bound anchors and deformation tracks, explicit migration, strict fields, version gate, retiming, history, restoration, preview/export parity and bounded resources. Do not persist v6 until consumers are ready.

## Dependency backlog
| ID | Increment | Depends | Acceptance |
|---|---|---|---|
| M0-01 | Authenticated 0.42.17 and IK-BUG-001 review | release authority | live version, actual artwork/manual/provider acceptance |
| M0-02 | Private Glyph native import | M0-01 | playback, save/reopen, export and device evidence |
| M1-01 | Shared spatial, pin and anchor operations | baseline | synthetic tests and full CI |
| M1-02 | Semantic resolver and generic operation registry | M1-01 | ambiguity, provenance, selection, stale proposals, history, manual/Director parity |
| M1-03 | Scene v6 migration and anchor editing | M1-01 | v1–5 roundtrip, protected scope, timestamps |
| M2-01 | Editable deformation track and synthetic limb renderer | M1-03 | fold safety across intervals, preview/export parity |
| M2-02 | Actual Glyph forelimb articulation | M2-01, M0-02 | continuous editable motion |
| M2-A | Typography and deterministic geometry | M1-02 | transformed paths/text, font provenance |
| M3 | Events, jump, seeded attached water | M2-01 | scrub, seed, editable event sequence |
| M4 | Metamorphosis, curves, composition | M2-01, M3 | landmark correspondence without baked frames |
| M5 | Audio, 3D, rendering | M3, M4 | 22s portrait export, synchronized audio, decoded files |
| M6 | Integrated Directors and 1.0 qualification | all | real projects, migration, security, devices |

Gaps: durable semantic IDs between illustration and registered snapshots, text metadata, general operation registry, continuous deformation, event clips, effects, morphing, audio, 3D, device export. Extend existing affine tools, Paper precision geometry, Body Studio warp, annotations, source-bound scene, behaviors, camera, links and frame export. Kappa Motion stays independent until demonstrated reuse.
Qualification: new synthetic tests included in existing Node glob. No release marker, format change, dependencies, infrastructure, private assets or paid AI. Fresh full quality and actual artwork/device acceptance required. Roll back by reviewed forward revert, never reset main.

## SOI-01 — logical membership candidate (2026-12-10)
Flat exclusive membership on the SVG root independent of the DOM. Create, rename/reclassify, replace membership, select and remove through Layers / Artistic objects & roles; existing history, autosave and ID remapping retained. Deleted or ineligible source IDs pruned, empty groups removed. Legacy registered objects, material and Director scopes are independent; hierarchical logical relationships, automatic proposals and Motion interchange are deferred. No dependency, schema migration, release intent or private data committed. Private baseline runner: `studio/vector-forge/build/semantic-benchmark.py`; provide the verified acquisition ZIP as argument (optionally `--predictions` with a private JSON of case stems and disjoint source ordinal groups). Outputs aggregate metrics only, not application accuracy. Do not publish restricted corpus, annotation trees, per-case predictions or artist assets.

## SOI-02 — independent semantic hierarchy (2026-12-10)
SOI-01 browser gate 48617725790 failed after its undo/redo reset the selected region before the legacy registration test; restore that required precondition, not the app selection contract. SOI-02 adds explicitly upgraded registry v2 with nullable parentId, exclusive direct membership, aggregate descendant selection, empty containers only with children, maximum 32 levels, cycle/unknown-parent rejection, child promotion on parent removal, recursive empty-node pruning and unchanged v1 read/write for flat-only operations. Hierarchy actions are manual, local and undoable; no paint-order, native SVG or Director scope changes. Older builds do not understand v2: do not reopen hierarchy-bearing files there without an explicit conversion/backup. Private `build/semantic-hierarchy-audit.py` tests exact human-annotated subtree representation, not recognition. No dependency or release marker.

## SOI-03 — spatial evidence v1 (2026-12-10)
Bounded read-only anchor neighborhood uses existing affine/AABB primitives and original paint indices, direct logical ownership, normalized envelope gap, overlap, directional coverage/containment, centroid offset, size ratio and solid hex RGB similarity. 4096 source cap, 64 result cap, UI shows 16; deterministic ranking by normalized gap, overlap and paint distance, not semantic probability. Source adapter excludes generated, hidden, masked/clipped/filtered and unmeasurable elements. No inferred occlusion, exact contour contacts, symmetry or automatic grouping; no schema bump or new production dependencies. Source snapshot invalidates when selection/art/effects/project changes. Private `build/semantic-spatial-audit.py` uses existing research Playwright and local Chromium, pinned corpus, aggregate neighbor diagnostics only; CSS/class/unsupported ancestor cases excluded. SOI-02 run 48620030733 canceled by independent website commit 79d2b5e; verify successor quality. No release marker.
