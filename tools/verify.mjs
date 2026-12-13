// Offline invariants for generated routes and the thread/guardian resource loop.
import assert from 'node:assert/strict';
import {MAZES,BIOMES,RELICS,TRICKS,GUARDIANS,COLS,ROWS} from '../game/src/config.js';
import {generateMaze,path,key,blocked} from '../game/src/maze.js';
import {createGuardian,updateGuardian,guardianSees} from '../game/src/guardian.js';
import {updatePlayer,useFlare} from '../game/src/player.js';
import {rewindThread,cutThread} from '../game/src/thread.js';
import {updateWallTricks} from '../game/src/wall-tricks.js';
import {stageShot} from '../game/src/shots.js';
import {render} from '../game/src/render.js';
import {relicOffers} from '../game/src/relics.js';

assert.deepEqual([MAZES.length,BIOMES.length,TRICKS.length,RELICS.length,GUARDIANS.length],[9,5,8,16,4]);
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
for(let seed=1;seed<=16;seed++)for(let level=0;level<MAZES.length;level++){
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

// Isolate each rule on a small open laboratory so failures cannot hide in generation.
function laboratory(type) {
 const s=run(8);
 s.maze.cells=Array.from({length:ROWS},(_,y)=>Array.from({length:COLS},(_,x)=>Number(x===0||y===0||x===COLS-1||y===ROWS-1)));
 s.player={x:5,y:5};s.thread=[{x:4,y:5},{x:5,y:5}];s.lastCell='5,5';
 s.maze.seals=[];s.maze.tricks=[{x:5,y:5,type,phase:0}];
 s.guardian.x=15;s.guardian.y=10;s.teleportCooldown=0;
 return s;
}
const rotating=laboratory(0);rotating.time=1;
assert.equal(blocked(rotating,5,5,1),true);rotating.time=3;assert.equal(blocked(rotating,5,5,1),false);
const oneWay=laboratory(1);assert.equal(blocked(oneWay,5,5,-1),true);assert.equal(blocked(oneWay,5,5,1),false);
const crumble=laboratory(2);updatePlayer(crumble,new Set(),.01);crumble.time=1;updatePlayer(crumble,new Set(),.01);
assert.equal(blocked(crumble,5,5,1),false,'keeper may escape the collapsing tile');assert.equal(crumble.fuel,230);crumble.player={x:4,y:5};assert.equal(blocked(crumble,5,5,1),true);crumble.time=7;assert.equal(blocked(crumble,5,5,1),false);
const teleport=laboratory(3);teleport.maze.tricks.push({x:15,y:8,type:3});updateWallTricks(teleport);
assert.deepEqual(teleport.player,{x:15,y:8});assert.equal(teleport.fuel,232);assert.equal(teleport.thread.at(-1).jump,true);
const timed=laboratory(5);timed.time=4;assert.equal(blocked(timed,5,5,1),true);timed.time=7;assert.equal(blocked(timed,5,5,1),false);
const ice=laboratory(6);ice.slide={x:1,y:0};updatePlayer(ice,new Set(['w']),.05);
assert.ok(ice.player.x>5);assert.equal(ice.player.y,5);
const grip=laboratory(6);grip.slide={x:1,y:0};grip.has=e=>e==='grip';updatePlayer(grip,new Set(['w']),.05);
assert.ok(grip.player.y<5);assert.equal(grip.player.x,5);
const thorns=laboratory(7);updateWallTricks(thorns);assert.equal(thorns.fuel,224);assert.equal(thorns.time,3);
const charm=laboratory(7);charm.has=e=>e==='thorns';updateWallTricks(charm);assert.equal(charm.fuel,240);
const rewind=run();rewind.thread=[{x:1,y:1},{x:2,y:1}];const beforeRewind=rewind.score;rewindThread(rewind,.01);assert.equal(rewind.score,beforeRewind-8);
const vision=laboratory(0);vision.guardian.x=3;vision.guardian.y=5;vision.guardian.angle=0;
assert.equal(guardianSees(vision),true);vision.maze.cells[5][4]=1;assert.equal(guardianSees(vision),false);
vision.maze.cells[5][4]=0;updateGuardian(vision,0);assert.equal(vision.time,4);assert.equal(vision.fuel,224);
const shortcut=laboratory(1);shortcut.sprinting=true;updateWallTricks(shortcut);assert.equal(shortcut.ledger.shortcut,4800);
const mapped=laboratory(1);mapped.sprinting=true;mapped.mapUsed=true;updateWallTricks(mapped);assert.equal(mapped.ledger.shortcut,2400);
assert.deepEqual(relicOffers({owned:RELICS.map((_,i)=>i),level:8}),[]);

// Renderer execution smoke check only: this is not a substitute for browser pictures.
const gradient={addColorStop(){}};
const context=new Proxy({}, {get(_,name){if(['createLinearGradient','createRadialGradient'].includes(name))return ()=>gradient;return ()=>{};},set(){return true;}});
for(const name of ['cover','dark','mazes','win']){
 const s=run(name==='dark'?1:2);s.stars={};stageShot(s,name);render(context,s);
 assert.ok(Number.isFinite(s.score));
}
console.log('PASS: eight rule families (darkness renderer exercised), ice steering relic, thorn immunity, sight occlusion and penalty, rewind score cost, map multiplier; four scene renderers execute without exceptions. Browser pixels remain unverified.');
