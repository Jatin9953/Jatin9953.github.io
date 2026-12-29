'use strict';
const projects={
 sentinel:{category:'Machine learning · Full stack',title:'SentinelEdu',description:'An AI-assisted system for handwritten assignment assessment, designed to support teachers rather than replace their judgment.',points:['Fine-tuned TrOCR to transcribe handwritten responses, then used Sentence-BERT and FAISS to retrieve relevant passages from teacher notes.','Implemented a Python scoring engine that verifies evidence from student answers before assigning marks.','Added three levels of plagiarism detection and mandatory teacher review before grades are finalized.','Built separate student and teacher dashboards; ran 426 automated tests with pytest and Streamlit AppTest, plus end-to-end checks on synthetic data.'],tags:['Python','PyTorch','TrOCR','Sentence-BERT','FAISS','SQLite','Streamlit','pytest']},
 face:{category:'Computer vision · Full stack',title:'Face Recognition Attendance System',description:'A webcam-based attendance application combining face recognition with role-based data access.',points:['Used dlib for face alignment and FaceNet / ArcFace embeddings for recognition from a live webcam feed.','Implemented attendance workflows and REST APIs with role-based access to records and logs.','Integrated a React interface with Node.js, Flask and MongoDB.'],tags:['React','Node.js','Flask','MongoDB','dlib','FaceNet','ArcFace']},
 medical:{category:'Machine learning · Research',title:'Medical Image Classification',description:'A comparative study of neural network architectures for classification on the PathMNIST dataset.',points:['Compared convolutional neural networks incorporating CBAM, squeeze-and-excitation blocks and self-attention.','Evaluated each model with accuracy, precision, recall and F1 score.','Used Python and PyTorch to develop and compare the architectures.'],tags:['Python','PyTorch','PathMNIST','CNN','Attention']},
 chat:{category:'Full stack · Real-time systems',title:'Real-Time Chat Application',description:'A real-time messaging application with persistent conversation history and secure user authentication.',points:['Developed a React chat interface with live message delivery using Socket.IO.','Persisted conversation history using MongoDB and built server functionality using Express.js and Node.js.','Implemented JWT authentication and bcrypt password hashing.'],tags:['React','Node.js','Express.js','MongoDB','Socket.IO','JWT','bcrypt']}
};
const dialog=document.querySelector('#project-dialog');
let activeTrigger=null;
document.querySelectorAll('[data-project]').forEach(btn=>btn.addEventListener('click',()=>{
 const p=projects[btn.dataset.project];activeTrigger=btn;
 document.querySelector('#dialog-category').textContent=p.category.toUpperCase();
 document.querySelector('#dialog-title').textContent=p.title;
 document.querySelector('#dialog-description').textContent=p.description;
 const list=document.querySelector('#dialog-points');list.replaceChildren(...p.points.map(point=>{const li=document.createElement('li');li.textContent=point;return li}));
 document.querySelector('#dialog-tags').replaceChildren(...p.tags.map(tag=>{const span=document.createElement('span');span.textContent=tag;return span}));
 dialog.showModal();document.querySelector('.dialog-close').focus();
}));
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>activeTrigger?.focus());
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#navlinks');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')}
menu.addEventListener('click',()=>{let open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
document.querySelector('#copy-email').addEventListener('click',async()=>{let status=document.querySelector('#copy-status');try{await navigator.clipboard.writeText('jatinkvs2005@gmail.com');status.textContent='Email address copied.'}catch{status.textContent='Copy this address: jatinkvs2005@gmail.com'}});
const heatmap=document.querySelector('#heatmap');
for(let i=0;i<100;i++){let cell=document.createElement('i');let x=i%10,y=Math.floor(i/10);let v=(Math.sin(x*1.37+y*.83)*.3+Math.cos(y*1.65-x*.61)*.25+.5);cell.style.background='hsl('+ (285-75*v) +' '+(25+32*v)+'% '+(19+42*v)+'%)';heatmap.append(cell)}
// The gaze is updated separately from the decorative scene: tiny eye
// canvases, a cached iris texture, and frame-rate-independent damping.
(() => {
  const scene = document.getElementById('home');
  const stage = document.querySelector('.hero-visual');
  const starCanvas = document.getElementById('starfield');
  const globeCanvas = document.getElementById('core');
  const avatarSpace = document.getElementById('avatar-space');
  const face = document.getElementById('avatar-head');
  const avatar = face?.querySelector('img');
  const leftEye = document.getElementById('avatar-eye-left');
  const rightEye = document.getElementById('avatar-eye-right');
  if (!scene || !stage || !avatarSpace || !face || !avatar || !leftEye || !rightEye) return;
  const stars = starCanvas.getContext('2d'), globe = globeCanvas.getContext('2d');
  if (!stars || !globe) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const TAU = Math.PI * 2;
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const state = { targetX: 0, targetY: 0, eyeX: 0, eyeY: 0, convergence: 0, targetConvergence: 0 };
  let visible = true, frame = 0, lastTime = 0, lastScene = -Infinity, elapsed = 0;
  let starW = 0, starH = 0, globeW = 0, globeH = 0, anchor = null, pointer = null, eyesReady = false;
  let seed = 47231;
  const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const starPoints = Array.from({ length: 160 }, () => ({ x: rand(), y: rand(), r: rand() * 1.25 + .25, brightness: rand() * .54 + .14, phase: rand() * TAU }));
  const rings = [];
  for (let k = 1; k < 15; k++) {
    const lat = -Math.PI / 2 + k * Math.PI / 15;
    rings.push(Array.from({ length: 73 }, (_, i) => {
      const lon = i / 72 * TAU; return [Math.cos(lat) * Math.cos(lon), Math.sin(lat), Math.cos(lat) * Math.sin(lon)];
    }));
  }
  for (let k = 0; k < 24; k++) {
    const lon = k / 24 * TAU;
    rings.push(Array.from({ length: 37 }, (_, i) => {
      const lat = -Math.PI / 2 + i / 36 * Math.PI; return [Math.cos(lat) * Math.cos(lon), Math.sin(lat), Math.cos(lat) * Math.sin(lon)];
    }));
  }
  const eyeDefs = [
    { canvas: leftEye, left: 486, top: 402, x: 550.5, y: 440.8, sign: 1, contour: [[492,441],[504,423,520,415,540,416],[566,414,583,431,596,457],[572,466,550,468,529,465],[513,463,500,454,492,441]] },
    { canvas: rightEye, left: 696, top: 399, x: 747.7, y: 437.2, sign: -1, contour: [[701.5,454],[715,429,731,415,751,413.8],[774,413,795,422,806.6,437],[798,449,786,458.5,769,462],[747,465,719,462,701.5,454]] }
  ];
  const eyeLayers = [];
  function createSurface(w, h) {
    const canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h; return canvas;
  }
  function eyePath(m) {
    const path = new Path2D(), [start, ...curves] = m.contour;
    path.moveTo(start[0] - m.left, start[1] - m.top);
    for (const c of curves) path.bezierCurveTo(c[0]-m.left, c[1]-m.top, c[2]-m.left, c[3]-m.top, c[4]-m.left, c[5]-m.top);
    path.closePath(); return path;
  }
  function prepareEyes() {
    if (eyesReady || !avatar.complete || !avatar.naturalWidth) return;
    for (const m of eyeDefs) {
      const ctx = m.canvas.getContext('2d');
      if (!ctx) continue;
      const path = eyePath(m), cx = m.x - m.left, cy = m.y - m.top;
      const sclera = createSurface(m.canvas.width, m.canvas.height);
      const sc = sclera.getContext('2d');
      // The original eyelid contours are retained; a softly shaded sclera
      // is cached once rather than redrawn and shaded for every cursor move.
      sc.save(); sc.clip(path);
      const gradient = sc.createLinearGradient(0, cy - 28, 0, cy + 29);
      gradient.addColorStop(0, '#ad978f'); gradient.addColorStop(.24, '#d7c9c4');
      gradient.addColorStop(.56, '#e9ded9'); gradient.addColorStop(.84, '#dfd0cb'); gradient.addColorStop(1, '#a98c83');
      sc.fillStyle = gradient; sc.fillRect(0, 0, sclera.width, sclera.height);
      sc.restore();
      // Cache a real, cropped iris/pupil texture from the supplied avatar.
      // A feathered outer ring fills the tiny areas that were hidden by its original lids.
      const iris = createSurface(64, 64), ic = iris.getContext('2d');
      const radial = ic.createRadialGradient(30, 29, 6, 32, 32, 28.5);
      radial.addColorStop(0, '#1c1315'); radial.addColorStop(.48, '#543524');
      radial.addColorStop(.85, '#6b432d'); radial.addColorStop(1, '#241715');
      ic.fillStyle = radial; ic.beginPath(); ic.arc(32, 32, 28.5, 0, TAU); ic.fill();
      const original = createSurface(64, 64), oc = original.getContext('2d');
      oc.drawImage(avatar, m.x - 25.5, m.y - 25.5, 51, 51, 6.5, 6.5, 51, 51);
      oc.globalCompositeOperation = 'destination-in';
      const feather = oc.createRadialGradient(32, 32, 19.4, 32, 32, 24.5);
      feather.addColorStop(0, '#fff'); feather.addColorStop(1, '#ffffff00');
      oc.fillStyle = feather; oc.fillRect(0, 0, 64, 64);
      ic.drawImage(original, 0, 0);
      eyeLayers.push({ ...m, ctx, path, sclera, iris, cx, cy, drawnX: NaN, drawnY: NaN });
    }
    eyesReady = eyeLayers.length === 2;
    renderGaze(true);
  }
  avatar.addEventListener('load', prepareEyes, { once: true });
  function renderGaze(force = false) {
    if (reduce.matches) {
      for (const m of eyeLayers) m.ctx.clearRect(0, 0, m.canvas.width, m.canvas.height);
      return;
    }
    // The portrait is completely still. Only the eyes follow the cursor.
    const gx = state.eyeX, gy = state.eyeY;
    if (eyesReady) {
      for (const m of eyeLayers) {
        const x = m.cx + gx * 19.5 + m.sign * state.convergence;
        const y = m.cy + gy * 10.8;
        if (!force && Math.abs(x - m.drawnX) < .035 && Math.abs(y - m.drawnY) < .035) continue;
        m.drawnX = x; m.drawnY = y;
        m.ctx.clearRect(0, 0, m.canvas.width, m.canvas.height);
        m.ctx.drawImage(m.sclera, 0, 0);
        m.ctx.save(); m.ctx.clip(m.path);
        m.ctx.drawImage(m.iris, x - 32, y - 32);
        m.ctx.restore();
      }
    }
  }
  function setAnchor() {
    const r = avatarSpace.getBoundingClientRect();
    // The fixation point is the actual eye midpoint, not the center of the globe.
    anchor = { x: r.left + r.width * .495, y: r.top + r.height * .365, depth: Math.max(135, r.width * .60) };
    if (pointer) aimAt(pointer.x, pointer.y);
  }
  function aimAt(x, y) {
    if (!anchor) return;
    const dx = x - anchor.x, dy = y - anchor.y, d = Math.hypot(dx, dy, anchor.depth);
    state.targetX = dx / d; state.targetY = dy / d;
    state.targetConvergence = 1.8 * Math.exp(-(dx * dx + dy * dy) / (anchor.depth * anchor.depth * .5));
  }
  function track(e) {
    if (reduce.matches || !visible) return;
    if (e.pointerType === 'touch' && e.type === 'pointermove' && e.buttons === 0) return;
    pointer = { x: e.clientX, y: e.clientY }; aimAt(pointer.x, pointer.y);
  }
  function neutral() {
    pointer = null; state.targetX = 0; state.targetY = 0; state.targetConvergence = 0;
  }
  function sizeCanvas(canvas, ctx) {
    const rect = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr); canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); return [rect.width, rect.height];
  }
  function renderStars(t) {
    stars.clearRect(0, 0, starW, starH);
    for (let i = 0, count = starW < 600 ? 100 : 160; i < count; i++) {
      const p = starPoints[i], x = p.x * starW, y = p.y * starH;
      const a = p.brightness * (.82 + .18 * Math.sin(p.phase + t * .00055));
      stars.beginPath(); stars.arc(x, y, p.r, 0, TAU);
      stars.fillStyle = 'rgba(204,190,255,' + a + ')'; stars.fill();
      if (p.r > 1.25) { stars.beginPath(); stars.arc(x, y, p.r * 2.8, 0, TAU); stars.fillStyle = 'rgba(171,141,255,' + a * .10 + ')'; stars.fill(); }
    }
  }
  function renderGlobe(t) {
    globe.clearRect(0, 0, globeW, globeH);
    if (!globeW || !globeH) return;
    const cx = globeW / 2, cy = globeH * .46, r = Math.min(globeW, globeH) * .405;
    const glow = globe.createRadialGradient(cx, cy, 0, cx, cy, r * 1.28);
    glow.addColorStop(0, 'rgba(168,128,255,.09)'); glow.addColorStop(.68, 'rgba(139,104,246,.035)'); glow.addColorStop(1, 'rgba(138,98,255,0)');
    globe.fillStyle = glow; globe.fillRect(0, 0, globeW, globeH);
    const lon = .3 + t * .00012, tilt = .12;
    const cosLon = Math.cos(lon), sinLon = Math.sin(lon), cosTilt = Math.cos(tilt), sinTilt = Math.sin(tilt);
    // Batch segments by depth into just six strokes, rather than thousands
    // of separate draw calls competing with the avatar's animation.
    const bands = Array.from({ length: 6 }, () => new Path2D());
    function project(p) {
      let [x, y, z] = p;
      [x, z] = [x * cosLon + z * sinLon, -x * sinLon + z * cosLon];
      [y, z] = [y * cosTilt - z * sinTilt, y * sinTilt + z * cosTilt];
      const factor = 4.8 / (4.8 - z); return [cx + x * r * factor, cy + y * r * factor, z];
    }
    for (const ring of rings) {
      let p = project(ring[0]);
      for (let i = 1; i < ring.length; i++) {
        const q = project(ring[i]), a = (p[2] + q[2]) / 2;
        const band = bands[clamp(Math.floor((a + 1) * 3), 0, 5)];
        band.moveTo(p[0], p[1]); band.lineTo(q[0], q[1]); p = q;
      }
    }
    const alphas = [.075, .09, .12, .205, .265, .335];
    for (let i = 0; i < bands.length; i++) {
      globe.lineWidth = i < 3 ? .65 : 1.03;
      globe.strokeStyle = 'rgba(180,153,255,' + alphas[i] + ')'; globe.stroke(bands[i]);
    }
    globe.save(); globe.translate(cx, cy); globe.rotate(-.47);
    globe.beginPath(); globe.ellipse(0, 0, r * 1.19, r * .39, 0, 0, TAU);
    globe.strokeStyle = '#ae91ff78'; globe.lineWidth = 1; globe.stroke();
    const orbit = t * .00034 + 1.7, x = Math.cos(orbit) * r * 1.19, y = Math.sin(orbit) * r * .39;
    globe.beginPath(); globe.arc(x, y, 3.1, 0, TAU); globe.shadowBlur = 13; globe.shadowColor = '#b7a0ff'; globe.fillStyle = '#d4c4ff'; globe.fill(); globe.restore();
  }
  function renderScene(t) { renderStars(t); renderGlobe(t); }
  function resize() {
    [starW, starH] = sizeCanvas(starCanvas, stars); [globeW, globeH] = sizeCanvas(globeCanvas, globe);
    setAnchor(); renderScene(elapsed);
  }
  window.addEventListener('pointermove', track, { passive: true });
  scene.addEventListener('pointerdown', track, { passive: true });
  window.addEventListener('scroll', setAnchor, { passive: true });
  document.documentElement.addEventListener('pointerleave', neutral, { passive: true });
  window.addEventListener('blur', neutral);
  function loop(now) {
    if (!visible || reduce.matches || document.hidden) { frame = 0; lastTime = 0; return; }
    const dt = lastTime ? Math.min(now - lastTime, 48) : 16.7;
    lastTime = now; elapsed += dt;
    // Fast but continuous eye motion; the head is static.
    const eyeEase = 1 - Math.exp(-dt / 72);
    state.eyeX += (state.targetX - state.eyeX) * eyeEase; state.eyeY += (state.targetY - state.eyeY) * eyeEase;
    state.convergence += (state.targetConvergence - state.convergence) * eyeEase;
    renderGaze();
    // Gaze uses every display frame; the much heavier decorative scene is capped.
    if (now - lastScene >= 1000 / 24) { renderScene(elapsed); lastScene = now; }
    frame = requestAnimationFrame(loop);
  }
  function start() {
    if (reduce.matches) {
      neutral(); state.eyeX = state.eyeY = state.convergence = 0;
      renderGaze(true); renderScene(0); return;
    }
    if (!frame && visible && !document.hidden) { lastTime = 0; renderGaze(true); frame = requestAnimationFrame(loop); }
  }
  new ResizeObserver(resize).observe(scene);
  new ResizeObserver(resize).observe(stage);
  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    if (!visible) neutral();
    else setAnchor();
    start();
  }, { threshold: 0 }).observe(scene);
  document.addEventListener('visibilitychange', start);
  reduce.addEventListener('change', start);
  prepareEyes(); resize(); start();
})();
const headings=[...document.querySelectorAll('#home,#work,#about,#experience,#contact')];
if('IntersectionObserver' in window){const activeObserver=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting)nav.querySelectorAll('a').forEach(link=>link.classList.toggle('active',link.hash==='#'+e.target.id))},{rootMargin:'-15% 0px -60% 0px'});headings.forEach(h=>activeObserver.observe(h))}
