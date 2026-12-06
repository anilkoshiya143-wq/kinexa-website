/* Kinexa interactive 3D implant viewer.
   Upgrades hero images (img.impl3d.himpl) on knee / hip replacement pages
   into drag-to-rotate 3D models. three.js is only downloaded when such an
   image is on screen; the static image stays visible as a fallback. */
const SEL = 'img.impl3d.himpl';
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
let libs = null;
function loadLibs(){
  return libs ||= Promise.all([
    import('./three.module.min.js'),
    import('./RoomEnvironment.js'),
    import('./RoundedBoxGeometry.js'),
  ]).then(([THREE, env, rb]) => ({THREE, RoomEnvironment: env.RoomEnvironment, RoundedBoxGeometry: rb.RoundedBoxGeometry}));
}
function webglOK(){ try { const c=document.createElement('canvas'); return !!(c.getContext('webgl2')||c.getContext('webgl')); } catch(e){ return false; } }

function buildModel(THREE, RoundedBoxGeometry, which){
// Materials
const chrome = new THREE.MeshPhysicalMaterial({color:0xeef1f5, metalness:1, roughness:0.16, clearcoat:0.6, clearcoatRoughness:0.08});
const titanium = new THREE.MeshPhysicalMaterial({color:0xb9bec6, metalness:1, roughness:0.42});
const poly = new THREE.MeshPhysicalMaterial({color:0xf4f7fb, metalness:0, roughness:0.32, clearcoat:0.5, clearcoatRoughness:0.25, sheen:0.4, sheenColor:new THREE.Color(0xdde8ff)});
const ceramic = new THREE.MeshPhysicalMaterial({color:0xf6eee6, metalness:0, roughness:0.06, clearcoat:1, clearcoatRoughness:0.03});
const bone = new THREE.MeshPhysicalMaterial({color:0xe3cc9f, metalness:0, roughness:0.62, sheen:0.25, sheenColor:new THREE.Color(0xfff3d6), sheenRoughness:0.6,
  transparent:true, opacity:(which==='knee'?0.72:0.58), depthWrite:false, side:THREE.DoubleSide});
const boneSolid = bone.clone(); boneSolid.transparent=false; boneSolid.opacity=1; boneSolid.depthWrite=true; boneSolid.side=THREE.FrontSide;

const root = new THREE.Group();
function add(geo, mat, cast=true){ const m=new THREE.Mesh(geo,mat); m.castShadow=cast&&!mat.transparent; m.receiveShadow=true; root.add(m); return m; }
function lathe(pts, seg=96){ return new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])), seg); }
function smoothPts(pts, n=80){ const c=new THREE.SplineCurve(pts.map(p=>new THREE.Vector2(p[0],p[1]))); return c.getPoints(n).map(v=>[Math.max(v.x,0.0001),v.y]); }

if (which==='knee') {
  // ---- Femur (above joint) ----
  const fem = add(lathe(smoothPts([[0.001,2.5],[0.31,2.5],[0.32,2.0],[0.36,1.6],[0.52,1.15],[0.62,0.85],[0.60,0.62],[0.001,0.60]])), bone);
  fem.scale.set(1.08,1,0.82);
  // condyle bone inside component
  for (const sx of [-0.33,0.33]) { const c=add(new THREE.SphereGeometry(0.44,48,32), bone); c.position.set(sx,0.48,-0.02); c.scale.set(0.7,1,1); }

  // ---- Femoral component (J-profile extrusions) ----
  const R=0.55, r=0.46, cy=0.48;
  function jShape(endAng){
    const s=new THREE.Shape();
    s.moveTo(0.40,1.02); s.lineTo(R*Math.cos(0.25), cy+R*Math.sin(0.25));
    s.absarc(0,cy,R,0.25,endAng,true);
    s.absarc(0,cy,r,endAng,0.25,false);
    s.lineTo(0.33,1.0); s.closePath(); return s;
  }
  const ext = {depth:0.46, bevelEnabled:true, bevelThickness:0.04, bevelSize:0.035, bevelSegments:8, curveSegments:72};
  for (const x0 of [0.58,-0.12]) {
    const g=new THREE.ExtrudeGeometry(jShape(-Math.PI*1.12), ext);
    g.rotateY(-Math.PI/2); // shape x -> anterior (+Z), extrusion -> -X
    const m=add(g, chrome); m.position.x = x0;
  }
  // anterior flange / trochlea bridging condyles
  // trochlear flange in two halves angled to form a central groove
  for (const side of [1,-1]) {
    const fl=new THREE.ExtrudeGeometry(jShape(-0.75), {...ext, depth:0.58});
    fl.rotateY(-Math.PI/2); // spans x 0 -> -0.58
    const flm=add(fl, chrome); flm.scale.x = side; flm.rotation.y = side*0.16;
  }
  // trochlear groove hint: slightly inset bar
  const gro=null&&add(new THREE.CylinderGeometry(0.06,0.06,0.62,32), chrome); 

  // ---- Tibial insert (polyethylene) ----
  const ins = add(new RoundedBoxGeometry(1.38,0.24,0.98,6,0.07), poly); ins.position.set(0,-0.20,0);
  // subtle dishes as darker lines? add raised central eminence
  const em = add(new RoundedBoxGeometry(0.22,0.12,0.5,4,0.05), poly); em.position.set(0,-0.04,-0.05);
  // ---- Tibial tray ----
  const tray = add(new RoundedBoxGeometry(1.44,0.08,1.02,6,0.035), chrome); tray.position.set(0,-0.36,0);
  const keel = add(new THREE.CylinderGeometry(0.14,0.06,0.95,48), chrome); keel.position.set(0,-0.86,0);
  for (const a of [-1,1]) { const fin=add(new RoundedBoxGeometry(0.42,0.5,0.05,3,0.02), chrome); fin.position.set(a*0.2,-0.62,0); fin.rotation.z=a*0.55; }

  // ---- Tibia + fibula ----
  const tib = add(lathe(smoothPts([[0.001,-0.42],[0.62,-0.42],[0.64,-0.6],[0.52,-1.0],[0.36,-1.6],[0.31,-2.0],[0.31,-2.6],[0.001,-2.6]])), bone);
  tib.scale.set(1.12,1,0.8);
  const fib = add(lathe(smoothPts([[0.001,-0.62],[0.13,-0.62],[0.15,-0.8],[0.09,-1.3],[0.08,-2.1],[0.09,-2.6],[0.001,-2.6]]),48), bone);
  fib.position.set(0.66,0,-0.18);
  root.position.y = 0.0;
} else {
  // ---- HIP ----
  const tilt = new THREE.Group(); root.add(tilt);
  // Ceramic head
  const head = add(new THREE.SphereGeometry(0.44,96,64), ceramic); head.position.set(0,0,0);
  // Acetabular cup: titanium shell + poly liner, opening rotated toward inferolateral
  const cupG = new THREE.Group(); root.add(cupG);
  const shell = new THREE.Mesh(new THREE.SphereGeometry(0.66,96,48,0,Math.PI*2,0,Math.PI/2), titanium); shell.castShadow=true;
  const shellIn = new THREE.Mesh(new THREE.SphereGeometry(0.585,96,48,0,Math.PI*2,0,Math.PI/2), titanium.clone()); shellIn.material.side=THREE.BackSide;
  const rimS = new THREE.Mesh(new THREE.RingGeometry(0.585,0.66,96), titanium.clone()); rimS.material.side=THREE.DoubleSide; rimS.rotation.x=Math.PI/2;
  const liner = new THREE.Mesh(new THREE.SphereGeometry(0.575,96,48,0,Math.PI*2,0,Math.PI/2), poly);
  const linerIn = new THREE.Mesh(new THREE.SphereGeometry(0.455,96,48,0,Math.PI*2,0,Math.PI/2), poly.clone()); linerIn.material.side=THREE.BackSide;
  const linerRim = new THREE.Mesh(new THREE.RingGeometry(0.455,0.585,96), poly.clone()); linerRim.material.side=THREE.DoubleSide; linerRim.rotation.x=Math.PI/2; linerRim.position.y=-0.02;
  // screw holes on shell
  for (const [t,p] of [[0.5,0.8],[0.9,2.6],[0.6,4.3]]) {
    const h=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,0.02,24), new THREE.MeshStandardMaterial({color:0x555b63,metalness:1,roughness:0.5}));
    const v=new THREE.Vector3().setFromSphericalCoords(0.662,t,p); h.position.copy(v); h.lookAt(v.clone().multiplyScalar(2)); h.rotateX(Math.PI/2); shell.add(h);
  }
  [shell,shellIn,rimS,liner,linerIn,linerRim].forEach(m=>{m.receiveShadow=true; cupG.add(m);});
  cupG.position.set(0,0,0);
  cupG.rotation.z = 0.78; // ~45° abduction, opening down-lateral
  cupG.rotation.x = -0.15;

  // Neck + trunnion from head toward stem
  const neckDir = new THREE.Vector3(0.62,-0.62,0).normalize();
  const neckLen = 0.72;
  const neck = add(new THREE.CylinderGeometry(0.13,0.17,neckLen,48), chrome);
  neck.position.copy(neckDir.clone().multiplyScalar(neckLen/2+0.32));
  neck.quaternion.setFromUnitVectors(new THREE.Vector3(0,-1,0), neckDir);

  // Stem: extruded tapered profile
  const s = new THREE.Shape();
  s.moveTo(0.62,-0.92);
  s.bezierCurveTo(0.50,-1.35, 0.50,-1.8, 0.52,-2.3);
  s.lineTo(0.60,-3.85);
  s.quadraticCurveTo(0.69,-4.0, 0.78,-3.85);
  s.lineTo(0.98,-1.75);
  s.bezierCurveTo(1.05,-1.2, 1.12,-1.0, 1.16,-0.92);
  s.lineTo(1.08,-0.70);
  s.lineTo(0.90,-0.64);
  s.closePath();
  const sg = new THREE.ExtrudeGeometry(s, {depth:0.26, bevelEnabled:true, bevelThickness:0.07, bevelSize:0.07, bevelSegments:10, curveSegments:64});
  sg.translate(0,0,-0.13);
  add(sg, chrome);
  // porous proximal coating band
  const coat = new THREE.Shape();
  coat.moveTo(0.555,-1.15); coat.bezierCurveTo(0.52,-1.4,0.51,-1.6,0.515,-1.9); coat.lineTo(1.0,-1.9); coat.lineTo(1.06,-1.15); coat.closePath();
  const cg = new THREE.ExtrudeGeometry(coat,{depth:0.42,bevelEnabled:true,bevelThickness:0.02,bevelSize:0.02,bevelSegments:3});
  cg.translate(0,0,-0.21); add(cg, titanium);

  // Ghosted proximal femur around stem
  const shaft = add(lathe(smoothPts([[0.001,-4.15],[0.40,-4.15],[0.38,-3.0],[0.42,-2.0],[0.58,-1.3],[0.70,-0.95],[0.001,-0.9]])), bone);
  shaft.position.set(0.80,-0.15,0); shaft.scale.set(1,1,0.85);
  const gt = add(new THREE.SphereGeometry(0.34,48,32), bone); gt.position.set(1.18,-1.0,-0.05); gt.scale.set(0.9,1.3,0.9);
  const lt = add(new THREE.SphereGeometry(0.16,32,24), bone); lt.position.set(0.45,-1.7,-0.12);
}


  return root;
}

function css(){
  if (document.getElementById('impl3d-viewer-css')) return;
  const st=document.createElement('style'); st.id='impl3d-viewer-css';
  st.textContent = `.v3d{position:relative;width:100%;max-width:340px;margin-left:auto;aspect-ratio:3/4;touch-action:pan-y;cursor:grab;user-select:none;-webkit-user-select:none;outline:none;border-radius:14px}
.v3d:focus-visible{box-shadow:0 0 0 3px #FFD007}
.v3d.drag{cursor:grabbing}.v3d>img.impl3d{position:absolute;inset:0;width:100%;height:100%;animation:none!important;transition:opacity .5s}
.v3d canvas{position:absolute;inset:0;width:100%!important;height:100%!important;opacity:0;transition:opacity .6s}
.v3d.ready canvas{opacity:1}.v3d.ready>img.impl3d{opacity:0}
.v3d .v3dhint{position:absolute;left:50%;bottom:6px;transform:translateX(-50%);display:flex;align-items:center;gap:6px;white-space:nowrap;font:600 13px/1 "Outfit",system-ui,sans-serif;color:#fff;background:rgba(0,30,80,.55);backdrop-filter:blur(4px);padding:7px 12px;border-radius:999px;pointer-events:none;opacity:0;transition:opacity .4s}
.v3d.ready .v3dhint{opacity:1}.v3d.used .v3dhint{opacity:0}
.v3d .v3dbtns{position:absolute;right:4px;top:4px;display:flex;flex-direction:column;gap:6px;opacity:0;transition:opacity .4s}
.v3d.ready .v3dbtns{opacity:1}
.v3d .v3dbtns button{width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.92);color:#0055C0;font:700 18px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 10px rgba(0,0,0,.2);display:grid;place-items:center}
.v3d .v3dbtns button:hover{background:#fff}`;
  document.head.appendChild(st);
}

async function upgrade(img){
  if (img.dataset.v3d) return; img.dataset.v3d='1';
  const which = img.classList.contains('hip') ? 'hip' : 'knee';
  css();
  const box=document.createElement('div');
  box.className='v3d'; box.tabIndex=0; box.setAttribute('role','img');
  box.setAttribute('aria-label', img.alt + '. Interactive 3D model: drag, or use the arrow keys, to rotate.');
  img.replaceWith(box); box.appendChild(img);
  let mods; try { mods = await loadLibs(); } catch(e){ return; }
  const {THREE, RoomEnvironment, RoundedBoxGeometry} = mods;

  const renderer = new THREE.WebGLRenderer({antialias:true, alpha:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1, 2));
  renderer.setClearColor(0x000000,0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  box.appendChild(renderer.domElement);
  renderer.domElement.setAttribute('aria-hidden','true');

  const scene = new THREE.Scene(); scene.environmentIntensity = 1.35;
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; pmrem.dispose();
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(3,5,6); key.castShadow=true;
  key.shadow.mapSize.set(1024,1024); Object.assign(key.shadow.camera,{left:-4,right:4,top:5,bottom:-5}); key.shadow.bias=-0.0005;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x9cc4ff, 2.4); rim.position.set(-5,2,-4); scene.add(rim);
  const rim2 = new THREE.DirectionalLight(0xffe7a8, 1.0); rim2.position.set(5,-1,-3); scene.add(rim2);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x334466, 0.5));
  // lights stay fixed to the camera view while the model turns

  const root = buildModel(THREE, RoundedBoxGeometry, which);
  const bb = new THREE.Box3().setFromObject(root);
  const ctr = bb.getCenter(new THREE.Vector3()), size = bb.getSize(new THREE.Vector3());
  root.position.sub(ctr);
  const pivot = new THREE.Group(); pivot.add(root); scene.add(pivot);
  const radius = Math.max(size.x, size.z) * 0.5;

  const cam = new THREE.PerspectiveCamera(24, 3/4, 0.1, 100);
  const half = THREE.MathUtils.degToRad(12);
  function frame(){
    const w = box.clientWidth||300, h = box.clientHeight||400;
    renderer.setSize(w, h, false); cam.aspect = w/h;
    // fit height, and width of the widest the model gets while spinning
    const d = Math.max(size.y/2/Math.tan(half), (radius*1.1)/Math.tan(half)/cam.aspect) * 1.1 + radius;
    cam.position.set(0,0,d); cam.lookAt(0,0,0); cam.updateProjectionMatrix();
  }
  frame();

  const START_YAW = which==='knee' ? 0.5 : -0.18;
  let yaw = START_YAW, pitch = which==='knee' ? 0.22 : 0.08, vYaw = 0;
  let auto = !reduced, dragging = false, lastX=0, lastY=0, visible = true, dirty = true, idleT;
  const clampP = p => Math.max(-0.6, Math.min(0.7, p));

  function markUsed(){ box.classList.add('used'); auto = false; clearTimeout(idleT); if(!reduced) idleT = setTimeout(()=>{ auto = true; loop(); }, 6000); }
  box.addEventListener('pointerdown', e => {
    dragging = true; lastX = e.clientX; lastY = e.clientY; vYaw = 0; box.classList.add('drag');
    box.setPointerCapture(e.pointerId); markUsed(); loop();
  });
  box.addEventListener('pointermove', e => {
    if (!dragging) return;
    const dx = e.clientX - lastX, dy = e.clientY - lastY; lastX = e.clientX; lastY = e.clientY;
    vYaw = dx * 0.012; yaw += vYaw;
    if (e.pointerType !== 'touch') pitch = clampP(pitch + dy * 0.008); // on phones vertical swipe scrolls the page
    dirty = true; loop();
  });
  const end = e => { if(!dragging) return; dragging = false; box.classList.remove('drag'); try{box.releasePointerCapture(e.pointerId)}catch(_){} loop(); };
  box.addEventListener('pointerup', end); box.addEventListener('pointercancel', end);
  box.addEventListener('keydown', e => {
    const k = e.key; let hit = true;
    if (k==='ArrowLeft') yaw -= 0.25; else if (k==='ArrowRight') yaw += 0.25;
    else if (k==='ArrowUp') pitch = clampP(pitch-0.15); else if (k==='ArrowDown') pitch = clampP(pitch+0.15);
    else hit = false;
    if (hit){ e.preventDefault(); markUsed(); dirty = true; loop(); }
  });

  // rotate buttons
  const btns = document.createElement('div'); btns.className='v3dbtns';
  const mk = (label, txt, fn) => { const b=document.createElement('button'); b.type='button'; b.setAttribute('aria-label',label); b.textContent=txt;
    b.addEventListener('pointerdown', e=>e.stopPropagation()); b.addEventListener('click', e=>{ e.stopPropagation(); fn(); markUsed(); dirty=true; loop(); }); btns.appendChild(b); };
  mk('Rotate left', '↺', ()=>{ yaw -= Math.PI/4; });
  mk('Rotate right', '↻', ()=>{ yaw += Math.PI/4; });
  mk('Reset view', '⌂', ()=>{ yaw = START_YAW; pitch = which==='knee' ? 0.22 : 0.08; vYaw = 0; });
  box.appendChild(btns);
  const hint = document.createElement('div'); hint.className='v3dhint';
  hint.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 11l-4 4 4 4"/><path d="M17 11l4 4-4 4"/><path d="M3 15h18"/></svg>Drag to rotate';
  box.appendChild(hint);

  let raf = 0, last = performance.now();
  function step(now){
    raf = 0; const dt = Math.min(0.05, (now-last)/1000); last = now;
    if (!visible) return;
    if (!dragging && Math.abs(vYaw) > 0.0005){ yaw += vYaw; vYaw *= 0.92; dirty = true; }
    if (auto && !dragging){ yaw += dt*0.45; dirty = true; }
    if (dirty){ pivot.rotation.set(pitch, yaw, 0); renderer.render(scene, cam); dirty = false; }
    if (auto || dragging || Math.abs(vYaw) > 0.0005) loop();
  }
  function loop(){ if (!raf) raf = requestAnimationFrame(step); }
  new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible){ last = performance.now(); dirty = true; loop(); } }).observe(box);
  new ResizeObserver(() => { frame(); dirty = true; loop(); }).observe(box);
  pivot.rotation.set(pitch, yaw, 0); renderer.render(scene, cam);
  box.classList.add('ready'); loop();
}

function scan(){
  document.querySelectorAll(SEL).forEach(img => { if (!img.dataset.v3d) io.observe(img); });
}
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => {
  es.forEach(e => { if (e.isIntersecting){ io.unobserve(e.target); upgrade(e.target); } });
}, {rootMargin:'200px'}) : null;
if (io && webglOK()){
  scan();
  new MutationObserver(scan).observe(document.body, {childList:true, subtree:true});
}
