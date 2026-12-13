import assert from "node:assert/strict";
export async function verifySemanticFill(page){
 const result=await page.evaluate(async()=>{
  const {measureSemanticSources,analyzeSemanticNeighborhood,measureSemanticFillEvidence}=await import("./transform-tools.mjs");
  // Same-envelope disjoint triangles, transformed nested rectangles, unsupported gradient and clipped source.
  const markup='<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><defs><linearGradient id="gradient"><stop stop-color="#ffffff"/></linearGradient><clipPath id="clip"><rect width="100" height="100"/></clipPath></defs><path id="vf-a" d="M0 0H16L0 16Z" fill="#aa4444"/><path id="vf-b" d="M16 16H1L16 1Z" fill="#aa4444"/><g transform="translate(80 20) rotate(90)"><rect id="vf-c" width="16" height="16" fill="#aa4444"/><rect id="vf-d" x="4" y="4" width="8" height="8" fill="#aa4444"/></g><rect id="vf-e" width="16" height="16" fill="url(#gradient)"/><rect id="vf-f" width="16" height="16" clip-path="url(#clip)" fill="#aa4444"/></svg>';
  const host=document.createElementNS("http://www.w3.org/2000/svg","svg");host.setAttribute("width","1");host.setAttribute("height","1");host.style.cssText="position:fixed;left:-10000px;top:-10000px;visibility:hidden;pointer-events:none";
  const source=document.importNode(new DOMParser().parseFromString(markup,"image/svg+xml").documentElement,true);host.append(source);document.body.append(host);
  try{
   const before=source.outerHTML,els=[...source.querySelectorAll('[id^="vf-"]')],measured=measureSemanticSources(source,els);
   const inspect=id=>measureSemanticFillEvidence(source,els,analyzeSemanticNeighborhood(measured.records,id));
   const first=inspect("vf-a"),second=inspect("vf-c");
   return {first,second,excluded:measured.excluded,unchanged:source.outerHTML===before};
  }finally{host.remove();}
 });
 assert.equal(result.unchanged,true);
 assert.deepEqual(result.excluded,[{id:"vf-f",reason:"clipped-masked-filtered"}]);
 const disjoint=result.first.find(x=>x.id==="vf-b");assert.ok(disjoint.anchor.inside>0&&disjoint.neighbor.inside>0);
 assert.equal(disjoint.anchor.shared,0);assert.equal(disjoint.neighbor.shared,0);
 const nested=result.second.find(x=>x.id==="vf-d");assert.equal(nested.anchor.coverage,.25);assert.equal(nested.neighbor.coverage,1);
 assert.match(result.first.find(x=>x.id==="vf-e").reason,/non-solid/);
 console.log("CI-03A transformed source-fill evidence: disjoint contours, directional containment, unsupported fills and clipped exclusion; SVG unchanged.");
}
