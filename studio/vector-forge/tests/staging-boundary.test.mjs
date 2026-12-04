import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
test("canonical Lite Wrangler target is isolated and has no enabled public route",()=>{
 const t=readFileSync(new URL("../worker/wrangler.toml",import.meta.url),"utf8");
 assert.match(t,/^name = "inklith-lite-staging"$/m);
 assert.match(t,/^workers_dev = false$/m);assert.match(t,/^preview_urls = false$/m);
 assert.match(t,/^keep_vars = false$/m);
 assert.doesNotMatch(t,/vector-forge-private|^\s*(?:routes?|account_id|zone_id|script_name|environment|OPENAI_API_KEY|STUDIO_OWNER_PASSWORD|STUDIO_ARTIST_PASSWORD)\s*=/m);
 assert.doesNotMatch(t,/^\s*\[\s*env(?:\.|\s*\])/m);
 const bindingNames=[...t.matchAll(/^name = "([A-Z]+)"$/gm)].map(m=>m[1]);assert.deepEqual(bindingNames,["QUOTA","LIBRARY"]);
});
