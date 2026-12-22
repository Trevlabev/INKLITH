# INKLITH

From first line to living art.

INKLITH Lite is GreenKappa Labs’ flagship creative application, prioritizing tattoo and body-art workflows in the browser and on tablets. The authenticated Lite service uses the existing Cloudflare Worker and gated canonical mirror. The separate historical document prototype remains research only; no Windows or premature Apple-native distribution is planned in this increment.

## Source layout
- [INKLITHLite](studio/vector-forge/README.md): browser studio, vector construction, material treatments, Body Studio, exports and Worker implementation.
- [Historical document foundation](studio/inklith/README.md): document architecture and shared interface.
- [Asset Core](studio/asset-core/README.md): reviewed tracked asset packs and provenance.

## Development
Node.js 22 recommended for baseline QA. From `studio/vector-forge`, run `node --test tests/*.test.mjs worker/*.test.mjs`, then `node --test ../inklith/document.test.mjs`. Build local static QA assets with `node worker/prepare.mjs`; this uses pinned npm packages and does not deploy. Serve the output only locally for development. The build script requires npm network access. Static previews do not verify authenticated generation. Do not run Wrangler deploy from this repository. Its default config now names an isolated, non-public staging target; this is not an authorized or provisioned deployment.

See [acquisition manifest](ACQUISITION-MANIFEST.md), [project state](PROJECT-STATE.md), [agent instructions](AGENTS.md), [deployment boundary](DEPLOYMENT.md), and the adopted [product-family decision](studio/vector-forge/PRODUCT-FAMILY.md). Original commit 10bb4375752b6c672645fe7e2875e7d82bd3a1a5, copied source baseline d2adcf1715c1e633d766780ad018d1271be201b2. Private artwork and research archives intentionally remain external.
