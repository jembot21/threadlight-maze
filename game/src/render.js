import {BIOMES,CELL,CY,OX,OY,COLS,ROWS,TRICKS} from './config.js';
import {text,panel,drawHUD,ink,mint,gold,red} from './hud.js';
import {drawMap,mapPercent} from './map.js';
import {drawSelect,drawLedger,drawRelics} from './screens.js';
export const px=p=>OX+(p.x+.5)*CELL,py=p=>OY+(p.y+.5)*CY;
function glow(c,x,y,r,color){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);}
export function drawWorld(c,s){const b=BIOMES[s.config.biome];c.fillStyle=b.floor;c.fillRect(OX,OY,COLS*CELL,ROWS*CY);c.save();c.beginPath();c.rect(OX,OY,COLS*CELL,536);c.clip();
 for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++){const X=OX+x*CELL,Y=OY+y*CY;if(s.maze.cells[y][x]){c.fillStyle='#091a20';c.fillRect(X,Y+5,CELL,CY);c.fillStyle=b.wall;c.fillRect(X+2,Y+2,CELL-4,CY-5);c.fillStyle=b.edge;c.fillRect(X+3,Y+2,CELL-6,3);c.fillStyle='#ffffff0b';c.fillRect(X+5,Y+6,CELL-10,5);c.fillStyle='#17292c';c.fillRect(X+CELL-5,Y+5,3,CY-7);if((x*3+y*7)%5===0){c.strokeStyle='#263b39';c.beginPath();c.moveTo(X+12,Y+4);c.lineTo(X+15,Y+16);c.lineTo(X+9,Y+23);c.stroke();}}else{c.fillStyle='#ffffff07';c.fillRect(X+17,Y+17,3,3);if(s.config.biome===2){c.strokeStyle='#8adcf017';c.beginPath();c.moveTo(X+4,Y+28);c.lineTo(X+31,Y+28);c.stroke();}}}
 const g=s.guardian;c.save();c.strokeStyle='#f9857855';c.lineWidth=2;c.setLineDash([4,9]);c.beginPath();g.route.forEach((p,i)=>i?c.lineTo(px(p),py(p)):c.moveTo(px(p),py(p)));if(g.pattern==='loop')c.closePath();c.stroke();c.restore();
 for(const t of s.maze.tricks){const x=px(t),y=py(t);c.save();c.translate(x,y);c.strokeStyle=t.type===3?'#af99ff':gold;c.lineWidth=4;if(t.type===0){c.rotate(s.time*.5);c.strokeRect(-14,-4,28,8);}else if(t.type===3){c.beginPath();c.ellipse(0,0,13,7,0,0,7);c.stroke();}else if(t.type===1){text(c,'›',-10,10,32,gold);}else if(t.type===5){c.translate(Math.sin(s.time)*7,0);c.strokeRect(-5,-15,10,30);}else if(t.type===2&&!t.broken){c.setLineDash([4,3]);c.strokeRect(-13,-13,26,26);}c.restore();}
 c.save();c.lineCap='round';c.lineJoin='round';c.strokeStyle='#60fbd528';c.lineWidth=15;c.shadowBlur=14;c.shadowColor=mint;const trail=()=>{c.beginPath();s.thread.forEach((p,i)=>i&&!p.jump?c.lineTo(px(p),py(p)):c.moveTo(px(p),py(p)));c.stroke();};trail();c.lineWidth=5;c.strokeStyle=mint;trail();c.shadowBlur=0;c.lineWidth=1.5;c.strokeStyle='#edffe1';trail();c.restore();
 for(let i=0;i<s.thread.length;i+=5){const p=s.thread[i];c.fillStyle='#d8ffe3';c.beginPath();c.arc(px(p),py(p),2,0,7);c.fill();}
 for(const k of s.deadEnds){const [x,y]=k.split(',').map(Number);text(c,'×',px({x,y})-7,py({x,y})+6,23,red);}
 for(const p of s.maze.seals){if(p.taken)continue;glow(c,px(p),py(p),42,'#ffbe4e48');c.save();c.translate(px(p),py(p));c.rotate(Math.PI/4);c.fillStyle=gold;c.fillRect(-8,-8,16,16);c.strokeStyle='#fff4c6';c.strokeRect(-11,-11,22,22);c.restore();}
 const e=s.maze.exit;glow(c,px(e),py(e),90,'#c1ff8560');c.strokeStyle='#d3ffad';c.lineWidth=3;c.strokeRect(px(e)-15,py(e)-15,30,30);text(c,'↑',px(e)-9,py(e)+8,27,'#d3ffad');
 glow(c,px(g),py(g),45,'#ff70623f');c.fillStyle=red;c.beginPath();c.moveTo(px(g),py(g)-17);c.lineTo(px(g)+15,py(g)+9);c.lineTo(px(g),py(g)+3);c.lineTo(px(g)-15,py(g)+9);c.closePath();c.fill();c.fillStyle='#1a2430';c.fillRect(px(g)-7,py(g)-4,4,4);c.fillRect(px(g)+3,py(g)-4,4,4);
 const p=s.player;glow(c,px(p),py(p),70,'#7afbd847');c.fillStyle='#081b24';c.beginPath();c.arc(px(p),py(p)+2,13,0,7);c.fill();c.strokeStyle=mint;c.lineWidth=3;c.stroke();c.fillStyle=ink;c.beginPath();c.arc(px(p),py(p)-4,6,0,7);c.fill();c.fillStyle=gold;c.fillRect(px(p)+9,py(p)-2,7,10);
 if(s.waypoint){c.strokeStyle=gold;c.lineWidth=2;c.beginPath();c.arc(px(s.waypoint),py(s.waypoint),13,0,7);c.stroke();text(c,'⌖',px(s.waypoint)-6,py(s.waypoint)+6,20,gold);}
 if(s.config.biome===1||s.config.tricks.includes(4)){const r=(s.has('light')?230:160)+(s.flare>0?190:0),shade=c.createRadialGradient(px(p),py(p),35,px(p),py(p),r);shade.addColorStop(0,'#080e1800');shade.addColorStop(1,'#060b15f5');c.fillStyle=shade;c.fillRect(OX,OY,874,570);}
 // Exit caption remains a navigation beacon even in darkness.
 const ex=Math.min(710,px(e)-170);panel(c,ex,py(e)-47,225,28,'#142e2a');text(c,s.seals<s.config.seals?`EXIT — ${s.config.seals-s.seals} SEAL LEFT`:'EXIT — UNBARRED',ex+9,py(e)-27,16,'#d3ffad');
 c.restore();
 // Nearby hazards name the rule before the player has to commit to a route.
 const near=s.maze.tricks.find(t=>Math.hypot(t.x-s.player.x,t.y-s.player.y)<4);
 if(near){const label=TRICKS[near.type]+(s.mapOpen?' ↻':near.type===0?' ↻ / WAIT FOR THE GAP':near.type===1?' → / RIGHT ONLY':near.type===3?' / LINKED PASSAGE':' / RISK ×3');panel(c,42,170,Math.min(650,label.length*9.6+24),31,'#172c2af5');text(c,label,54,192,16,gold);}
 if(s.shot==='cover'){panel(c,704,369,176,30,'#0a242bf2');text(c,'YOU / LANTERN',714,390,17,mint);}
 panel(c,42,127,487,32,'#0a1c23ed');text(c,`WIN: SEALS + EXIT / LOSE: THREAD / TIME / CAUGHT`,52,149,16,ink);
 if(s.popupTime>0&&s.phase==='play'){panel(c,163,478,527,65,'#0b272cf2');text(c,s.popup.split(' = ')[0],182,505,26,gold);text(c,'= '+(s.popup.split(' = ')[1]||'RISK ×3 × NO-MAP ×2'),182,530,18,mint);}
 else if(s.phase==='play'){panel(c,42,613,750,28,'#0a1c23e8');text(c,s.notice,53,633,15,mint);}
}
export function render(c,s){c.clearRect(0,0,1280,720);c.fillStyle='#091a22';c.fillRect(0,0,1280,720);if(s.phase==='select'){drawSelect(c,s);return;}drawWorld(c,s);drawHUD(c,s);
 if(s.mapOpen){panel(c,363,174,525,433,'#0b2029fa');text(c,`ATLAS / ${s.config.name.toUpperCase()}`,387,210,23,gold);text(c,`MAP ${mapPercent(s)}% / LIGHT = EXPLORED`,387,240,19,mint);drawMap(c,s,389,265,471,267,true);text(c,'M CLOSE  /  UNKNOWN TERRITORY IS DARK',387,586,15,ink);}
 if(s.phase==='win'||s.phase==='lose')drawLedger(c,s);if(s.phase==='relic')drawRelics(c,s);if(s.phase==='pause'){panel(c,365,260,550,207);text(c,'THE THREAD WAITS',414,322,35,gold);text(c,'ESC / ENTER TO RESUME',439,373,21,mint);text(c,'Q / RETURN TO THE ATLAS',439,421,18,ink);}
}
