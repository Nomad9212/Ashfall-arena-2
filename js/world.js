/* AA-04.0: generic noncombat world-motion foundation.
 * Coordinates are decorative stage units, not real distances or tactical geometry.
 * No adversarial perception, targeting, cover, weapon mechanics or combat routing.
 */
(function(root){'use strict';
const DT=.25, LIMIT=240;
function random(s){s.motionRng=(Math.imul(s.motionRng,1664525)+1013904223)>>>0;return s.motionRng/4294967296}
function init(s){
 s.engine='world';s.motionRng=(s.seed^0x9e3779b9)>>>0;s.elapsed=0;s.round=0;s.events=[];s.actions=[];s.finished=false;s.result='';s.visited=[];
 for(const m of s.members){const n=Number(m.id.slice(2));m.seal=m.side==='A'?1:1+n%7;m.x=-4.4+(n%12)*.75;m.y=m.side==='A'?2.45:-.7+(n%4)*.45;m.level=m.seal;m.destination=null;m.wait=0;m.action='Ready';m.reason='Starting position';m.utterance='';m.visits=0;m.motionSpeed=m.temperament==='spirited'?1.25:m.temperament==='reserved'?.8:1.05;m.points=0}
 return s;
}
function choose(s,m,landmarks){
 const own=landmarks.filter(l=>l.floor===m.level);
 if(!own.length)return;
 const l=own[Math.floor(random(s)*own.length)];
 m.destination={x:l.x+(random(s)-.5)*.5,y:l.y+(random(s)-.5)*.5,id:l.id};
 m.action='Walking';m.reason='Independent diorama activity';m.utterance='';
}
function step(s,landmarks){
 if(s.finished)return false;
 s.round++;s.elapsed=+(s.round*DT).toFixed(2);s.actions=[];
 for(const m of s.members){
  if(m.state!=='Ready')continue;
  const before=m.action;
  if(m.wait>0){m.wait=Math.max(0,m.wait-DT);m.energy=Math.min(100,m.energy+.75);if(m.wait===0)m.destination=null;}
  else if(!m.destination)choose(s,m,landmarks);
  else{
   const dx=m.destination.x-m.x,dy=m.destination.y-m.y,d=Math.hypot(dx,dy),move=Math.min(d,m.motionSpeed*DT);
   if(d>0){m.x+=dx/d*move;m.y+=dy/d*move}
   m.energy=Math.max(0,m.energy-.12);
   if(d<=m.motionSpeed*DT+1e-9){
    m.x=m.destination.x;m.y=m.destination.y;m.visits++;
    if(!s.visited.includes(m.destination.id))s.visited.push(m.destination.id);
    m.wait=m.temperament==='reserved'?1.5:m.temperament==='spirited'?.5:1;
    m.action='Inspecting';m.reason='Reached a decorative landmark';
    m.utterance=m.temperament==='reserved'?'Noted.':m.temperament==='spirited'?'Interesting.':'Taking a look.';
    s.events.push({round:s.round,text:m.id+' reached '+m.destination.id+'.'});
   }
  }
  if(m.action!==before)s.actions.push({round:s.round,id:m.id,seal:m.level+1,action:m.action,reason:m.reason,points:0,utterance:m.utterance});
 }
 if(s.round>=LIMIT){s.finished=true;s.result='World-motion exercise complete';s.events.push({round:s.round,text:s.result})}
 return true;
}
function position(m,spacing){return [m.x,m.y,m.level*spacing+.58]}
root.AshfallWorld={DT,LIMIT,init,step,position};
})(typeof window==='undefined'?globalThis:window);
