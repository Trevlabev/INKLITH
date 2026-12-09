// Canvas-first experience candidate. All edits use the existing Lite command handlers.
export const DESTINATIONS=Object.freeze([
 {id:"gallery",label:"Gallery",panel:"project"},
 {id:"illustrate",label:"Illustrate",panel:"layers"},
 {id:"director",label:"Director",panel:"ai"},
 {id:"body",label:"Body Studio",panel:"body3d"}
]);
// Motion is intentionally not exposed before an integrated engine exists.
export const TOOL_GROUPS=Object.freeze([
 {label:"Select & transform",items:[["Select","select-mode"],["Transform","move-mode"],["Edit nodes","nodes-mode"]]},
 {label:"Draw & paint",items:[["Draw contour","draw-mode"],["Textured brush","brush-mode"],["Erase brush","erase-mode"],["Pixel paint","raster-paint-mode"],["Pixel erase","raster-erase-mode"],["Width sculpt","sculpt-mode"]]},
 {label:"Construct & navigate",items:[["Add shape","add-shape"],["Pan canvas","pan-mode"]]}
]);
export const PANEL_GROUPS=Object.freeze([
 {label:"Artwork",items:[["Layers & objects","layers"],["Brush library","brush"],["Color","color"],["Materials","styles"],["Linework","linework"],["Geometry","geometry"],["Trace image","trace"],["Assets","assets"]]},
 {label:"Projects & placement",items:[["Local gallery","project"],["Shared library","shared"],["Anatomy","body3d"],["Photo mockup","placement"]]},
 {label:"Prepare & export",items:[["Export formats","export"],["Print size","print"],["Tattoo preflight","preflight"]]}
]);
export function currentDestination(workspace){
 return ({library:"gallery",studio:"illustrate",color:"illustrate",materials:"illustrate",ai:"director",body:"body",production:"export"})[workspace]||"illustrate";
}
// Shared source-control mappings: raster and textured paint use the same brush settings.
export const PAINT_FIELDS=Object.freeze({
 draw:["pen-width",null,"pen-color"],
 brush:["brush-size","brush-opacity","brush-color"],
 erase:["brush-size","brush-opacity",null],
 "raster-paint":["brush-size","brush-opacity","brush-color"],
 "raster-erase":["brush-size","brush-opacity",null]
});
export function hexToHSV(hex){
 if(!/^#[0-9a-f]{6}$/i.test(hex))throw Error("Invalid ink color");
 const [r,g,b]=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255),max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min;
 let h=0;if(d)h=max===r?(g-b)/d:max===g?(b-r)/d+2:(r-g)/d+4;
 return [((h*60)%360+360)%360,max?d/max:0,max];
}
export function hsvToHex(h,s,v){
 if(![h,s,v].every(Number.isFinite))throw Error("Invalid ink coordinates");
 h=((h%360)+360)%360;s=Math.max(0,Math.min(1,s));v=Math.max(0,Math.min(1,v));
 const c=v*s,x=c*(1-Math.abs(h/60%2-1)),m=v-c;
 const rgb=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];
 return "#"+rgb.map(n=>Math.round((n+m)*255).toString(16).padStart(2,"0")).join("");
}
const pref="inklith.experience.preview.v1";
export function installExperience(doc=document){
 const $=id=>doc.getElementById(id),body=doc.body,legacy=doc.querySelector(".workspaces"),account=doc.querySelector(".account-pop");
 if(!legacy||!account||$("experience-bar"))return;
 const make=(tag,cls,text)=>{const el=doc.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el;};
 const button=(label,fn,cls="")=>{const el=make("button",cls,label);el.type="button";el.addEventListener("click",fn);return el;};
 const bar=make("nav","experience-bar");bar.id="experience-bar";bar.setAttribute("aria-label","Canvas-first studio");
 const menus=[];let openMenu=null;
 const closeMenus=(restore=false)=>{const prior=openMenu;for(const m of menus)m.open=false;openMenu=null;if(restore)prior?.querySelector("summary")?.focus();};
 function menu(id,label,parent=bar){
  const d=make("details","experience-menu");d.id=id;
  const s=make("summary","",label);const content=make("div","experience-pop");d.append(s,content);parent.append(d);menus.push(d);
  d.addEventListener("toggle",()=>{if(d.open){for(const other of menus)if(other!==d)other.open=false;openMenu=d;}else if(openMenu===d)openMenu=null;});
  return {d,s,content};
 }
 const phone=()=>matchMedia("(max-width:600px)").matches,compact=()=>matchMedia("(max-width:900px)").matches;
 function inspector(show,full=false){
  if(phone()){doc.querySelector('#phone-sheet [data-sheet="'+(show?(full?"controls":"split"):"canvas")+'"]')?.click();return;}
  if(compact()){if(body.classList.contains("mobile-controls-closed")===show)$("mobile-controls")?.click();return;}
  if(body.classList.contains("focus"))$("focus-mode")?.click();
  if(body.classList.contains("inspector-collapsed")===show)$("inspector-toggle")?.click();
 }
 function route(panel,show=true,full=false){
  closeMenus();const tab=doc.querySelector('.tabs button[data-tab="'+panel+'"]');
  if(!tab)return;tab.click();inspector(show,full);
 }
 function invoke(id){
  const source=$(id);if(!source||source.disabled)return false;source.click();return true;
 }
 function tool(id){
  closeMenus();
  if(body.dataset.activeWorkspace!=="studio")route("layers",false);
  if(invoke(id))inspector(false);
 }
 const modes=menu("experience-mode","Illustrate");
 for(const dest of DESTINATIONS){const b=button(dest.label,()=>route(dest.panel,dest.id!=="illustrate",dest.id==="director"),"experience-choice");b.dataset.destination=dest.id;modes.content.append(b);}
 const tools=menu("experience-tools","Tools");
 for(const g of TOOL_GROUPS){tools.content.append(make("h3","",g.label));for(const [label,id] of g.items){const b=button(label,()=>tool(id),"experience-choice");b.dataset.command=id;tools.content.append(b);}}
 const layers=button("Layers",()=>{if(body.dataset.activePanel==="layers"&&!body.classList.contains("inspector-collapsed")&&!body.classList.contains("mobile-controls-closed")&&!body.classList.contains("focus"))inspector(false);else route("layers");},"experience-direct");layers.id="experience-layers";bar.append(layers);
 const edit=menu("experience-edit","Edit");
 for(const g of PANEL_GROUPS){edit.content.append(make("h3","",g.label));for(const [label,panel] of g.items){const b=button(label,()=>route(panel,true,["export","print","preflight"].includes(panel)),"experience-choice");b.dataset.panelTarget=panel;edit.content.append(b);}}
 const view=menu("experience-view","View");
 view.content.append(button("Fit artwork",()=>{invoke("fit");closeMenus();}),button("Rotate view left",()=>{invoke("rotate-left");closeMenus();}),button("Rotate view right",()=>{invoke("rotate-right");closeMenus();}),button("Reset rotation",()=>{invoke("rotate-reset");closeMenus();}),button("Canvas only",()=>{inspector(false);body.classList.remove("experience-view-controls");closeMenus();}),button("Show current controls",()=>{inspector(true);closeMenus();}),button("All canvas settings",()=>{body.classList.toggle("experience-view-controls");closeMenus();}));
 const zoom=make("label","","Zoom");const range=make("input");range.type="range";range.min="50";range.max="400";range.step=$("zoom")?.step||"1";range.setAttribute("aria-label","Canvas zoom");range.addEventListener("input",()=>{const src=$("zoom");if(src){src.value=range.value;src.dispatchEvent(new Event("input",{bubbles:true}));}});zoom.append(range);view.content.append(zoom);
 view.content.append(button("Save local",()=>{invoke("save");closeMenus();}),button("Export",()=>route("export",true,true)));
 const quick=make("div","experience-quick");quick.id="experience-quick";
 const fields=[["Size","range"],["Opacity","range"],["Ink","color"]].map(([label,type])=>{const l=make("label","experience-field",label),i=make("input");i.type=type;i.setAttribute("aria-label",label);l.append(i);quick.append(l);i.addEventListener("input",()=>{const src=$(i.dataset.source);if(!src)return;src.value=i.value;src.dispatchEvent(new Event("input",{bubbles:true}));});i.addEventListener("change",()=>{const src=$(i.dataset.source);if(src){src.value=i.value;src.dispatchEvent(new Event("change",{bubbles:true}));}});return {l,i};});
 tools.content.prepend(quick);
 // Persistent paint controls use the canonical inputs, never a second artwork state.
 const rail=make("aside","experience-paint-rail");rail.id="experience-paint-rail";rail.setAttribute("aria-label","Quick paint controls");rail.hidden=true;
 const railFields=[["Size","Size"],["Opacity","Opacity"]].map(([name,label])=>{
  const l=make("label","experience-rail-field",label),i=make("input"),out=make("output");
  i.type="range";i.setAttribute("aria-label","Quick "+name.toLowerCase());l.append(i,out);rail.append(l);
  for(const event of ["input","change"])i.addEventListener(event,()=>{const src=$(i.dataset.source);if(src){src.value=i.value;src.dispatchEvent(new Event(event,{bubbles:true}));out.textContent=i.value+(name==="Opacity"?"%":"");}});
  return {l,i,out};
 });
 const ink=menu("experience-ink","Ink",rail);ink.s.setAttribute("aria-label","Ink color");
 const swatch=make("span","experience-ink-swatch");ink.s.prepend(swatch);
 const inkLabel=make("span","experience-ink-label","Ink");ink.s.replaceChildren(swatch,inkLabel);
 const colorPreview=make("div","experience-color-preview");
 const sv=make("div","experience-sv");sv.setAttribute("aria-hidden","true");const dot=make("span","experience-sv-dot");sv.append(dot);
 const hue=make("input","experience-hue");hue.type="range";hue.min="0";hue.max="359.99";hue.step=".01";hue.setAttribute("aria-label","Ink hue");
 const saturation=make("input"),value=make("input");for(const [el,label] of [[saturation,"Ink saturation"],[value,"Ink brightness"]]){el.type="range";el.min="0";el.max="100";el.step=".1";el.setAttribute("aria-label",label);}
 const nativeColor=make("input");nativeColor.type="color";nativeColor.setAttribute("aria-label","Exact ink color");
 const hex=make("output","experience-hex");colorPreview.append(nativeColor,hex);
 const labeled=(label,el)=>{const l=make("label","experience-field",label);l.append(el);return l;};
 ink.content.append(make("h3","","Ink color"),sv,labeled("Hue",hue),labeled("Saturation",saturation),labeled("Brightness",value),colorPreview);
 const palette=make("div","experience-swatches");for(const c of ["#16151d","#f3efe8","#32b9af","#8756c9","#f26c48","#ca9c54","#536d55","#ffffff"]){const b=button("",()=>setInk(c));b.style.backgroundColor=c;b.setAttribute("aria-label","Ink "+c);palette.append(b);}ink.content.append(palette,button("Advanced color & palettes",()=>route("color")));
 let inkSource=null,inkHSV=[0,0,0],lastInk=null;
 function renderInk(){
  const [h,s,v]=inkHSV,c=hsvToHex(h,s,v);swatch.style.backgroundColor=c;sv.style.setProperty("--ink-hue","hsl("+h+" 100% 50%)");dot.style.left=(s*100)+"%";dot.style.top=((1-v)*100)+"%";hue.value=h;saturation.value=s*100;value.value=v*100;nativeColor.value=c;hex.textContent=c.toUpperCase();
 }
 function setInk(c,coordinates=null){
  const src=inkSource&&$(inkSource);if(!src)return;
  inkHSV=coordinates||hexToHSV(c);lastInk=c;src.value=c;renderInk();
  src.dispatchEvent(new Event("input",{bubbles:true}));src.dispatchEvent(new Event("change",{bubbles:true}));
 }
 function adjustInk(){const coords=[Number(hue.value),Number(saturation.value)/100,Number(value.value)/100];setInk(hsvToHex(...coords),coords);}
 for(const el of [hue,saturation,value])el.addEventListener("input",adjustInk);
 nativeColor.addEventListener("input",()=>setInk(nativeColor.value));
 let colorPointer=null;
 function pointInk(e){const rect=sv.getBoundingClientRect();if(!rect.width||!rect.height)return;const clamp=n=>Math.max(0,Math.min(1,n)),coords=[inkHSV[0],clamp((e.clientX-rect.left)/rect.width),1-clamp((e.clientY-rect.top)/rect.height)];setInk(hsvToHex(...coords),coords);}
 sv.addEventListener("pointerdown",e=>{if(e.button!==0||colorPointer!==null)return;colorPointer=e.pointerId;sv.setPointerCapture(e.pointerId);pointInk(e);});
 sv.addEventListener("pointermove",e=>{if(e.pointerId===colorPointer)pointInk(e);});
 for(const event of ["pointerup","pointercancel","lostpointercapture"])sv.addEventListener(event,e=>{if(e.pointerId===colorPointer)colorPointer=null;});
 // The library temporarily hosts the actual tip, grain and preview nodes.
 // This preserves asset selection, canvas rendering and every existing handler.
 const library=menu("experience-brush-library","Brushes",rail),brushHost=make("div","experience-brush-host");library.content.append(make("h3","","Brush library"),brushHost,button("Full brush settings",()=>route("brush")));
 const brushNodes=[$("asset-pen-tip")?.closest("label"),$("asset-pen-grain")?.closest("label"),$("brush-sample")?.closest(".brush-sample-wrap"),$("brush-tip-info")].filter(Boolean).map(node=>({node,marker:doc.createComment("brush library origin")}));
 for(const item of brushNodes)item.node.before(item.marker);
 function syncBrushLibrary(){for(const {node,marker} of brushNodes){if(library.d.open&&body.classList.contains("experience"))brushHost.append(node);else if(marker.nextSibling!==node)marker.after(node);}}
 library.d.addEventListener("toggle",syncBrushLibrary);
 doc.querySelector(".workspace").append(rail);
 // Progressive disclosure for layer operations; existing controls retain IDs and handlers.
 const layerPanel=doc.querySelector('[data-panel="layers"]'),batchHeading=[...layerPanel.children].find(el=>el.tagName==="H3"&&el.textContent==="Batch selection"),batchEnd=$("layer-geometry");
 const batch=make("details","experience-layer-batch"),batchSummary=make("summary","","Group & move multiple layers");batch.append(batchSummary);
 let batchNodes=[];
 function foldBatch(enabled){
  if(!batchHeading||!batchEnd)return;
  if(enabled&&!batch.isConnected){batchNodes=[];for(let el=batchHeading;el&&el!==batchEnd;el=el.nextElementSibling)batchNodes.push(el);batchHeading.before(batch);batch.append(...batchNodes);batch.open=false;}
  else if(!enabled&&batch.isConnected){batch.before(...batchNodes);batch.remove();}
 }
 const leftHand=button("Move paint controls to right",()=>{const right=!body.classList.contains("experience-rail-right");body.classList.toggle("experience-rail-right",right);leftHand.textContent=right?"Move paint controls to left":"Move paint controls to right";try{localStorage.setItem("inklith.experience.railSide",right?"right":"left");}catch{}});
 view.content.append(leftHand);
 try{if(localStorage.getItem("inklith.experience.railSide")==="right"){body.classList.add("experience-rail-right");leftHand.textContent="Move paint controls to left";}}catch{}
 legacy.after(bar);
 const toggle=button("Try canvas-first interface",()=>{setEnabled(!body.classList.contains("experience"));try{localStorage.setItem(pref,body.classList.contains("experience")?"1":"0");}catch{}doc.querySelector(".account-menu")?.removeAttribute("open");});toggle.id="experience-toggle";account.append(toggle);
 function sync(){
  if(!body.classList.contains("experience"))return;
  const dest=currentDestination(body.dataset.activeWorkspace);modes.s.textContent=DESTINATIONS.find(d=>d.id===dest)?.label||"Export";
  for(const b of bar.querySelectorAll("[data-destination]"))b.setAttribute("aria-current",b.dataset.destination===dest?"page":"false");
  for(const b of bar.querySelectorAll("[data-command]")){const src=$(b.dataset.command);b.disabled=!src||src.disabled;b.setAttribute("aria-pressed",src?.getAttribute("aria-pressed")==="true"?"true":"false");}
  const active=Object.keys(PAINT_FIELDS).find(id=>$(id+"-mode")?.getAttribute("aria-pressed")==="true");
  const ids=dest==="illustrate"&&!body.classList.contains("task-workspace")?(PAINT_FIELDS[active]||[null,null,null]):[null,null,null];
  fields.forEach(({l,i},n)=>{const src=ids[n]?$(ids[n]):null;l.hidden=!src;i.dataset.source=src?.id||"";if(src){if(i.type==="range"){i.min=src.min;i.max=src.max;i.step=src.step||"1";}if(doc.activeElement!==i)i.value=src.value;}});
  quick.hidden=!ids.some(Boolean);
  rail.hidden=!ids.some(Boolean);
  railFields.forEach(({l,i,out},n)=>{const src=ids[n]?$(ids[n]):null;l.hidden=!src;i.dataset.source=src?.id||"";if(src){i.min=src.min;i.max=src.max;i.step=src.step||"1";if(doc.activeElement!==i)i.value=src.value;out.textContent=i.value+(n===1?"%":"");}});
  const nextInk=ids[2];ink.d.hidden=!nextInk;library.d.hidden=!active||active==="draw";
  if(inkSource!==nextInk||lastInk!==$(nextInk)?.value){inkSource=nextInk;lastInk=nextInk?$(nextInk).value:null;if(lastInk)inkHSV=hexToHSV(lastInk);renderInk();}
  if(rail.hidden){ink.d.open=false;library.d.open=false;}
  layers.setAttribute("aria-expanded",String(body.dataset.activePanel==="layers"&&!body.classList.contains("inspector-collapsed")&&!body.classList.contains("mobile-controls-closed")&&!body.classList.contains("focus")));
  if(doc.activeElement!==range&&$("zoom"))range.value=$("zoom").value;
 }
 function setEnabled(enabled){
  body.classList.toggle("experience",enabled);bar.hidden=!enabled;toggle.textContent=enabled?"Return to classic interface":"Try canvas-first interface";
  foldBatch(enabled);
  if(enabled){if(currentDestination(body.dataset.activeWorkspace)==="illustrate")inspector(false);sync();}
  else{closeMenus();syncBrushLibrary();rail.hidden=true;body.classList.remove("experience-view-controls");}
  window.dispatchEvent(new Event("resize"));
 }
 doc.addEventListener("pointerdown",e=>{if(openMenu&&!openMenu.contains(e.target))closeMenus();});
 doc.addEventListener("keydown",e=>{if(e.key==="Escape"&&openMenu){closeMenus(true);}});
 const observer=new MutationObserver(sync);observer.observe(body,{attributes:true,attributeFilter:["data-active-workspace","data-active-panel","class"]});
 for(const g of TOOL_GROUPS)for(const [,id] of g.items){const el=$(id);if(el)observer.observe(el,{attributes:true,attributeFilter:["aria-pressed","disabled"]});}
 for(const id of ["zoom","pen-width","pen-color","brush-size","brush-opacity","brush-color"])for(const event of ["input","change"])$(id)?.addEventListener(event,sync);
 for(const m of menus)m.addEventListener("toggle",sync);
 // A compact overlay must not conceal the source controls on viewport change.
 for(const query of ["(max-width:600px)","(max-width:900px)"])matchMedia(query).addEventListener?.("change",()=>{if(body.classList.contains("experience")){closeMenus();if(currentDestination(body.dataset.activeWorkspace)==="illustrate")inspector(false);sync();}});
 let enabled=false;try{enabled=localStorage.getItem(pref)==="1";}catch{}
 const query=new URLSearchParams(location.search).get("experience");if(query==="1"||query==="0")enabled=query==="1";
 setEnabled(enabled);
}
if(typeof document!=="undefined")installExperience();
