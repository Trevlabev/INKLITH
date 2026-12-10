import test from "node:test";
import assert from "node:assert/strict";
import {validateComponentScope,assertComponentOperations,OBJECT_KINDS,ART_ROLES} from "../artistic-scene.mjs";
test("semantic metadata and bounded scopes",()=>{assert.ok(OBJECT_KINDS.includes("mask"));assert.ok(ART_ROLES.includes("occlusion"));assert.deepEqual(validateComponentScope(["vf-a","vf-b"]),["vf-a","vf-b"]);for(const scope of [[],["vf-a","vf-a"],["bad"],Array.from({length:49},(_,i)=>"vf-"+i),null])assert.throws(()=>validateComponentScope(scope));});
test("component operations allow only explicit paint and material targets",()=>{assert.doesNotThrow(()=>assertComponentOperations([{target:"vf-a",action:"fill"},{target:"vf-b",action:"material"}],["vf-a","vf-b"]));for(const o of [{target:"vf-c",action:"fill"},{target:"vf-a",action:"path"},{target:"vf-a",action:"move"},{target:"vf-a",action:"delete"},{target:"",action:"add_path"}])assert.throws(()=>assertComponentOperations([o],["vf-a","vf-b"]));});

import {decodeLogicalGroups,encodeLogicalGroups,reconcileLogicalGroups,changeLogicalGroup} from "../artistic-scene.mjs";
const empty=()=>decodeLogicalGroups(null),source=["vf-a","vf-b","vf-c","vf-d"];
const create=(s,id,name,members)=>changeLogicalGroup(s,{action:"create",id,name,kind:"anatomy",members},source);
test("logical membership: interleaved IDs, independent candidate, serialization and stable identity",()=>{
 const old=empty(),a=create(old,"soi-face","Face",["vf-a","vf-c"]),b=create(a,"soi-hand","Hand",["vf-b","vf-d"]);
 assert.deepEqual(old,empty());assert.deepEqual(a.groups[0].members,["vf-a","vf-c"]);assert.equal(b.groups.length,2);
 assert.deepEqual(decodeLogicalGroups(encodeLogicalGroups(b)),b);
 const renamed=changeLogicalGroup(b,{action:"update",id:"soi-face",name:"Face 2",kind:"mask",members:["vf-a","vf-c"]},source);
 assert.equal(renamed.groups[0].id,b.groups[0].id);assert.equal(b.groups[0].name,"Face");
 const removed=changeLogicalGroup(renamed,{action:"delete",id:"soi-hand"},source);assert.equal(removed.groups.length,1);assert.deepEqual(source,["vf-a","vf-b","vf-c","vf-d"]);
});
test("logical membership rejects duplicate, overlapping, unknown and protected source IDs",()=>{
 const a=create(empty(),"soi-face","Face",["vf-a","vf-c"]);
 for(const members of [["vf-a"],["vf-b","vf-b"],["vf-missing"],[],["vf-protected"]])assert.throws(()=>create(a,"soi-other","Other",members));
 assert.throws(()=>create(a,"soi-face","Duplicate ID",["vf-b"]));assert.throws(()=>decodeLogicalGroups('{"version":2,"groups":[]}'));
 assert.throws(()=>decodeLogicalGroups('{"version":1,"groups":[],"extra":1}'));assert.throws(()=>decodeLogicalGroups(" ".repeat(180001)));assert.equal(a.groups.length,1);
});
test("logical membership reconciles import IDs and deletion",()=>{
 const a=create(create(empty(),"soi-face","Face",["vf-a","vf-c"]),"soi-hand","Hand",["vf-b"]);
 assert.deepEqual(reconcileLogicalGroups(a,["vf-new"],new Map([["vf-a","vf-new"],["vf-c","vf-gone"]])),{version:1,groups:[{id:"soi-face",name:"Face",kind:"anatomy",members:["vf-new"]}]});
 assert.deepEqual(a.groups[0].members,["vf-a","vf-c"]);
});
