# PSD interoperability acceptance

Exports must preserve independently registered layer pixels, offsets, order and names; transparent RGB is not a meaningful visible-pixel comparison. Groups with opacity, masks, filters, class/style or blending may require conservative isolation rather than naive flattening of children. Existing exact appearance option remains an alternative when editability and appearance conflict.

Automated gate: write PSD with existing browser writer; decode with psd-tools (QA-only) independently, composite with Pillow, compare layer alpha and premultiplied RGB to registered sources and stored preview. CI run 47431536757 passed four synthetic 128x128 documents, 73 layers. Retained acceptance artifact inklith-psd-acceptance. No private artwork in CI.

Physical gate: unzip package in Files on iPad, import each PSD into Procreate, inspect canvas dimensions and layers, toggle and reorder layers, check clipped/transparent regions, compare against supplied PNG, save and reopen; record Procreate/iPadOS versions and failures. High layer count depends on canvas/device limits. A valid PSD does not establish physical importer behavior. Complex tattoo exports require their own acceptance test.


0.40.4 candidate: explicit component batch edge (750/1000/1250/1500 px); use same edge for all ranges of the same source document. Fixed batches fail rather than silently reduce resolution under memory pressure. Automatic mode retains existing adaptive sizing. New 960×1200 audit fixtures target 127 separate registered shapes and an 11-path original oracle illustration; results pending.