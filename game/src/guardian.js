import {GUARDIANS} from './config.js';
import {path} from './maze.js';
import {cutThread} from './thread.js';
import {sound} from './audio.js';
export function createGuardian(s){const id=[2,4,6].includes(s.level)?2:s.level%2;let route=path(s.maze,{x:17,y:1},{x:17,y:13});
 if(id===1){route=[{x:17,y:1},{x:18,y:1},{x:19,y:1},{x:19,y:2},{x:19,y:3},{x:18,y:3},{x:17,y:3},{x:17,y:2}];for(const p of route)s.maze.cells[p.y][p.x]=0;}
 return {id,...GUARDIANS[id],route,index:0,dir:1,x:route[0].x,y:route[0].y,status:'PATROLLING',stun:0,huntBucket:-1};}
export function updateGuardian(s,dt){
 const g=s.guardian;
 if(g.stun>0){g.stun-=dt;g.status='STUNNED';return;}
 if(s.cutCooldown<=0)g.status='PATROLLING';
 if(g.pattern==='hunter'&&s.thread.length>15&&Math.floor(s.time/12)!==g.huntBucket){g.huntBucket=Math.floor(s.time/12);g.route=path(s.maze,{x:Math.round(g.x),y:Math.round(g.y)},s.thread[0]);g.index=0;g.dir=1;}
 const target=g.route[g.index];if(!target)return;
 const d=Math.hypot(target.x-g.x,target.y-g.y),v=g.speed*(s.has('slow')?.75:1)*dt;
 if(d<=v||d<1e-8){g.x=target.x;g.y=target.y;g.index+=g.dir;if(g.index>=g.route.length||g.index<0){if(g.pattern==='loop')g.index=0;else{g.dir*=-1;g.index=Math.max(0,Math.min(g.route.length-1,g.index+g.dir*2));}}}
 else{g.x+=(target.x-g.x)/d*v;g.y+=(target.y-g.y)/d*v;}
 if(Math.hypot(g.x-s.player.x,g.y-s.player.y)<2.5){g.status='ALERTED';if(Math.floor(s.time*2)!==Math.floor((s.time-dt)*2))sound('warning');}
 // Contact is decided before cutting: a cut's cooldown cannot grant immunity
 // to a guardian that has already reached the lantern-bearer.
 if(Math.hypot(g.x-s.player.x,g.y-s.player.y)<.35&&s.cutCooldown<=0){if(s.has('armor')&&!s.armorUsed){s.armorUsed=true;g.stun=4;s.notice='MERCY NEEDLE • guardian encounter survived';}else{s.phase='lose';s.reason='GUARDIAN CAUGHT YOU';sound('cut');return;}}
 const hit=s.thread.findIndex(p=>Math.hypot(p.x-g.x,p.y-g.y)<.35);if(hit>=0)cutThread(s,hit);
}
