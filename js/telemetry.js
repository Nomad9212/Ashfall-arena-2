/* AA-01.5: fictional display-only equipment and activity cues. */
(function(root){'use strict';
const equipment=[
{id:'revenant',name:'M-63 Revenant',kind:'Fictional service rifle',tokens:8},
{id:'blackthorn',name:'M-81 Blackthorn',kind:'Fictional battle rifle',tokens:6},
{id:'judicator',name:'Judicator',kind:'Fictional heavy rifle',tokens:4},
{id:'sidearm',name:'Sidearm',kind:'Generic secondary equipment',tokens:5},
{id:'spear',name:'Black Spear',kind:'Polearm',tokens:null},
{id:'raider',name:'Raider weapon',kind:'Generic fictional equipment',tokens:5},
{id:'creature',name:'Natural abilities',kind:'Creature',tokens:null},
{id:'support',name:'Support equipment',kind:'Non-weapon equipment',tokens:null}];
const byId=Object.fromEntries(equipment.map(e=>[e.id,e]));
function hash(x){let n=2166136261;for(const c of String(x)){n^=c.charCodeAt(0);n=Math.imul(n,16777619)}return n>>>0}
function defaultEquipment(p){if(['predator','large-predator','lesser-chimera','greater-chimera','corrupted'].includes(p))return 'creature';if(p==='spears')return 'spear';if(p==='mercy'||p==='aux')return 'support';if(p==='sac'||p==='storm'||p==='wraith')return 'blackthorn';if(p==='hammer')return 'judicator';if(['cannibal','bandit','hostile-raider','mercenary','raider'].includes(p))return 'raider';return 'revenant'}
function describe(member,round,seed,overrides={}){const override=overrides&&Object.hasOwn(overrides,member.id)?overrides[member.id]:null,e=Object.hasOwn(byId,override)?byId[override]:byId[defaultEquipment(member.profile)],h=hash(seed+'|'+member.id),heading=(h%360)*Math.PI/180;
const active=member.state==='Ready',phase=round?((round+h%5)%5):0;
const spent=round?Math.floor((round+h%3)/3):0,remaining=e.tokens===null?null:Math.max(0,e.tokens-spent);
const activity=!active?'Withdrawn':!round?'Ready':e.tokens===null?(phase===2?'Activity':'Observing'):remaining===0?'Resource empty':phase===2?'Firing cue':phase===3?'Reload cue':'Observing';
return {equipment:e.name,equipmentId:e.id,kind:e.kind,remaining,capacity:e.tokens,heading,activity,pulse:activity==='Firing cue',color:activity==='Firing cue'?'#ffdc91':activity==='Reload cue'?'#c9a5ed':activity==='Withdrawn'?'#657783':null}}
root.AshfallTelemetry={equipment,describe,defaultEquipment};
})(typeof window==='undefined'?globalThis:window);
