/* AA-01.6 reusable fictional personnel records. */
(function(root){'use strict';
const KEY='ashfall-arena2-personnel-v1';
const CRUCIBLE_STATS=['Might','Agility','Endurance','Intellect','Awareness','Presence','Precision','Will','Mana','Fortune'];
function statBlock(value){
 if(value==null||value==='')return null;
 const nums=typeof value==='string'?value.trim().split(/[\s·,;]+/).map(x=>/^\d+(?:\.\d+)?$/.test(x)?Number(x):NaN):value;
 if(!Array.isArray(nums)||nums.length!==10||!nums.every(n=>typeof n==='number'&&Number.isFinite(n)&&n>=0&&n<=60))throw Error('Crucible block requires exactly ten numeric values from 0 to 60.');
 return nums.slice();
}
function crucibleText(value){const stats=statBlock(value);if(!stats)throw Error('No Crucible statistics supplied.');return stats.join(' · ')}

function clean(p){const S=root.AshfallScenarios,T=root.AshfallTelemetry;if(!p||typeof p.id!=='string'||!/^[a-z0-9-]{1,64}$/.test(p.id)||typeof p.name!=='string'||!p.name.trim()||p.name.length>80||typeof p.callsign!=='string'||p.callsign.length>40||!Object.hasOwn(S.profiles,p.profile)||!T.equipment.some(e=>e.id===p.equipment)||typeof p.specialty!=='string'||p.specialty.length>100||typeof p.notes!=='string'||p.notes.length>1000)throw Error('Invalid personnel record');return {id:p.id,name:p.name.trim(),callsign:p.callsign.trim(),profile:p.profile,equipment:p.equipment,specialty:p.specialty.trim(),notes:p.notes.trim(),...(p.crucibleStats==null?{}:{crucibleStats:statBlock(p.crucibleStats)})}}
function pack(rows){if(!Array.isArray(rows)||rows.length>200)throw Error('Personnel limit: 200');const personnel=rows.map(clean);if(new Set(personnel.map(p=>p.id)).size!==personnel.length)throw Error('Duplicate personnel IDs');return {schemaVersion:1,kind:'ashfall-personnel-pack',canon:false,personnel}}
function readPack(raw){const x=typeof raw==='string'?JSON.parse(raw):raw;if(!x||x.schemaVersion!==1||x.kind!=='ashfall-personnel-pack')throw Error('Invalid personnel pack');return pack(x.personnel).personnel}
root.AshfallPersonnel={KEY,clean,pack,readPack,CRUCIBLE_STATS,statBlock,crucibleText};
})(typeof window==='undefined'?globalThis:window);
