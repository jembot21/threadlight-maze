import {MAZES,COUNTS,RELICS} from './config.js';
import {drawMap,mapPercent} from './map.js';
export const ink='#ecedd6',muted='#8da9a7',mint='#6ff6d1',gold='#ffd27b',red='#fa8a7e';
export function text(c,t,x,y,size=18,color=ink,font='monospace'){c.fillStyle=color;c.font=`${size>=22?'bold ':''}${size}px ${font}`;c.fillText(t,x,y);}
export function panel(c,x,y,w,h,fill='#0e242c'){c.fillStyle=fill;c.fillRect(x,y,w,h);c.strokeStyle='#365159';c.lineWidth=1;c.strokeRect(x+.5,y+.5,w-1,h-1);}
export function time(v,decimal=false){const tenths=Math.floor(v*10+1e-6);return `${Math.floor(tenths/600)}:${String(Math.floor(tenths/10)%60).padStart(2,'0')}${decimal?'.'+tenths%10:''}`;}
export function footer(c){c.fillStyle='#08181f';c.fillRect(0,665,1280,55);text(c,COUNTS,28,686,16,gold);text(c,'WASD / ↑↓←→ MOVE    SHIFT SPRINT    R REWIND    M MAP    SPACE FLARE    ESC PAUSE    CLICK WAYPOINT',28,709,14,muted);}
export function drawHUD(c,s){
 text(c,'THREADLIGHT',28,44,34,ink,'Georgia');text(c,`MAZE ${s.level+1}/7  /  ${s.config.name.toUpperCase()}`,314,32,20,gold);text(c,`COLLECT ${s.config.seals} SEALS → UNBAR THE EXIT → KEEP YOUR LIGHT`,314,58,15,muted);
 text(c,time(s.time,true),28,91,35,mint);text(c,`/ PAR ${time(s.config.par)}`,198,88,17,muted);
 text(c,`STEPS ${String(s.steps).padStart(3,'0')}`,399,91,22);text(c,`SCORE ${Math.floor(s.score).toLocaleString()}`,575,91,22,gold);text(c,`BEST ${Math.floor(s.best).toLocaleString()}`,797,91,17,muted);
 panel(c,930,116,322,536);text(c,'THE CARTOGRAPHER',950,145,18,gold);text(c,`${s.mode.toUpperCase()}  /  SEED ${s.seed}`,950,169,14,muted);
 text(c,`MAP ${mapPercent(s)}%`,950,200,23,mint);text(c,'M  EXPAND',1131,199,14,muted);drawMap(c,s,952,215,278,171);
 text(c,`◆ SEALS ${s.seals}/${s.config.seals}`,950,414,22,gold);text(c,`THREAD ${Math.ceil(s.fuel)}/${s.capacity}`,950,442,18,mint);
 c.fillStyle='#233e43';c.fillRect(950,452,280,10);c.fillStyle=mint;c.fillRect(950,452,280*Math.max(0,s.fuel/s.capacity),10);
 text(c,s.guardian.name,950,491,18,red);text(c,'◈ '+s.guardian.status,950,514,16,red);
 text(c,`RELICS ${s.owned.length}/12`,950,547,22,gold);for(let i=0;i<Math.min(5,s.owned.length);i++){panel(c,950+i*43,557,35,27);text(c,RELICS[s.owned[i]].icon,958+i*43,577,16,gold);}
 text(c,`SPACE  ✦ FLARE ×${s.charges}    R ↶`,950,611,18,mint);text(c,'● YOU  ◆ SEAL  ▣ EXIT  ◈ GUARD',950,637,14,muted);
 footer(c);
}
