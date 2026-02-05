/* navigation */
const links=document.querySelectorAll('.nav-link');

function show(hash){
  document.querySelectorAll('#home,.page').forEach(s=>s.style.display='none');

  if(hash==='#home'||hash==='') document.getElementById('home').style.display='grid';
  else document.querySelector(hash).style.display='block';

  links.forEach(l=>l.classList.remove('active'));
  const active=document.querySelector(`a[href="${hash}"]`);
  if(active) active.classList.add('active');
}
window.addEventListener('hashchange',()=>show(location.hash||'#home'));
show(location.hash||'#home');


/* cookie game */
let score=0;
const scoreEl=document.getElementById('score');

document.getElementById('cookie').onclick=()=>{
  score++;
  scoreEl.textContent=score;
  if(score===18) party();
};

document.getElementById('reset').onclick=()=>{
  score=0;
  scoreEl.textContent=0;
};


/* memory game */
const icons=['💙','💙','🍪','🍪','🐶','🐶','❤️','❤️'];
const grid=document.getElementById('memory-grid');

icons.sort(()=>Math.random()-.5);

let first=null,lock=false;

icons.forEach(icon=>{
  const d=document.createElement('div');
  d.className='card-tile';
  d.textContent='?';
  d.dataset.icon=icon;
  grid.appendChild(d);

  d.onclick=()=>{
    if(lock||d.textContent!=='?') return;

    d.textContent=icon;

    if(!first){first=d;return}

    if(first.dataset.icon===icon){
      first=null;
    }else{
      lock=true;
      setTimeout(()=>{
        first.textContent='?';
        d.textContent='?';
        first=null;
        lock=false;
      },600);
    }
  };
});


/* confetti */
const canvas=document.getElementById('confetti');
const ctx=canvas.getContext('2d');

function resize(){
  canvas.width=innerWidth;
  canvas.height=innerHeight;
}
resize();
window.onresize=resize;

function party(){
  const pieces=120;
  const arr=Array.from({length:pieces},()=>({
    x:Math.random()*canvas.width,
    y:-20,
    vy:2+Math.random()*3,
    size:5+Math.random()*6
  }));

  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    arr.forEach(p=>{
      p.y+=p.vy;
      ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
ctx.beginPath();
ctx.arc(p.x, p.y, p.size/2, 0, Math.PI*2);
ctx.fill();
    });
    requestAnimationFrame(draw);
  }
const colors = [
  "#ff4d6d", // pink
  "#ff85a1",
  "#c77dff",
  "#4895ef",
  "#ffffff"
];


  draw();
}
