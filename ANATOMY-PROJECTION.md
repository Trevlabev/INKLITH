# Body Studio acceptance

Current Body Studio uses shared reference anatomical mesh, UV atlas and surface decals. Region selection focuses camera on intact anatomy. Physical dimensions are calibrated against configured body height; inspector exposes inches. Camera orbit/pan touch gesture applies to tablet as well as phone; unrelated pointer cancellations must not end another gesture. Reference mesh cache must distinguish actual mesh identity, not only count/region. Placement duplication uses independent image and identity. No anatomical measurement claim for arbitrary real bodies.

Dedicated tablet Chromium smoke test exercises real touch camera zoom, imported placement, independent duplication, width without aspect lock, rotation and saved layout. Verify its actual CI status before treating as accepted. Physical iPad Safari, pencil/touch separation, multiple regions and seam coverage are unresolved. Test real fit and actual dimensions before using as tattoo positioning authority.
