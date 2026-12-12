import {sound} from './audio.js';
import {spendScore} from './score.js';
export function recordThread(s){const p=s.player,last=s.thread.at(-1);if(Math.hypot(p.x-last.x,p.y-last.y)>.16){s.thread.push({x:p.x,y:p.y});s.fuel-=.18*(s.sprinting?(s.has('sprint')?1.5:2.5):1);}}
export function rewindThread(s,dt){let n=Math.ceil(dt*(s.has('rewind')?100:50));while(n--&&s.thread.length>1){s.thread.pop();const p=s.thread.at(-1);s.player.x=p.x;s.player.y=p.y;s.fuel=Math.min(s.capacity,s.fuel+.18);}s.notice='REWIND • recovering your light';}
export function cutThread(s,index){if(s.cutCooldown>0)return;s.thread.splice(0,index);s.fuel=Math.max(0,s.fuel-(s.has('recovery')?8:16));spendScore(s,800);s.cutCooldown=5;s.guardian.status='THREAD CUT';s.notice='THREAD CUT −800 • rewind before the next pass';sound('cut');}
