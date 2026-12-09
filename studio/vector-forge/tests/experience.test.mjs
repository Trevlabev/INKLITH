import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {DESTINATIONS,TOOL_GROUPS,PANEL_GROUPS,currentDestination} from "../experience.mjs";
import {WORKSPACES} from "../workspace-routes.mjs";
const html=readFileSync(new URL("../index.html",import.meta.url),"utf8");
test("experience shell reaches all existing routes and illustration commands",()=>{
 const panels=new Set(PANEL_GROUPS.flatMap(g=>g.items.map(i=>i[1])).concat(DESTINATIONS.map(d=>d.panel)));
 assert.deepEqual([...panels].sort(),Object.values(WORKSPACES).flatMap(w=>w.panels).sort());
 for(const id of WORKSPACES.studio.tools){assert.ok(TOOL_GROUPS.some(g=>g.items.some(i=>i[1]===id)),id);assert.ok(html.includes('id="'+id+'"'),id);}
 assert.equal(currentDestination("color"),"illustrate");assert.equal(currentDestination("materials"),"illustrate");
 assert.ok(!DESTINATIONS.some(d=>d.id==="motion"));
});
test("candidate is packaged, explicit and reversible",()=>{
 const prepare=readFileSync(new URL("../worker/prepare.mjs",import.meta.url),"utf8");
 for(const f of ["experience.mjs","experience.css"]){assert.ok(html.includes(f));assert.ok(prepare.includes('"'+f+'"'));}
});
