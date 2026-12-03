const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const timeEl = document.getElementById('time');
const messageEl = document.getElementById('message');
const startBtn = document.getElementById('start');
let birds = [], score = 0, timeLeft = 30, running = false, lastSpawn = 0, lastTick = 0, animationId = 0;

function drawBackground() {
  const sky = ctx.createLinearGradient(0, 0, 0, canvas.height);
  sky.addColorStop(0, '#8edcff'); sky.addColorStop(1, '#d9f5ff');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#8acb72'; ctx.beginPath(); ctx.ellipse(130, 455, 260, 100, 0, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(690, 465, 300, 120, 0, 0, Math.PI*2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.8)';
  [[130,85],[620,110],[420,55]].forEach(([x,y])=>{ctx.beginPath();ctx.arc(x,y,19,0,Math.PI*2);ctx.arc(x+22,y-8,24,0,Math.PI*2);ctx.arc(x+48,y,18,0,Math.PI*2);ctx.fill();});
}
function drawBird(b) {
  ctx.save(); ctx.translate(b.x,b.y);
  ctx.fillStyle = b.color; ctx.strokeStyle = '#374151'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(0,0,25,16,0,0,Math.PI*2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#fff0bd'; ctx.beginPath(); ctx.ellipse(-2,-9,13,13,-.5,0,Math.PI*2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(14,-6,6,0,Math.PI*2); ctx.fill();
  ctx.fillStyle = '#172033'; ctx.beginPath(); ctx.arc(16,-6,2.5,0,Math.PI*2); ctx.fill();
  ctx.fillStyle = '#f59e0b'; ctx.beginPath(); ctx.moveTo(23,0); ctx.lineTo(37,5); ctx.lineTo(23,9); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function spawnBird() { birds.push({x:-40,y:55+Math.random()*300,speed:2.2+Math.random()*2.8,color:['#ef6b73','#8067df','#f3a43b','#3498db'][Math.floor(Math.random()*4)]}); }
function updateHud(){scoreEl.textContent='Score: '+score;timeEl.textContent='Time: '+timeLeft+'s';}
function loop(timestamp) {
  if(!running) return;
  drawBackground();
  if(timestamp-lastSpawn>950){spawnBird();lastSpawn=timestamp;}
  birds.forEach(b=>{b.x+=b.speed;drawBird(b);});
  birds=birds.filter(b=>b.x<canvas.width+50);
  if(timestamp-lastTick>=1000){timeLeft--;lastTick=timestamp;updateHud();}
  if(timeLeft<=0){running=false;messageEl.textContent='Time is up! Your score: '+score+'. Press Start Game to play again.';drawBackground();ctx.fillStyle='rgba(13,24,45,.82)';ctx.fillRect(150,165,540,125);ctx.fillStyle='white';ctx.textAlign='center';ctx.font='bold 34px sans-serif';ctx.fillText('TIME UP!',420,215);ctx.font='20px sans-serif';ctx.fillText('Your score: '+score,420,255);return;}
  animationId=requestAnimationFrame(loop);
}
function startGame(){cancelAnimationFrame(animationId);birds=[];score=0;timeLeft=30;running=true;lastSpawn=0;lastTick=performance.now();messageEl.textContent='Nice aim! Keep clicking the birds.';updateHud();animationId=requestAnimationFrame(loop);}
function hit(e){
  if(!running)return;
  const rect=canvas.getBoundingClientRect();
  const x=(e.clientX-rect.left)*canvas.width/rect.width;
  const y=(e.clientY-rect.top)*canvas.height/rect.height;
  for(let i=birds.length-1;i>=0;i--){const b=birds[i];if(Math.abs(x-b.x)<39 && Math.abs(y-b.y)<29){birds.splice(i,1);score++;updateHud();return;}}
}
canvas.addEventListener('pointerdown',hit);startBtn.addEventListener('click',startGame);drawBackground();
