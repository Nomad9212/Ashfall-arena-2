/* AA-01.3 environment catalog and exterior model. */
(function(root){
'use strict';
const presets=[
{id:'hollow-residence',name:'Hollow Residence',kind:'residential',levels:6,width:18,depth:12,condition:40,style:'concrete',seed:42,basement:true},
{id:'ashworks-depot',name:'Ashworks Depot',kind:'industrial',levels:2,width:24,depth:18,condition:52,style:'industrial',seed:23,basement:false},
{id:'old-infirmary',name:'Old Infirmary',kind:'institutional',levels:4,width:22,depth:15,condition:65,style:'stone',seed:73,basement:true},
{id:'wayfarer-lodge',name:'Wayfarer Lodge',kind:'residential',levels:2,width:12,depth:10,condition:75,style:'timber',seed:91,basement:false},
{id:'ruined-watchtower',name:'Ruined Watchtower',kind:'landmark',levels:8,width:8,depth:8,condition:28,style:'stone',seed:12,basement:false}
];
const styles={concrete:'#627888',industrial:'#59646b',stone:'#827d72',timber:'#786b59'};
const kinds=['residential','industrial','institutional','landmark'];
function valid(v){return Boolean(v&&typeof v.id==='string'&&/^[a-z0-9-]{1,64}$/.test(v.id)&&typeof v.name==='string'&&v.name.trim().length&&v.name.length<=80&&kinds.includes(v.kind)&&Object.hasOwn(styles,v.style)&&Number.isInteger(v.levels)&&v.levels>=1&&v.levels<=12&&Number.isInteger(v.width)&&v.width>=6&&v.width<=40&&Number.isInteger(v.depth)&&v.depth>=6&&v.depth<=40&&Number.isInteger(v.condition)&&v.condition>=0&&v.condition<=100&&Number.isInteger(v.seed)&&v.seed>=0&&v.seed<=2147483647&&typeof v.basement==='boolean')}
function clean(v){if(!valid(v))throw Error('Invalid environment configuration');return {id:v.id,name:v.name.trim(),kind:v.kind,levels:v.levels,width:v.width,depth:v.depth,condition:v.condition,style:v.style,seed:v.seed,basement:v.basement}}
function makeScene(raw,view='exterior'){const e=clean(raw),boxes=[],labels=[],markers=[],height=e.levels*2.8,halfW=e.width/2,halfD=e.depth/2;let seed=e.seed>>>0;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};const add=(center,size,color)=>boxes.push({center,size,color});const tint=styles[e.style];
add([0,0,-.35],[e.width+6,e.depth+6,.7],'#283c44');
if(e.basement)add([0,0,-1.1],[e.width,e.depth,.5],'#334a58');
for(let f=0;f<e.levels;f++){const z=f*2.8;if(view==='register'){add([0,0,z+.12],[e.width,e.depth,.24],f%2?'#3a5768':'#426377');labels.push({p:[halfW+.3,-halfD,z+.2],text:'LEVEL '+String(f+1).padStart(2,'0')});continue}
add([0,0,z+1.36],[e.width-.18,e.depth-.18,2.72],tint);add([0,0,z+.06],[e.width+.35,e.depth+.35,.15],'#46535b');
const nx=Math.min(10,Math.max(2,Math.floor(e.width/2.7))),ny=Math.min(10,Math.max(2,Math.floor(e.depth/2.7)));for(let i=0;i<nx;i++){const x=-halfW+(i+.5)*e.width/nx;for(const side of [-1,1]){const damaged=rng()>(e.condition/100);add([x,side*halfD,z+1.5],[Math.min(1.35,e.width/nx*.6),.12,1.15],damaged?'#232b30':'#334b58')}}for(let i=0;i<ny;i++){const y=-halfD+(i+.5)*e.depth/ny;for(const side of [-1,1]){const damaged=rng()>(e.condition/100);add([side*halfW,y,z+1.5],[.12,Math.min(1.35,e.depth/ny*.6),1.15],damaged?'#232b30':'#334b58')}}}
if(view==='exterior'){add([0,0,height+.12],[e.width+.45,e.depth+.45,.24],'#46545c');for(let i=0;i<Math.ceil((100-e.condition)/10);i++){const x=(rng()-.5)*(e.width-1),y=(rng()-.5)*(e.depth-1);add([x,y,height+.25],[.6+rng()*1.1,.5+rng(),.18+rng()*.35],'#51585a')}}
return {boxes,markers,labels,center:height/2,radius:Math.max(e.width,e.depth,height)*.76+3,title:e.name.toUpperCase()+' // '+view.toUpperCase()+' MODEL'}}
function readPack(raw){const x=typeof raw==='string'?JSON.parse(raw):raw;if(!x||x.schemaVersion!==1||!Array.isArray(x.environments)||x.environments.length<1||x.environments.length>50)throw Error('Invalid environment pack');const rows=x.environments.map(clean);if(new Set(rows.map(e=>e.id)).size!==rows.length)throw Error('Duplicate environment IDs');return rows}
root.AshfallEnvironments={presets,styles,kinds,valid,clean,makeScene,readPack};
})(typeof window==='undefined'?globalThis:window);
