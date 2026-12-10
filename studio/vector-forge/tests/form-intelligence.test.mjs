import test from "node:test";
import assert from "node:assert/strict";
import {validateFormInput,validateFormProposal,buildFormRequest,readFormResponse,applyFormOrganization} from "../artwork-intelligence.mjs";
const input={layers:[{id:"a",name:"Layer 1",number:1,bounds:[1,2,10,20]},{id:"b",name:"Layer 2",number:2,bounds:[1,2,10,20]}],image:"data:image/jpeg;base64,AAAA"};
const proposal={layers:[{id:"a",subject:"Dragon",component:"Wing",function:"Base",role:"structural",note:"Visible wing."},{id:"b",subject:"Dragon",component:"Wing",function:"Shadow",role:"accent",note:"Same wing."}]};
test("strict source scope and structured provider request",()=>{
 const b=validateFormInput(input),r=buildFormRequest(b,{OPENAI_MODEL:"test"});
 assert.equal(r.model,"test");assert.equal(r.store,false);assert.equal(r.input[1].content[1].image_url,input.image);
 assert.throws(()=>validateFormInput({...input,image:"https://example.com"}));
 assert.throws(()=>validateFormInput({...input,layers:[input.layers[0],input.layers[0]]}));
 assert.throws(()=>validateFormProposal({layers:[proposal.layers[0],proposal.layers[0]]},b));
 assert.throws(()=>validateFormProposal({layers:[proposal.layers[0],{...proposal.layers[1],id:"outside"}]},b));
 assert.throws(()=>validateFormProposal({layers:[proposal.layers[0],{...proposal.layers[1],component:""}]},b));
 assert.deepEqual(readFormResponse({status:"completed",output:[{type:"message",content:[{type:"output_text",text:JSON.stringify(proposal)}]}]},b),proposal);
 assert.throws(()=>readFormResponse({status:"incomplete"},b));
});
test("selected classifications preserve source geometry, tracks, stack and protection",()=>{
 const raw={version:1,source:{width:50,height:50},objects:[{id:"a",kind:"layer",name:"Layer 1",origin:[1,2],asset:{png:"a.png"},parentId:null},{id:"b",kind:"layer",name:"Layer 2",origin:[1,2],asset:{png:"b.png"},parentId:null}],tracks:[{objectId:"a",channel:"x"}],artwork:{version:1,layers:[{id:"a",role:"unknown",policy:"static",family:""}]}};
 const original=structuredClone(raw),next=applyFormOrganization(raw,proposal.layers);
 assert.deepEqual(raw,original);assert.deepEqual(next.source,raw.source);assert.deepEqual(next.tracks,raw.tracks);
 assert.deepEqual(next.objects.map(({name,...o})=>o),raw.objects.map(({name,...o})=>o));
 assert.equal(next.objects[0].name,"Dragon / Wing — Base");
 assert.equal(next.artwork.layers[0].policy,"static");assert.equal(next.artwork.layers[1].family,"Dragon / Wing");
 assert.throws(()=>applyFormOrganization(raw,[{...proposal.layers[0],id:"missing"}]));
 assert.throws(()=>applyFormOrganization(raw,[proposal.layers[0],proposal.layers[0]]));
});
