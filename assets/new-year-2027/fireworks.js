/* Orchestral Firmware Architecture · New Year 2027. No remote dependencies. */
(() => {
  'use strict';

  // All positions on the workbench refer to the original 1536 x 1024 photo.
  const length = 8.2;
  function createDisplay(closeup) {
    let state = closeup ? 2701 : 2027;
    const random = () => ((state = (Math.imul(1664525, state) + 1013904223) >>> 0) / 4294967296);
    const gold = '#ffb545', ice = '#5df5e0', blush = '#ff7a83', pearl = '#ffe1aa', blue = '#75beff';
    // Launch time, ignition point, spread, color, lift origin. In the
    // enlarged view horizontal and vertical positions are percentages.
    const score = closeup ? [
      [0, 16, 27, 17, gold, 22, 84], [.18, 85, 35, 19, ice, 79, 87],
      [.87, 65, 9, 12, pearl, 76, 50], [1.2, 11, 67, 13, blush, 17, 95],
      [1.86, 87, 73, 15, gold, 76, 97], [2.4, 24, 14, 18, blue, 15, 80],
      [2.88, 76, 17, 14, blush, 85, 69], [3.45, 15, 53, 21, gold, 21, 92],
      [4.0, 86, 49, 23, pearl, 77, 90], [4.6, 35, 89, 13, ice, 40, 100],
      [5.03, 71, 86, 13, blush, 75, 100], [5.36, 11, 21, 18, gold, 22, 88],
      [5.56, 49, 11, 17, pearl, 52, 62], [5.76, 87, 26, 18, gold, 70, 91]
    ] : [
      [0, 548, 170, 118, gold, 641, 390], [.24, 1086, 249, 143, gold, 950, 412],
      [.92, 780, 68, 98, ice, 940, 327], [1.24, 958, 336, 68, blue, 962, 424],
      [1.78, 1250, 204, 113, blush, 975, 404], [2.03, 604, 109, 107, pearl, 628, 363],
      [2.56, 639, 323, 66, gold, 653, 403], [2.94, 1068, 183, 148, ice, 966, 406],
      [3.54, 908, 81, 126, gold, 665, 268], [3.96, 554, 243, 102, blush, 643, 390],
      [4.54, 1161, 267, 100, gold, 962, 411], [4.96, 683, 87, 103, ice, 618, 398],
      [5.29, 535, 151, 132, gold, 639, 364], [5.54, 1060, 211, 159, pearl, 952, 412],
      [5.76, 840, 69, 110, gold, 970, 354]
    ];
    const shells = score.map(([start,x,y,r,color,sx,sy]) => {
      const n = Math.round((closeup ? 63 : 49) + random() * 16);
      const phase = random() * 6.28;
      const sparks = Array.from({length:n}, (_,i) => {
        const a = phase + (i + random() * .76) / n * 2 * Math.PI;
        const speed = (.75 + .39 * random()) * (i % 5 === 0 ? .37 : i % 4 === 0 ? .72 : 1);
        return {
          dx: Math.cos(a) * speed, dy: Math.sin(a) * speed,
          shade: i % 6 ? color : '#fff6ce',
          life: 1.00 + .70 * random(), width: 1.8 + 1.75 * random(),
          weight: .34 + random() * .37, delay: random() * .046, seed: random() * 8
        };
      });
      return {start, x,y,r,color,sx,sy,sparks, lift: .44 + random() * .19};
    });
    const dust = Array.from({length:95}, () => [random(),random(), random()*6.28, .7+random()*1.4]);

    function glow(c,x,y,r,color,opacity) {
      if (opacity <= 0) return;
      const g = c.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,color); g.addColorStop(.20,color+'94'); g.addColorStop(1,color+'00');
      c.globalAlpha = opacity; c.fillStyle = g;
      c.fillRect(x-r,y-r,r*2,r*2);
    }
    function stroke(c,x,y,xx,yy,width,color,alpha) {
      c.strokeStyle=color; c.lineWidth=width; c.globalAlpha=Math.min(1,alpha);
      c.beginPath(); c.moveTo(x,y); c.lineTo(xx,yy); c.stroke();
    }
    function paint(c,t,w,h) {
      c.clearRect(0,0,w,h);
      if (t < 0 || t >= length) return;
      c.save();
      let W = 1536, H = 1024;
      if (closeup) { W = w / Math.min(w,h) * 1024; H = h / Math.min(w,h) * 1024; }
      c.scale(w/W,h/H);
      c.lineCap = 'round';
      const gain = Math.min(1.65, Math.max(1, W * .43 / w));
      const fade = Math.min(1,t*4,(length-t)*2.6);
      if (!closeup) {
        // Exclude the person, the text on the screen, and the instruments.
        c.beginPath(); c.moveTo(452,0); c.lineTo(1500,0); c.lineTo(1440,354);
        c.lineTo(1035,367); c.lineTo(985,460); c.lineTo(511,412);
        c.lineTo(477,275); c.closePath();
        c.moveTo(932,287); c.ellipse(792,287,140,147,.03,0,Math.PI*2); c.closePath();
        c.clip('evenodd');
        glow(c,586,153,188,'#071024',fade*.59);
        glow(c,1120,201,273,'#071024',fade*.68);
        glow(c,799,60,232,'#071024',fade*.49);
      } else {
        c.fillStyle = '#ffe1a1';
        for (const [x,y,p,rad] of dust) {
          c.globalAlpha = (.45 + .32 * Math.sin(t*1.9+p))*fade;
          c.fillRect(x*W, y*H, rad, rad);
        }
      }
      c.globalCompositeOperation = 'lighter';
      for(const s of shells) {
        const local = t-s.start;
        if (local < 0 || local > s.lift + 1.8) continue;
        const x = closeup ? s.x*W/100 : s.x, y = closeup ? s.y*H/100 : s.y;
        const sx = closeup ? s.sx*W/100 : s.sx, sy = closeup ? s.sy*H/100 : s.sy;
        const r = closeup ? s.r * 10.24 : s.r;
        const age = local - s.lift;
        if (age < .27) {
          for(let i=0;i<18;i++) {
            const z = (local - i*.014)/s.lift;
            if (z < 0 || z>1) continue;
            const px = sx+(x-sx)*z, py=sy+(y-sy)*z*(1.41-.41*z);
            const a = (1-i/18) * fade;
            glow(c,px,py,i ? 5:13,s.color,a*.47);
            stroke(c,px,py,px+(sx-x)*.014,py+(sy-y)*.012, i?1.95:3.9, i?s.color:'#fff2cd',a*.97);
          }
        }
        if(age<0) continue;
        glow(c,x,y,r*1.1,s.color, .62*Math.exp(-2.1*age)*fade);
        glow(c,x,y,r*.34,'#ffda8c', .91*Math.exp(-3.3*age)*fade);
        glow(c,x,y,r*.13,'#fff9d5', .95*Math.exp(-2.8*age)*fade);
        for(const p of s.sparks) {
          const a = age-p.delay;
          if(a<0 || a>=p.life) continue;
          // Exponential drag and a gravity term bend the tails downward.
          const f = a / p.life;
          const intensity = (1-f*f) * (.91 + .09*Math.cos(a*12+p.seed)) * fade;
          const reach = 1-Math.exp(-2.85*a);
          let u = x + r*p.dx*reach, v = y + r*(p.dy*reach + p.weight*(a-reach/2.85));
          const headX = u, headY = v;
          const tail = Math.min(a,(.55+.14*f)*(.76+.04*p.seed));
          for(let i=1;i<=6;i++) {
            const prev=a-tail*i/6, q=1-Math.exp(-2.85*prev);
            const uu=x+r*p.dx*q, vv=y+r*(p.dy*q + p.weight*(prev-q/2.85));
            const width = gain*p.width*(1.10-.11*i);
            if (i<=3) stroke(c,u,v,uu,vv,width*2.3,p.shade,intensity*.116);
            stroke(c,u,v,uu,vv,width,p.shade,intensity*(1.17-i*.16));
            u=uu; v=vv;
          }
          if (p.seed<4.8) {
            glow(c,headX,headY,8.3*gain,s.color,intensity*.6);
            stroke(c,headX,headY,headX+.35,headY+.35,3.7*gain,'#fff8d5',intensity);
            if (p.seed<.72) {
              const glint = 2.5+4.7*Math.pow(Math.sin(5*a+p.seed*11),4);
              stroke(c,headX,headY-glint,headX,headY+glint,1.4,'#fff5ce',intensity*.9);
              stroke(c,headX-glint,headY,headX+glint,headY,1.4,'#fff5ce',intensity*.9);
            }
          }
        }
      }
      c.restore();
    }
    return paint;
  }

  const root = document.getElementById('ofa-ny27');
  if (!root || !window.requestAnimationFrame) return;
  const stage = root.querySelector('.ny-stage');
  const photo = stage.querySelector('img');
  const open = root.querySelector('.ny-open');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const icons = {
    Pause: '<path d="M6 4v12M14 4v12" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>',
    Resume: '<path fill="currentColor" d="M5 2.8 17 10 5 17.2Z"/>',
    Replay: '<path d="M3 9a7 7 0 1 1 1.4 5M3 3v6h6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
  };
  icons.Play = icons.Resume;

  function makePlayer(parent, closeup) {
    const canvas=parent.querySelector('canvas');
    const button=parent.querySelector('.ny-toggle');
    const ctx=canvas.getContext('2d');
    if(!ctx) return {visible(){},reset(){}};
    const draw=createDisplay(closeup);
    let time=0, live=false, playing=!reduced.matches, frame=0, last=0;
    const redraw = () => draw(ctx,time,canvas.width,canvas.height);
    function resize() {
      const pixel=Math.min(2,devicePixelRatio||1);
      const w=Math.round(canvas.clientWidth*pixel), h=Math.round(canvas.clientHeight*pixel);
      if (!w || !h || (canvas.width===w && canvas.height===h)) return;
      canvas.width=w; canvas.height=h; redraw();
    }
    function tick(now) {
      if (!last) last=now;
      if(now-last>=1000/32) {
        time=Math.min(length, time+Math.min(.1,(now-last)/1000)); last=now;
        redraw();
      }
      if(time>=length) { playing=false; update(); return; }
      frame=requestAnimationFrame(tick);
    }
    function update() {
      cancelAnimationFrame(frame); last=0;
      const verb=playing?'Pause':time>=length?'Replay':time>0?'Resume':'Play';
      const title=verb+' fireworks';
      button.title=title; button.setAttribute('aria-label',title);
      button.innerHTML='<svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20">'+icons[verb]+'</svg>'+(closeup?'<span>'+title+'</span>':'');
      if(live && playing && !document.hidden) frame=requestAnimationFrame(tick);
    }
    function reset() { time=0; playing=!reduced.matches; redraw(); update(); }
    function visible(value) { live=value; if(live) resize(); update(); }
    button.addEventListener('click',()=>{
      if(time>=length) time=0;
      playing=!playing; update();
    });
    button.hidden=false;
    if('ResizeObserver' in window) new ResizeObserver(resize).observe(parent);
    else window.addEventListener('resize',resize);
    document.addEventListener('visibilitychange',update);
    if(reduced.addEventListener) reduced.addEventListener('change',reset);
    else reduced.addListener(reset);
    update();
    return {visible,reset};
  }

  const player=makePlayer(stage,false);
  let inView=!('IntersectionObserver' in window), loaded=photo.complete && photo.naturalWidth>0, zoomed=false;
  const sync=()=>player.visible(inView && loaded && !zoomed);
  photo.addEventListener('load',()=>{ loaded=true; sync(); });
  if('IntersectionObserver' in window) {
    const observer=new IntersectionObserver(([entry])=>{
      inView=entry.isIntersecting && entry.intersectionRatio>=.15; sync();
    },{threshold:[0,.15]});
    observer.observe(stage);
  }
  sync();

  // The ordinary image link still works with JavaScript disabled.
  const card=document.createElement('dialog');
  if(!card.showModal) return;
  card.id='ofa-card27';
  card.setAttribute('aria-label','Happy New Year 2027');
  card.innerHTML='<canvas aria-hidden="true"></canvas>'+
    '<img class="ny-card" alt="Happy New Year 2027 in gold against a night sky lit by fireworks" width="1440" height="960">'+
    '<button type="button" class="ny-button ny-close" aria-label="Close greeting" autofocus><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4 16 16M16 4 4 16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>'+
    '<button type="button" class="ny-button ny-toggle" hidden aria-label="Play fireworks"></button>';
  document.body.append(card);
  const bigPlayer=makePlayer(card,true);
  const picture=card.querySelector('img');
  const enlarge=()=>{
    if(card.open) return;
    zoomed=true; sync();
    if(!picture.hasAttribute('src')) picture.src=open.href;
    card.showModal(); bigPlayer.reset(); bigPlayer.visible(true);
  };
  open.setAttribute('aria-haspopup','dialog');
  open.addEventListener('click',event=>{
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault(); enlarge();
  });
  stage.dataset.zoom='true';
  photo.addEventListener('click',enlarge);
  card.querySelector('.ny-close').addEventListener('click',()=>card.close());
  card.addEventListener('click',event=>{
    if(event.target!==card) return;
    const box=card.getBoundingClientRect();
    if(event.clientX<box.left || event.clientX>box.right || event.clientY<box.top || event.clientY>box.bottom) card.close();
  });
  card.addEventListener('close',()=>{ bigPlayer.visible(false); zoomed=false; sync(); });
})();
