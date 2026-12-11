// Transform is a sibling workspace in Motion Studio, with a separate two-source plan.
import {openMotionPackage} from "./motion-preview.mjs";
import {MOTION_MAX_BYTES} from "./motion-export.mjs";
import {validateTransformPlan} from "./motion-transform.mjs";
import {compileTransformRenderer,registeredBounds,containFit,TRANSFORM_DECODE_BUDGET} from "./motion-transform-render.mjs";
import {exportMotionAnimation,verifyExport} from "./motion-frame-export.mjs";
const $=id=>document.getElementById(id);
export function mountTransformWorkspace({currentFile=()=>null}={}){
 const stage=$("transform-preview"),panel=$("workspace-transform"),canvas=$("transform-canvas");
 let sessions=[null,null],names=["",""],plan=null,renderer=null,busy=false,raf=0,abort=null,dirty=false,selected=null,url=null,previous=null;
 const status=(msg,error=false)=>{$("transform-status").textContent=msg;$("transform-status").dataset.error=String(error);};
 const controls=()=>{for(const el of panel.querySelectorAll("input,button,select"))if(el.id!=="transform-cancel")el.disabled=busy;
  for(const el of panel.querySelectorAll(".transform-layer input")){const key=el.closest("#transform-target-layers")?"targetIds":"sourceIds";el.disabled=busy||(plan?.clips||[]).some(c=>c.id!==selected&&c[key].includes(el.value));}
  const ready=sessions.every(Boolean);for(const id of ["transform-add","transform-open-plan"])$(id).disabled=busy||!ready;
  for(const id of ["transform-save","transform-export","transform-play","transform-scrub","transform-undo"])$(id).disabled=busy||(id==="transform-undo"?!previous:!renderer);
  $("transform-current").disabled=busy||!currentFile();$("transform-cancel").hidden=!abort;
 };
 function stop(){if(raf)cancelAnimationFrame(raf);raf=0;$("transform-play").textContent="Play";}
 function clearOutput(){if(url)URL.revokeObjectURL(url);url=null;$("transform-download").hidden=true;$("transform-download").removeAttribute("href");}
 function paint(ms){if(!renderer)return;renderer.render(canvas,ms);$("transform-scrub").value=String(ms);$("transform-time").textContent=(ms/1000).toFixed(2)+" / "+(plan.durationMs/1000).toFixed(2)+" s";}
 function empty(){const ctx=canvas.getContext("2d");ctx.clearRect(0,0,canvas.width,canvas.height);$("transform-time").textContent="Add a component mapping";}
 function thumbnail(session,ids,width,height){
  const thumb=document.createElement("canvas");thumb.width=width;thumb.height=height;thumb.setAttribute("aria-hidden","true");
  const ctx=thumb.getContext("2d"),b=registeredBounds(session.initial(),ids),f=containFit(b,width-8,height-8);
  ctx.setTransform(f.scale,0,0,f.scale,4+f.x-b.x*f.scale,4+f.y-b.y*f.scale);session.drawRegistered(ctx,ids);
  return thumb;
 }
 function drawArtworkSummary(side){
  const host=$(side?"transform-target-summary":"transform-source-summary");host.replaceChildren();
  const session=sessions[side];if(!session)return;const s=session.initial(),ids=s.objects.map(o=>o.id),thumb=document.createElement("canvas");
  thumb.width=240;thumb.height=Math.max(48,Math.round(240*s.source.height/Math.max(s.source.width,s.source.height)));thumb.setAttribute("aria-label",side?"Destination artwork preview":"Source artwork preview");
  session.renderer(s).render(thumb,0);host.append(thumb);
 }
 function lists(){
  for(let side=0;side<2;side++){
   const host=$(side?"transform-target-layers":"transform-source-layers");host.replaceChildren();
   if(!sessions[side])continue;
   const key=side?"targetIds":"sourceIds",used=new Set((plan?.clips||[]).filter(c=>c.id!==selected).flatMap(c=>c[key]));
   const chosen=new Set(plan?.clips.find(c=>c.id===selected)?.[key]||[]);
   for(const o of sessions[side].initial().objects){
    const label=document.createElement("label"),input=document.createElement("input");label.className="transform-layer";input.type="checkbox";input.value=o.id;input.checked=chosen.has(o.id);input.disabled=busy||used.has(o.id);
    const thumb=thumbnail(sessions[side],[o.id],48,48);label.append(input,thumb,document.createTextNode(o.name+" · "+o.id));host.append(label);
   }
  }
  const list=$("transform-mappings");list.replaceChildren();
  for(const c of plan?.clips||[]){
   const row=document.createElement("div"),edit=document.createElement("button"),del=document.createElement("button");row.className="pair";edit.type=del.type="button";
   edit.textContent=c.id+" · "+c.sourceIds.length+"→"+c.targetIds.length+" · "+(c.startMs/1000)+"–"+(c.endMs/1000)+"s";edit.setAttribute("aria-pressed",String(selected===c.id));del.textContent="Remove";
   edit.onclick=()=>{selected=c.id;for(const [id,v] of Object.entries({"transform-start":c.startMs/1000,"transform-end":c.endMs/1000,"transform-arc-x":c.arc[0],"transform-arc-y":c.arc[1],"transform-rotation":c.rotation,"transform-ease":c.ease}))$(id).value=String(v);lists();};
   del.onclick=()=>{try{const next={...plan,clips:plan.clips.filter(x=>x.id!==c.id)};if(next.clips.length)install(next);else{previous=structuredClone(plan);renderer?.dispose();renderer=null;plan=next;dirty=true;selected=null;clearOutput();empty();lists();controls();status("Mapping removed.");}}catch(e){status(e.message,true);}};
   row.append(edit,del);list.append(row);
  }
  $("transform-add").textContent=selected?"Update mapping":"Add mapping";$("transform-source-name").textContent=names[0]||"No source";$("transform-target-name").textContent=names[1]||"No destination";
  controls();for(const el of panel.querySelectorAll(".transform-layer input")){const side=el.closest("#transform-target-layers")?1:0,key=side?"targetIds":"sourceIds";el.disabled=busy||(plan?.clips||[]).some(c=>c.id!==selected&&c[key].includes(el.value));}
 }
 function install(raw,{remember=true,clean=false}={}){
  const next=validateTransformPlan(raw,sessions[0].initial(),sessions[1].initial());
  const candidate=compileTransformRenderer(next,...sessions);
  stop();if(remember)previous=plan?structuredClone(plan):{...next,clips:[]};renderer?.dispose();renderer=candidate;plan=next;dirty=!clean;selected=null;clearOutput();
  const scale=Math.min(1,720/Math.max(renderer.width,renderer.height));canvas.width=Math.max(1,Math.round(renderer.width*scale));canvas.height=Math.max(1,Math.round(renderer.height*scale));
  $("transform-duration").value=String(plan.durationMs/1000);$("transform-scrub").max=String(plan.durationMs);paint(0);lists();status(plan.clips.length+" mapping(s) ready. Scrub or play to review.");
 }
 async function load(side,file){
  if(!file||busy)return;
  if(dirty&&!confirm("Replace Transform artwork and discard its unsaved mapping plan?"))return;
  stop();busy=true;controls();let candidate;
  try{
   if(file.size>MOTION_MAX_BYTES)throw Error("Artwork ZIP exceeds import budget.");
   const budget=TRANSFORM_DECODE_BUDGET-(sessions[1-side]?.decodedPixels||0);
   candidate=await openMotionPackage(new Uint8Array(await file.arrayBuffer()),{maxDecodePixels:budget});
   renderer?.dispose();renderer=null;plan=null;previous=null;selected=null;dirty=false;clearOutput();sessions[side]?.dispose();sessions[side]=candidate;candidate=null;names[side]=file.name;drawArtworkSummary(side);empty();status("Artwork verified. Select source and destination component groups.");
  }catch(e){status(e.message,true);}finally{candidate?.dispose();busy=false;lists();}
 }
 $("transform-source-file").onchange=e=>{const f=e.target.files[0];e.target.value="";load(0,f);};
 $("transform-target-file").onchange=e=>{const f=e.target.files[0];e.target.value="";load(1,f);};
 $("transform-current").onclick=()=>load(0,currentFile());
 $("transform-new").onclick=()=>{selected=null;lists();};
 $("transform-add").onclick=()=>{
  try{
   const ids=side=>[...$(side?"transform-target-layers":"transform-source-layers").querySelectorAll("input:checked")].map(e=>e.value);
   const ms=id=>Math.round(Number($(id).value)*1000),durationMs=ms("transform-duration");
   const prior=plan?.clips||[];let id=selected||"morph-"+(prior.length+1);while(!selected&&prior.some(c=>c.id===id))id+="x";
   const clip={id,sourceIds:ids(0),targetIds:ids(1),startMs:ms("transform-start"),endMs:ms("transform-end"),ease:$("transform-ease").value,arc:[Number($("transform-arc-x").value),Number($("transform-arc-y").value)],rotation:Number($("transform-rotation").value)};
   const clips=selected?prior.map(c=>c.id===selected?clip:c):[...prior,clip];
   install({format:"inklith.motion-transform",version:1,source:sessions[0].initial().source,target:sessions[1].initial().source,durationMs,fps:30,clips});
  }catch(e){status(e.message,true);}
 };
 $("transform-undo").onclick=()=>{if(!previous)return;try{const next=previous;if(!next.clips.length){stop();previous=plan?structuredClone(plan):null;plan=next;selected=null;renderer?.dispose();renderer=null;dirty=true;clearOutput();empty();lists();status("Mapping edit undone. Restore again to recover the last mapping.");}else install(next);}catch(e){status(e.message,true);}};
 $("transform-open-plan").onchange=async e=>{
  const f=e.target.files[0];e.target.value="";if(!f||busy)return;
  if(dirty&&!confirm("Replace unsaved Transform mappings?"))return;
  stop();busy=true;controls();
  try{if(f.size>2000000)throw Error("Plan exceeds byte budget.");install(JSON.parse(await f.text()),{remember:false,clean:true});previous=null;}
  catch(err){status(err.message,true);}finally{busy=false;controls();}
 };
 $("transform-save").onclick=()=>{if(!plan||!renderer)return;const u=URL.createObjectURL(new Blob([JSON.stringify(plan,null,2)],{type:"application/json"})),a=document.createElement("a");a.href=u;a.download="artwork.motion-transform.json";a.click();setTimeout(()=>URL.revokeObjectURL(u),60000);dirty=false;status("Plan saved. Keep both original artwork ZIPs.");};
 $("transform-scrub").oninput=()=>{stop();try{paint(Number($("transform-scrub").value));}catch(e){status(e.message,true);}};
 $("transform-play").onclick=()=>{if(!renderer||busy)return;if(raf){stop();return;}let from=Number($("transform-scrub").value);if(from>=plan.durationMs)from=0;const start=performance.now();$("transform-play").textContent="Pause";
  const tick=now=>{raf=0;try{const t=Math.min(plan.durationMs,from+now-start);paint(t);if(t<plan.durationMs&&!stage.hidden)raf=requestAnimationFrame(tick);else stop();}catch(e){stop();status(e.message,true);}};raf=requestAnimationFrame(tick);
 };
 $("transform-export").onclick=async()=>{
  if(!renderer||busy)return;stop();busy=true;abort=new AbortController();clearOutput();controls();
  try{
   const options={width:renderer.width,height:renderer.height,durationMs:plan.durationMs,format:$("transform-format").value,edge:Number($("transform-size").value),fps:30,background:$("transform-background").value,signal:abort.signal,onProgress:p=>status("Rendering "+Math.round(p*100)+"%…")};
   const result=await exportMotionAnimation(renderer,options);const verification=await verifyExport(result,renderer,plan.durationMs,options.background,abort.signal);
   url=URL.createObjectURL(result.blob);const link=$("transform-download");link.href=url;link.download="artwork-transform."+result.extension;link.hidden=false;status(verification.message);
  }catch(e){status("Export failed: "+e.message,true);}finally{abort=null;busy=false;lists();}
 };
 $("transform-cancel").onclick=()=>abort?.abort();
 document.addEventListener("motion-workspace-change",()=>{if(stage.hidden)stop();controls();});
 window.addEventListener("beforeunload",e=>{if(dirty){e.preventDefault();e.returnValue="";}});
 lists();empty();return {refresh:controls};
}
