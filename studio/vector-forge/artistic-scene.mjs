// Semantic identity is embedded in native SVG; no parallel project format.
export const OBJECT_KINDS=Object.freeze(["character","anatomy","mask","armor","fabric","accessory","ornament","effect","background","other"]);
export const ART_ROLES=Object.freeze(["base","plane","shadow","occlusion","highlight","contour","detail","texture","other"]);
export const COMPONENT_ACTIONS=Object.freeze(["fill","stroke","gradient","ramp","material","clear_material"]);
export function validateComponentScope(ids){
 if(!Array.isArray(ids)||ids.length<1||ids.length>48||ids.some(id=>typeof id!=="string"||!/^vf-[\w-]{1,150}$/.test(id))||new Set(ids).size!==ids.length)throw Error("Invalid semantic component scope (1–48 unique regions).");
 return [...ids];
}
export function assertComponentOperations(operations,scope){
 const allowed=new Set(validateComponentScope(scope));
 if(!Array.isArray(operations)||operations.some(o=>!o||!allowed.has(o.target)||!COMPONENT_ACTIONS.includes(o.action)))throw Error("Proposal exceeds component scope or changes structural geometry.");
}

// SOI-01: flat logical membership independent of SVG hierarchy and paint order.
export const LOGICAL_GROUP_ATTR="data-vf-logical-groups";
const logicalId=id=>typeof id==="string"&&/^soi-[\w-]{1,100}$/.test(id);
const regionId=id=>typeof id==="string"&&/^vf-[\w-]{1,150}$/.test(id);
export function validateLogicalGroups(raw){
 if(!raw||typeof raw!=="object"||Array.isArray(raw)||Object.keys(raw).sort().join(",")!=="groups,version"||raw.version!==1||!Array.isArray(raw.groups)||raw.groups.length>256)throw Error("Invalid logical object registry.");
 const groups=[],ids=new Set(),members=new Set();
 for(const g of raw.groups){
  if(!g||typeof g!=="object"||Array.isArray(g)||Object.keys(g).sort().join(",")!=="id,kind,members,name"||!logicalId(g.id)||ids.has(g.id)||typeof g.name!=="string"||!g.name.trim()||g.name.length>80||/[\u0000-\u001f\u007f]/.test(g.name)||!OBJECT_KINDS.includes(g.kind)||!Array.isArray(g.members)||!g.members.length||g.members.length>4096)throw Error("Invalid logical object.");
  ids.add(g.id);
  for(const id of g.members){if(!regionId(id)||members.has(id)||members.size>=4096)throw Error("Logical objects require unique source regions; maximum 4096 memberships.");members.add(id);}
  groups.push({id:g.id,name:g.name.trim(),kind:g.kind,members:[...g.members]});
 }
 return {version:1,groups};
}
export function decodeLogicalGroups(value){
 if(value==null)return {version:1,groups:[]};
 if(typeof value!=="string"||value.length>180000)throw Error("Logical object metadata exceeds limit.");
 return validateLogicalGroups(JSON.parse(value));
}
export function encodeLogicalGroups(value){
 const text=JSON.stringify(validateLogicalGroups(value));if(text.length>180000)throw Error("Logical object metadata exceeds limit.");return text;
}
export function reconcileLogicalGroups(value,available,remap=new Map()){
 const valid=validateLogicalGroups(value),allowed=new Set(available);
 return validateLogicalGroups({version:1,groups:valid.groups.map(g=>({...g,members:g.members.map(id=>remap.get(id)??id).filter(id=>allowed.has(id))})).filter(g=>g.members.length)});
}
export function changeLogicalGroup(value,operation,available){
 const next=validateLogicalGroups(value),allowed=new Set(available);
 if(!operation||!["create","update","delete"].includes(operation.action)||!logicalId(operation.id))throw Error("Invalid logical object operation.");
 const i=next.groups.findIndex(g=>g.id===operation.id);
 if(operation.action==="create"&&i!==-1||operation.action!=="create"&&i===-1)throw Error("Logical object identity conflict.");
 if(operation.action==="delete"){next.groups.splice(i,1);return next;}
 const group={id:operation.id,name:operation.name,kind:operation.kind,members:operation.members};
 if(!Array.isArray(group.members)||group.members.some(id=>!allowed.has(id)))throw Error("Choose editable source regions only.");
 if(i===-1)next.groups.push(group);else next.groups[i]=group;
 return validateLogicalGroups(next);
}
