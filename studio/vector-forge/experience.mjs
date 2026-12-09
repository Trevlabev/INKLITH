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
const pref="inklith.experience.preview.v1";
export function installExperience(doc=document){
 const $=id=>doc.getElementById(id),body=doc.body,legacy=doc.querySelector(".workspaces"),account=doc.querySelector(".account-pop");
 if(!legacy||!account||$("experience-bar"))return;
 const make=(tag,cls,text)=>{const el=doc.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el;};
 const button=(label,fn,cls="")=>{const el=make("button",cls,label);el.type="button";el.addEventListener("click",fn);return el;};
 const bar=make("nav","experience-bar");bar.id="experience-bar";bar.setAttribute("aria-label","Canvas-first studio");
 const menus=[];let openMenu=null;
 const closeMenus=(restore=false)=>{const prior=openMenu;for(const m of menus)m.open=false;openMenu=null;if(restore)prior?.querySelector("summary")?.focus();};
 function menu(id,label){
  const d=make("details","experience-menu");d.id=id;
  const s=make("summary","",label);const content=make("div","experience-pop");d.append(s,content);bar.append(d);menus.push(d);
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
 legacy.after(bar);
 const toggle=button("Try canvas-first interface",()=>{setEnabled(!body.classList.contains("experience"));try{localStorage.setItem(pref,body.classList.contains("experience")?"1":"0");}catch{}doc.querySelector(".account-menu")?.removeAttribute("open");});toggle.id="experience-toggle";account.append(toggle);
 function sync(){
  if(!body.classList.contains("experience"))return;
  const dest=currentDestination(body.dataset.activeWorkspace);modes.s.textContent=DESTINATIONS.find(d=>d.id===dest)?.label||"Export";
  for(const b of bar.querySelectorAll("[data-destination]"))b.setAttribute("aria-current",b.dataset.destination===dest?"page":"false");
  for(const b of bar.querySelectorAll("[data-command]")){const src=$(b.dataset.command);b.disabled=!src||src.disabled;b.setAttribute("aria-pressed",src?.getAttribute("aria-pressed")==="true"?"true":"false");}
  const active=["draw","brush","erase"].find(id=>$(id+"-mode")?.getAttribute("aria-pressed")==="true");
  const ids=active==="draw"?["pen-width",null,"pen-color"]:active?["brush-size","brush-opacity","brush-color"]:[null,null,null];
  fields.forEach(({l,i},n)=>{const src=ids[n]?$(ids[n]):null;l.hidden=!src;i.dataset.source=src?.id||"";if(src){if(i.type==="range"){i.min=src.min;i.max=src.max;i.step=src.step||"1";}if(doc.activeElement!==i)i.value=src.value;}});
  quick.hidden=!ids.some(Boolean);
  if(doc.activeElement!==range&&$("zoom"))range.value=$("zoom").value;
 }
 function setEnabled(enabled){
  body.classList.toggle("experience",enabled);bar.hidden=!enabled;toggle.textContent=enabled?"Return to classic interface":"Try canvas-first interface";
  if(enabled){if(currentDestination(body.dataset.activeWorkspace)==="illustrate")inspector(false);sync();}
  else{closeMenus();body.classList.remove("experience-view-controls");}
  window.dispatchEvent(new Event("resize"));
 }
 doc.addEventListener("pointerdown",e=>{if(openMenu&&!openMenu.contains(e.target))closeMenus();});
 doc.addEventListener("keydown",e=>{if(e.key==="Escape"&&openMenu){closeMenus(true);}});
 const observer=new MutationObserver(sync);observer.observe(body,{attributes:true,attributeFilter:["data-active-workspace","data-active-panel","class"]});
 for(const g of TOOL_GROUPS)for(const [,id] of g.items){const el=$(id);if(el)observer.observe(el,{attributes:true,attributeFilter:["aria-pressed","disabled"]});}
 for(const id of ["zoom","pen-width","pen-color","brush-size","brush-opacity","brush-color"])for(const event of ["input","change"])$(id)?.addEventListener(event,sync);
 for(const m of menus)m.addEventListener("toggle",sync);
 let enabled=false;try{enabled=localStorage.getItem(pref)==="1";}catch{}
 const query=new URLSearchParams(location.search).get("experience");if(query==="1"||query==="0")enabled=query==="1";
 setEnabled(enabled);
}
if(typeof document!=="undefined")installExperience();
