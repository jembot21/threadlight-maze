import {COLS,ROWS} from './config.js';
import {key} from './maze.js';
export function revealMap(s,radius=2){for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++)if(Math.hypot(x-s.player.x,y-s.player.y)<radius+.7)s.explored.add(key(x,y));}
export function mapPercent(s){return Math.round(100*s.explored.size/(COLS*ROWS));}
export function drawThreadedMap(c,s,x,y,w,h){
 drawMap(c,s,x,y,w,h);const z=Math.min(w/COLS,h/ROWS);
 c.save();c.lineWidth=3;c.lineJoin='round';c.lineCap='round';c.strokeStyle='#6ff6d1';c.shadowColor='#6ff6d1';c.shadowBlur=6;c.beginPath();s.thread.forEach((p,i)=>{const X=x+(p.x+.5)*z,Y=y+(p.y+.5)*z;if(!i||p.jump)c.moveTo(X,Y);else c.lineTo(X,Y);});c.stroke();c.restore();
 const e=s.maze.exit;c.strokeStyle='#d3ffad';c.lineWidth=2;c.strokeRect(x+e.x*z,y+e.y*z,z,z);
}
export function drawMap(c,s,x,y,w,h,full=false){const z=Math.min(w/COLS,h/ROWS);c.fillStyle='#07151d';c.fillRect(x-5,y-5,COLS*z+10,ROWS*z+10);for(let j=0;j<ROWS;j++)for(let i=0;i<COLS;i++){c.fillStyle=s.explored.has(key(i,j))?(s.maze.cells[j][i]?'#809b98':'#244b50'):'#0e252e';c.fillRect(x+i*z,y+j*z,z-1,z-1);}for(const p of s.maze.seals){if(p.taken)continue;c.fillStyle='#ffd37c';c.fillRect(x+(p.x+.2)*z,y+(p.y+.2)*z,z*.6,z*.6);}c.fillStyle='#bcfbb0';c.fillRect(x+(s.maze.exit.x+.1)*z,y+(s.maze.exit.y+.1)*z,z*.8,z*.8);c.fillStyle='#6dffe1';c.beginPath();c.arc(x+(s.player.x+.5)*z,y+(s.player.y+.5)*z,Math.max(3,z*.35),0,7);c.fill();for(const k of s.deadEnds){const [i,j]=k.split(',').map(Number);c.fillStyle='#e48474';c.fillText('×',x+i*z,y+(j+1)*z);}if(full){c.fillStyle='#e2f0d9';c.font='bold 17px monospace';c.fillText('◆ SEAL   ▣ EXIT   ● YOU   × DEAD END',x,y+ROWS*z+26);}}
