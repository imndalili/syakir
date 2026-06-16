// Typing effect
document.addEventListener('DOMContentLoaded', ()=>{
  const t = document.querySelector('.typing');
  if(t){
    const full = t.dataset.text || '';
    let i=0;
    function step(){
      t.textContent = full.slice(0,i);
      i++;
      if(i<=full.length) setTimeout(step,40);
    }
    step();
  }

  // Loader animation
  const loader = document.getElementById('loader');
  if(loader){ setTimeout(()=>loader.style.width='100%', 600); }

  // Start mission button
  const start = document.getElementById('startMission');
  if(start){ start.addEventListener('click', ()=>{
    start.textContent='LAUNCHING...';
    start.classList.add('opacity-80');
    setTimeout(()=>{ start.textContent='MISSION STARTED'; }, 1200);
  })}

  // Skill bars animate on view
  const bars = document.querySelectorAll('.skill-bar');
  function animateBars(){
    bars.forEach(b=>{
      const val = b.dataset.value||0;
      b.style.width = val + '%';
    })
  }
  // simple on-load animate
  setTimeout(animateBars,800);

  // Particles canvas (simple floating dots)
  const canvas = document.getElementById('particles');
  if(canvas){
    const ctx = canvas.getContext('2d');
    function resize(){ canvas.width = canvas.clientWidth; canvas.height = canvas.clientHeight; }
    resize(); window.addEventListener('resize', resize);
    const particles = [];
    for(let i=0;i<60;i++){ particles.push({x:Math.random()*canvas.width, y:Math.random()*canvas.height, r:Math.random()*1.8+0.6, vx:(Math.random()-0.5)*0.2, vy:(Math.random()-0.5)*0.2}) }
    function loop(){ ctx.clearRect(0,0,canvas.width,canvas.height);
      particles.forEach(p=>{ p.x+=p.vx; p.y+=p.vy; if(p.x<0) p.x=canvas.width; if(p.x>canvas.width) p.x=0; if(p.y<0) p.y=canvas.height; if(p.y>canvas.height) p.y=0; ctx.fillStyle='rgba(96,165,250,0.08)'; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill(); })
      requestAnimationFrame(loop);
    }
    loop();
  }

  // Contact form simulation
  const form = document.getElementById('contactForm');
  if(form){ form.addEventListener('submit', (e)=>{ e.preventDefault(); const btn = form.querySelector('button'); btn.textContent='SENDING...'; setTimeout(()=>{ btn.textContent='SENT ✓'; alert('Transmission sent — thank you!'); },900); }) }
});