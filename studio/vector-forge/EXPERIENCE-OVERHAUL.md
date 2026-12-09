# INKLITH Lite — Experience overhaul, phase 1 candidate (2026-12-09)

Base: 14cdee7a582bf44618a2fa053698efa260ced5e9. Branch only; production and main remain unchanged.

Implemented an opt-in canvas-first shell using the existing Lite routing and commands. Enable with `?experience=1` or Settings → Try canvas-first interface. Settings → Return to classic interface disables it without reloading; `?experience=0` overrides the saved preference for a visit. The candidate is intentionally not default until browser and physical-device acceptance.

Gallery, Illustrate, Director and Body Studio are consolidated into a mode selector. Tools, Layers, Edit and View provide grouped command access; color and materials are exposed as contextual destinations without changing internal routes. The toolbar collapses the original chrome and opens existing inspectors only as needed. The quick draw/brush size, opacity (brush only) and ink controls write through to the existing controls. All legacy routes remain reachable. No data format, generation, authentication, renderer or export algorithm changed.

Known limits: legacy panels themselves still require redesign; color/material routing still uses original mode behavior; no actual Procreate-style free-floating layers or gesture enhancements in this pass; no Motion tab or new motion runtime. Tablet/phone browser checks are included, not yet observed. Physical devices, accessibility, full workflow parity in new shell and deployment remain release gates.

## Motion architecture decision
Keep KappaMotion independent (Trevlabev/Kappa-Motion). Start from existing motion ZIP interchange. Reserve stable object identifiers, transforms, pivots, groups, versioned optional motion state and an independent playback clock; do not modify document schema until compatibility and migration tests exist. Extract reusable deterministic animation logic rather than embed the complete KappaMotion UI. The future mode selector can accept Motion only when a functioning workspace exists. No integration or shared storage is claimed.

## Rollback
Switch to classic in Settings or use `?experience=0`. Branch can be abandoned without affecting main. No deployment authorized.

## Phase 2 — paint rail, ink and floating panels (2026-12-09)
Phase 1 CI passed: https://github.com/Trevlabev/INKLITH/actions/runs/48415209816 (WebKit and optional research skipped). The candidate now adds persistent direct size/opacity controls for supported vector and raster modes, HSV ink picker with native color input and swatches, left/right rail preference, live brush tip/grain/sample popover using original controls, and compact floating artwork inspector on desktop/tablet. Layer batch tools fold behind one disclosure; the classic fallback restores original DOM placement. Phone uses existing split/full controls and landscape rail adapts horizontally. No opacity is fabricated for contour drawing; erasers omit ink. Tests include RGB8 color round trips, source bindings, brush library restoration and representative browser flows. Phase 2 CI and physical device checks remain outstanding. No gesture, schema, generation or deployment changes.