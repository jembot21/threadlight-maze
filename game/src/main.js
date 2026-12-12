import {MAZES,RELICS,COLS,ROWS,CELL,CY,OX,OY} from './config.js';
import {generateMaze,key} from './maze.js';
import {createGuardian,updateGuardian} from './guardian.js';
import {updatePlayer,useFlare} from './player.js';
import {revealMap} from './map.js';
import {render} from './render.js';
import {createInput} from './input.js';
import {unlockAudio,sound} from './audio.js';
import {stageShot} from './shots.js';
import {spendScore} from './score.js';
const canvas=document.querySelector('canvas'),c=canvas.getContext('2d');canvas.width=1280;canvas.height=720;
const params=new URLSearchParams(location.search);let best=0;try{best=Number(localStorage.getItem('threadlight-best'))||0;}catch{}
let s={seed:Number(params.get('seed'))||7,level:0,selection:0,mode:'campaign',owned:[],best,phase:'select'};
function start(level=s.selection,keep=false){const owned=keep?s.owned:[],score=keep?s.score:10000;s={...s,shot:undefined,waypoint:undefined,level,selection:level,config:MAZES[level],owned,phase:'play',time:0,steps:0,score,ledger:{carried:score,seals:0,shortcut:0,time:0,exit:0,cost:0},seals:0,player:{x:1,y:1},thread:[{x:1,y:1}],explored:new Set(),deadEnds:new Set(),lastCell:'1,1',charges:3,flare:0,cutCooldown:0,teleportCooldown:0,notice:'Follow the light. Collect every seal. Rewind to recover thread.',popupTime:0,mapOpen:false,mapUsed:false,armorUsed:false};s.has=effect=>s.owned.some(id=>RELICS[id].effect===effect);s.capacity=240+(s.has('thread')?80:0);s.fuel=s.capacity;s.charges+=s.has('flares')?2:0;s.maze=generateMaze(s.seed,level);s.guardian=createGuardian(s);revealMap(s);}
function offers(){s.offers=RELICS.map((_,i)=>i).filter(i=>!s.owned.includes(i)).slice(0,3);if(!s.offers.length)s.offers=[0,5,8];s.phase='relic';}
function choose(i){if(s.offers[i]===undefined)return;s.owned.push(s.offers[i]);if(s.level===6&&s.mode!=='endless'){s.phase='select';s.selection=0;return;}if(s.mode==='endless')s.seed+=7919;start((s.level+1)%7,true);sound('seal');}
function press(k){unlockAudio();if(s.phase==='select'){if(k==='arrowright'||k==='d')s.selection=(s.selection+1)%7;if(k==='arrowleft'||k==='a')s.selection=(s.selection+6)%7;if(k==='arrowdown')s.selection=Math.min(6,s.selection+4);if(k==='arrowup')s.selection=Math.max(0,s.selection-4);if(k==='tab')s.mode=['campaign','time-trial','endless'][(['campaign','time-trial','endless'].indexOf(s.mode)+1)%3];if(k==='enter')start();return;}
 if(k==='escape'){s.phase=s.phase==='pause'?'play':s.phase==='play'?'pause':s.phase;return;}if(s.phase==='pause'){if(k==='enter')s.phase='play';if(k==='q')s.phase='select';return;}
 if(s.phase==='win'){if(k==='enter')offers();if(k==='r')start(s.level);return;}if(s.phase==='lose'){if(k==='enter'||k==='r')start(s.level);return;}if(s.phase==='relic'){if(['1','2','3'].includes(k))choose(Number(k)-1);if(k==='enter')choose(0);return;}
 if(k==='m'){s.mapOpen=!s.mapOpen;s.mapUsed=true;}if(k===' ')useFlare(s);
}
const keys=createInput(canvas,press,(x,y)=>{unlockAudio();sound('ui');if(s.phase==='select'){if(y>=123&&y<=168){s.mode=['campaign','time-trial','endless'][Math.min(2,Math.floor((x-38)/398))]||'campaign';return;}for(let i=0;i<7;i++){const X=38+i%4*302,Y=188+Math.floor(i/4)*137;if(x>=X&&x<X+286&&y>=Y&&y<Y+120){s.selection=i;start(i);return;}}if(x>944&&y>325&&y<445)start();}else if(s.phase==='win'||s.phase==='lose'){if(y>570&&y<617){if(x>850)start(s.level);else press('enter');}}else if(s.phase==='relic'){if(y>274&&y<513)choose(Math.floor((x-96)/365));}else if(s.phase==='play'){const cx=Math.floor((x-OX)/CELL),cy=Math.floor((y-OY)/CY);if(s.maze.cells[cy]?.[cx]===0)s.waypoint={x:cx,y:cy};}});
if(params.has('shot')){const name=params.get('shot');start(name==='dark'?1:5);stageShot(s,name);}
let last=performance.now();function frame(now){const dt=Math.min(.035,(now-last)/1000);last=now;if(s.phase==='play'&&!s.shot){s.time+=dt;spendScore(s,dt*2);s.cutCooldown-=dt;s.teleportCooldown-=dt;s.flare-=dt;s.popupTime-=dt;updatePlayer(s,keys,dt);if(s.phase==='play')updateGuardian(s,dt);const deadline=s.config.par*(s.mode==='time-trial'?1:1.8)+(s.has('time')?35:0);if(s.phase==='play'&&(s.fuel<=0||s.time>=deadline)){s.phase='lose';s.reason=s.fuel<=0?'THREAD EXHAUSTED':'TIME EXPIRED';sound('cut');}}render(c,s);requestAnimationFrame(frame);}requestAnimationFrame(frame);
Object.defineProperty(window,'threadlight',{get:()=>({phase:s.phase,level:s.level,mode:s.mode,seed:s.seed,player:s.player?{...s.player}:null,guardian:s.guardian?{x:s.guardian.x,y:s.guardian.y,status:s.guardian.status}:null,owned:[...s.owned],mapOpen:s.mapOpen,steps:s.steps,time:s.time,fuel:s.fuel,charges:s.charges,seals:s.seals,score:s.score,ledger:s.ledger?{...s.ledger}:null,threadLength:s.thread?.length,maze:s.maze?{cells:s.maze.cells.map(row=>[...row]),seals:s.maze.seals.map(p=>({...p})),exit:{...s.maze.exit},tricks:s.maze.tricks.map(t=>({...t}))}:null})});
