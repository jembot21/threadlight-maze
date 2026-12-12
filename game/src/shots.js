import {path,key} from './maze.js';
import {COLS,ROWS} from './config.js';
export function stageShot(s,name){s.shot=name;s.owned=[0,1,2,3,4];s.best=42800;if(name==='mazes'){s.phase='select';return;}s.phase=name==='win'?'win':'play';s.time=102.8;s.steps=name==='win'?174:163;s.score=name==='win'?28460:18640;s.ledger={carried:14300,seals:4000,shortcut:4800,time:860,exit:5000,cost:500};s.seals=name==='win'?s.config.seals:1;s.fuel=146;s.capacity=240;s.charges=2;
 const start={x:1,y:1},first=s.maze.seals[0],second=s.maze.seals[1];s.thread=path(s.maze,start,first);s.thread.push(...path(s.maze,first,second).slice(1));
 if(name==='win'){s.thread.push(...path(s.maze,second,s.maze.exit).slice(1));s.maze.seals.forEach(p=>p.taken=true);}else{s.thread=s.thread.slice(0,Math.floor(s.thread.length*.8));s.maze.seals[0].taken=true;}
 s.player={...s.thread.at(-1)};s.thread.forEach(p=>{for(let y=Math.max(0,p.y-1);y<=Math.min(ROWS-1,p.y+1);y++)for(let x=Math.max(0,p.x-1);x<=Math.min(COLS-1,p.x+1);x++)s.explored.add(key(x,y));});
 const target=name==='win'?COLS*ROWS:Math.round(COLS*ROWS*.63),ordered=[];for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++)ordered.push(key(x,y));s.explored=new Set([...new Set([...s.explored,...ordered])].slice(0,target));
 s.guardian.x=s.guardian.route[Math.floor(s.guardian.route.length*.55)].x;s.guardian.y=s.guardian.route[Math.floor(s.guardian.route.length*.55)].y;s.popup='SHORTCUT +4,800 = RISK ×3 × NO-MAP ×2';s.popupTime=10;s.deadEnds.add('1,1');
 if(name==='dark'){const t=s.maze.tricks.find(t=>t.type===0),near=[{x:t.x-1,y:t.y},{x:t.x+1,y:t.y},{x:t.x,y:t.y+1}].find(p=>s.maze.cells[p.y][p.x]===0);s.thread=path(s.maze,start,near);s.player={...near};s.mapOpen=true;s.notice='ROTATING WALL • wait for its opening';s.popupTime=0;}
}
