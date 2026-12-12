// Offline invariants for generated routes and the thread/guardian resource loop.
import assert from 'node:assert/strict';
import {MAZES,BIOMES,RELICS,TRICKS,GUARDIANS,COLS,ROWS} from '../game/src/config.js';
import {generateMaze,path,key} from '../game/src/maze.js';
import {createGuardian,updateGuardian} from '../game/src/guardian.js';
import {updatePlayer,useFlare} from '../game/src/player.js';
import {rewindThread,cutThread} from '../game/src/thread.js';

assert.deepEqual([MAZES.length,BIOMES.length,TRICKS.length,RELICS.length,GUARDIANS.length],[7,4,6,12,3]);
function reachable(m,start){
 const seen=new Set([key(start.x,start.y)]),queue=[start];
 for(let i=0;i<queue.length;i++)for(const [dx,dy]of [[1,0],[-1,0],[0,1],[0,-1]]){
  const x=queue[i].x+dx,y=queue[i].y+dy,k=key(x,y);
  if(m.cells[y]?.[x]!==0||seen.has(k))continue;
  if(dx<0&&m.tricks.some(t=>t.type===1&&t.x===x&&t.y===y))continue;
  seen.add(k);queue.push({x,y});
 }
 return seen;
}
function run(level=0){
 const s={level,config:MAZES[level],seed:7,owned:[],has:()=>false,maze:generateMaze(7,level),phase:'play',time:0,player:{x:1,y:1},thread:[{x:1,y:1}],explored:new Set(),deadEnds:new Set(),lastCell:'1,1',fuel:240,capacity:240,score:10000,steps:0,seals:0,charges:3,cutCooldown:0,teleportCooldown:0,ledger:{carried:10000,seals:0,shortcut:0,time:0,exit:0,cost:0},best:0};
 s.guardian=createGuardian(s);return s;
}
let checked=0;
for(let seed=1;seed<=16;seed++)for(let level=0;level<7;level++){
 const s={level,maze:generateMaze(seed,level)};const g=createGuardian(s),m=s.maze;
 assert.ok(g.route.length);assert.ok(g.route.every(p=>m.cells[p.y][p.x]===0));
 const all=m.cells.flat().filter(v=>v===0).length;
 for(const start of [{x:1,y:1},m.exit,...m.seals])assert.equal(reachable(m,start).size,all,`direction lock: seed ${seed}, maze ${level+1}`);
 assert.equal(m.tricks.filter(t=>t.type===3).length,MAZES[level].tricks.includes(3)?2:0);
 assert.equal(m.cells.length,ROWS);assert.equal(m.cells[0].length,COLS);checked++;
}
const s=run();updateGuardian(s,0);assert.ok(Number.isFinite(s.guardian.x)&&Number.isFinite(s.guardian.y),'zero-time first frame must keep guardian finite');
const next=path(s.maze,s.player,s.maze.exit)[1],direction=next.x>1?'d':'s';
for(let i=0;i<30;i++)updatePlayer(s,new Set([direction]),1/60);
assert.ok(s.steps>0);assert.ok(s.fuel<240);assert.ok(s.thread.length>1);
rewindThread(s,1);assert.deepEqual(s.player,{x:1,y:1});assert.ok(s.fuel>239);
const before=s.explored.size;useFlare(s);assert.equal(s.charges,2);assert.equal(s.guardian.stun,4);assert.ok(s.explored.size>before);
s.thread=[{x:1,y:1},{x:2,y:1},{x:3,y:1}];const score=s.score;cutThread(s,1);assert.equal(s.thread.length,2);assert.equal(s.score,score-800);assert.equal(s.guardian.status,'THREAD CUT');
const caught=run();caught.guardian.x=1;caught.guardian.y=1;updateGuardian(caught,0);assert.equal(caught.phase,'lose');
const finish=run();for(const seal of finish.maze.seals){finish.player={...seal};updatePlayer(finish,new Set(['d']),1e-6);}assert.equal(finish.seals,2);
finish.player={...finish.maze.exit};updatePlayer(finish,new Set(['d']),1e-6);assert.equal(finish.phase,'win');assert.equal(finish.ledger.exit,5000);
assert.ok(Math.abs(finish.score-(finish.ledger.carried+finish.ledger.seals+finish.ledger.shortcut+finish.ledger.time+finish.ledger.exit-finish.ledger.cost))<1);
console.log(`PASS: ${checked} seeded mazes remain fully reachable with directed gates; paired teleports; real movement, rewind, flare, cut, guardian loss, seals, exit and ledger.`);
