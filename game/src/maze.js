import {COLS,ROWS,MAZES} from './config.js';
import {createRandom} from './random.js';
export const key=(x,y)=>`${x},${y}`;
export function generateMaze(seed,level){
 const rng=createRandom(seed+level*971),cells=Array.from({length:ROWS},()=>Array(COLS).fill(1)),stack=[[1,1]];cells[1][1]=0;
 while(stack.length){const [x,y]=stack.at(-1),opts=[[2,0],[-2,0],[0,2],[0,-2]].filter(([a,b])=>x+a>0&&y+b>0&&x+a<COLS-1&&y+b<ROWS-1&&cells[y+b][x+a]);if(!opts.length){stack.pop();continue;}const [a,b]=opts[Math.floor(rng()*opts.length)];cells[y+b/2][x+a/2]=0;cells[y+b][x+a]=0;stack.push([x+a,y+b]);}
 for(let i=0;i<8+level;i++){const x=1+Math.floor(rng()*(COLS-2)),y=1+Math.floor(rng()*(ROWS-2));if(cells[y][x]&&((!cells[y][x-1]&&!cells[y][x+1])||(!cells[y-1][x]&&!cells[y+1][x])))cells[y][x]=0;}
 const m={cells,exit:{x:21,y:13},seals:[],tricks:[],seed,level},available=[];
 for(let y=1;y<ROWS-1;y++)for(let x=1;x<COLS-1;x++)if(!cells[y][x]&&x+y>8&&x+y<32)available.push({x,y});
 const far=available.sort((a,b)=>path(m,{x:1,y:1},b).length-path(m,{x:1,y:1},a).length);
 for(let i=0;i<MAZES[level].seals;i++)m.seals.push({...far[Math.floor(i*far.length/MAZES[level].seals)],taken:false});
 for(const [i,type]of MAZES[level].tricks.entries()){
 let p=available[(19+i*27)%available.length];
 if(type===1){
 // A one-way gate always has a second route. Carve a bypass around it,
 // rather than risking a direction lock in the spanning tree.
 p=available.find(a=>a.x>1&&a.x<COLS-2&&a.y>1&&!cells[a.y][a.x-1]&&!cells[a.y][a.x+1])||{x:11,y:7};
 for(const dx of [-1,0,1]){cells[p.y][p.x+dx]=0;cells[p.y-1][p.x+dx]=0;}
 }
 m.tricks.push({...p,type,phase:i});
 if(type===3){const partner=available.find(a=>Math.hypot(a.x-p.x,a.y-p.y)>12)||{x:1,y:1};m.tricks.push({...partner,type,phase:i+1});}
 }
 return m;
}
export function path(m,from,to){const a={x:Math.round(from.x),y:Math.round(from.y)},q=[a],prev=new Map([[key(a.x,a.y),null]]);let end;for(let i=0;i<q.length;i++){const p=q[i];if(p.x===Math.round(to.x)&&p.y===Math.round(to.y)){end=p;break;}for(const [dx,dy]of [[1,0],[0,1],[-1,0],[0,-1]]){const x=p.x+dx,y=p.y+dy,k=key(x,y);if(m.cells[y]?.[x]===0&&!prev.has(k)){prev.set(k,p);q.push({x,y});}}}const out=[];while(end){out.unshift(end);end=prev.get(key(end.x,end.y));}return out;}
export function blocked(s,x,y,dx,dy){const ix=Math.round(x),iy=Math.round(y);if(s.maze.cells[iy]?.[ix]!==0)return true;for(const t of s.maze.tricks){if(t.x!==ix||t.y!==iy)continue;if(t.type===0&&Math.sin(s.time*1.4+t.phase)>.7)return true;if(t.type===1&&dx<-.01)return true;if(t.type===2&&!t.broken){t.wear=(t.wear||0)+.05;if(t.wear<1)return true;t.broken=true;s.notice='CRUMBLING WALL • passage opened';}if(t.type===5&&Math.sin(s.time*1.2)>.75)return true;}return false;}
