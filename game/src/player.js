import {blocked,key} from './maze.js';
import {recordThread,rewindThread} from './thread.js';
import {revealMap} from './map.js';
import {sound} from './audio.js';
import {earnScore,spendScore,finishScore} from './score.js';
export function useFlare(s){if(s.charges<1)return;s.charges--;s.flare=3;s.guardian.stun=4;revealMap(s,8);s.notice='FLARE • map revealed / guardian stunned';sound('flare');}
export function updatePlayer(s,keys,dt){if(keys.has('r')){rewindThread(s,dt);return;}let dx=Number(keys.has('d')||keys.has('arrowright'))-Number(keys.has('a')||keys.has('arrowleft')),dy=Number(keys.has('s')||keys.has('arrowdown'))-Number(keys.has('w')||keys.has('arrowup'));const n=Math.hypot(dx,dy);if(!n)return;s.sprinting=keys.has('shift');const v=(s.sprinting?5.3:3.6)*dt;dx=dx/n*v;dy=dy/n*v;const p=s.player;
 if(!blocked(s,p.x+dx+Math.sign(dx)*.19,p.y,dx,0))p.x+=dx;else if(dx&&Math.abs(p.y-Math.round(p.y))<.3)p.y+=(Math.round(p.y)-p.y)*Math.min(1,dt*15);
 if(!blocked(s,p.x,p.y+dy+Math.sign(dy)*.19,0,dy))p.y+=dy;else if(dy&&Math.abs(p.x-Math.round(p.x))<.3)p.x+=(Math.round(p.x)-p.x)*Math.min(1,dt*15);
 recordThread(s);const k=key(Math.round(p.x),Math.round(p.y));if(k!==s.lastCell){s.steps++;spendScore(s,4);s.lastCell=k;sound('step');revealMap(s,s.has('reveal')?4:2);const x=Math.round(p.x),y=Math.round(p.y),exits=[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,b])=>s.maze.cells[y+b]?.[x+a]===0);if(exits.length===1)s.deadEnds.add(k);}
 for(const seal of s.maze.seals)if(!seal.taken&&Math.hypot(p.x-seal.x,p.y-seal.y)<(s.has('magnet')?1.2:.55)){seal.taken=true;s.seals++;const points=s.has('score')?2500:2000;earnScore(s,'seals',points);s.notice=`SEAL FOUND +${points.toLocaleString()} • `+(s.seals===s.maze.seals.length?'EXIT UNBARRED':'keep the light alive');sound('seal');}
 for(const t of s.maze.tricks)if(Math.hypot(p.x-t.x,p.y-t.y)<.35){if(t.type===3&&s.teleportCooldown<=0){const dest=s.maze.tricks.find(a=>a!==t&&a.type===3);p.x=dest.x;p.y=dest.y;s.thread.push({...p,jump:true});s.fuel-=8;s.teleportCooldown=3;s.notice='TELEPORT • 8 thread to bridge the passage';sound('flare');}if(s.sprinting&&!t.reward){t.reward=true;const bonus=s.mapUsed?2400:4800;earnScore(s,'shortcut',bonus);s.popup=`SHORTCUT +${bonus.toLocaleString()} = RISK ×3 × ${s.mapUsed?'ROUTE ×1':'NO-MAP ×2'}`;s.popupTime=4;}}
 if(Math.hypot(p.x-s.maze.exit.x,p.y-s.maze.exit.y)<.5&&s.seals===s.maze.seals.length){s.phase='win';finishScore(s);sound('win');}}
