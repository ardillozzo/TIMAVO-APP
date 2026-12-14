/* Timmy in 3D: costruito con forme semplici (three.js), si gira col dito, saluta, sbatte gli occhi
   e segue lo sguardo. Si carica solo quando serve e libera la memoria quando non si vede più. */
(function () {
"use strict";
let threeP = null;
function loadThree() {
  if (window.THREE) return Promise.resolve(window.THREE);
  if (!threeP) threeP = new Promise((ok, ko) => { const s = document.createElement("script"); s.src = "lib/three.min.js"; s.onload = () => ok(window.THREE); s.onerror = ko; document.head.appendChild(s); });
  return threeP;
}
function webgl() { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch (e) { return false; } }
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;

function build(THREE, hat) {
  // colori corretti (altrimenti risultano sbiaditi)
  if (THREE.ColorManagement) { if ("legacyMode" in THREE.ColorManagement) THREE.ColorManagement.legacyMode = false; else THREE.ColorManagement.enabled = true; }
  const Y = new THREE.MeshStandardMaterial({ color: 0xf6c400, roughness: .42, metalness: .02 });
  const K = new THREE.MeshStandardMaterial({ color: 0x141414, roughness: .55 });
  const W = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .5 });
  const G = new THREE.MeshStandardMaterial({ color: 0xf3f1ea, roughness: .65 });
  const GOLD = new THREE.MeshStandardMaterial({ color: 0xf2b705, roughness: .3, metalness: .55 });
  const RED = new THREE.MeshStandardMaterial({ color: 0xd8312a, roughness: .7 });
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const ext = (shape, depth, bev, mat) => { const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 4, curveSegments: 8 }); g.translate(0, 0, -depth / 2); return new THREE.Mesh(g, mat); };

  // corpo nero: casetta + gambo della T, visto di lato e da dietro è nero come il Timmy vero
  const s = new THREE.Shape();
  s.moveTo(-.4, -1.0); s.lineTo(.4, -1.0); s.lineTo(.4, .12); s.lineTo(.78, .18); s.lineTo(.78, .95); s.lineTo(0, 1.5); s.lineTo(-.78, .95); s.lineTo(-.78, .18); s.lineTo(-.4, .12); s.closePath();
  const core = ext(s, .44, .07, K); body.add(core);
  // facciata gialla (sotto il tetto)
  const f = new THREE.Shape();
  f.moveTo(-.36, -.98); f.lineTo(.36, -.98); f.lineTo(.36, .1); f.quadraticCurveTo(.4, .2, .74, .2); f.lineTo(.74, .9); f.lineTo(-.74, .9); f.lineTo(-.74, .2); f.quadraticCurveTo(-.4, .2, -.36, .1); f.closePath();
  const face = ext(f, .06, .05, Y); face.position.z = .27; body.add(face);
  // tetto giallo con lo spessore, sporgente
  const roofSlab = (side) => { const g = new THREE.BoxGeometry(1.12, .13, .66); const m = new THREE.Mesh(g, Y); m.position.set(side * .41, 1.22, 0); m.rotation.z = side * -.62; return m; };
  body.add(roofSlab(-1), roofSlab(1));
  const ridge = new THREE.Mesh(new THREE.CylinderGeometry(.075, .075, .66, 16), Y); ridge.rotation.x = Math.PI / 2; ridge.position.set(0, 1.56, 0); body.add(ridge);
  // camino
  const ch = new THREE.Mesh(new THREE.BoxGeometry(.2, .42, .2), Y); ch.position.set(.46, 1.48, -.05); body.add(ch);
  const chT = new THREE.Mesh(new THREE.BoxGeometry(.25, .07, .25), K); chT.position.set(.46, 1.7, -.05); body.add(chT);
  // occhi
  const eyes = new THREE.Group(); body.add(eyes);
  const mkEye = x => {
    const e = new THREE.Group(); e.position.set(x, .62, .38);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(.16, 24, 16), W); ball.scale.set(1, 1.18, .5); e.add(ball);
    const pup = new THREE.Mesh(new THREE.SphereGeometry(.085, 20, 14), K); pup.scale.set(1, 1.2, .5); pup.position.set(x > 0 ? .02 : .02, -.01, .06); e.add(pup);
    const hl = new THREE.Mesh(new THREE.SphereGeometry(.026, 10, 8), W); hl.position.set(.04, .05, .1); e.add(hl);
    const brow = new THREE.Mesh(new THREE.TorusGeometry(.17, .014, 6, 24, Math.PI * .7), K); brow.position.set(0, .02, .04); brow.rotation.z = Math.PI * .15; e.add(brow);
    e.userData = { ball, pup, hl }; eyes.add(e); return e;
  };
  const eL = mkEye(-.24), eR = mkEye(.24);
  // naso a "c" e sorriso
  const nose = new THREE.Mesh(new THREE.TorusGeometry(.045, .013, 6, 16, Math.PI * 1.4), K); nose.position.set(-.01, .43, .365); nose.rotation.z = Math.PI * .3; body.add(nose);
  const smile = new THREE.Mesh(new THREE.TorusGeometry(.27, .02, 8, 32, Math.PI * .72), K); smile.position.set(0, .5, .362); smile.rotation.z = Math.PI + Math.PI * .14; body.add(smile);
  const dimL = new THREE.Mesh(new THREE.TorusGeometry(.03, .01, 6, 12, Math.PI), K); dimL.position.set(-.27, .33, .362); dimL.rotation.z = -.4; body.add(dimL);
  // braccia
  const arm = (side) => {
    const sh = new THREE.Group(); sh.position.set(side * .42, -.12, 0); body.add(sh);
    const up = new THREE.Mesh(new THREE.CapsuleGeometry(.055, .42, 6, 12), Y); up.position.y = -.25; sh.add(up);
    const elbow = new THREE.Group(); elbow.position.y = -.48; sh.add(elbow);
    const lo = new THREE.Mesh(new THREE.CapsuleGeometry(.05, .3, 6, 12), Y); lo.position.y = -.17; elbow.add(lo);
    const hand = new THREE.Group(); hand.position.y = -.38; elbow.add(hand);
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(.07, .03, 8, 18), G); cuff.rotation.x = Math.PI / 2; cuff.position.y = .05; hand.add(cuff);
    const palm = new THREE.Mesh(new THREE.SphereGeometry(.12, 18, 14), G); palm.scale.set(1, 1.05, .6); palm.position.y = -.06; hand.add(palm);
    for (let i = 0; i < 4; i++) { const fi = new THREE.Mesh(new THREE.CapsuleGeometry(.032, .08, 4, 8), G); fi.position.set(-.07 + i * .045, -.17, 0); fi.rotation.z = (i - 1.5) * .12; hand.add(fi); }
    const th = new THREE.Mesh(new THREE.CapsuleGeometry(.034, .06, 4, 8), G); th.position.set(side * -.11, -.04, .02); th.rotation.z = side * .9; hand.add(th);
    return { sh, elbow, hand };
  };
  const aL = arm(-1), aR = arm(1);
  // braccio sinistro alzato per salutare, il destro tiene le chiavi
  aL.sh.rotation.z = -2.6; aL.elbow.rotation.z = .35;
  aR.sh.rotation.z = .22; aR.elbow.rotation.z = -.1;
  const key = new THREE.Group(); key.position.set(0, -.2, .02); aR.hand.add(key);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.03, .008, 6, 14), GOLD); ring.position.y = .02; key.add(ring);
  const bow = new THREE.Mesh(new THREE.TorusGeometry(.055, .022, 8, 18), GOLD); bow.position.y = -.07; key.add(bow);
  const shaft = new THREE.Mesh(new THREE.BoxGeometry(.035, .26, .025), GOLD); shaft.position.y = -.25; key.add(shaft);
  for (const [y, w] of [[-.32, .07], [-.37, .05]]) { const t = new THREE.Mesh(new THREE.BoxGeometry(w, .03, .025), GOLD); t.position.set(.035, y, 0); key.add(t); }
  // gambe e scarpe
  for (const x of [-.18, .18]) {
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(.07, .32, 6, 12), Y); leg.position.set(x, -1.24, 0); body.add(leg);
    const shoe = new THREE.Mesh(new THREE.SphereGeometry(.16, 20, 14), K); shoe.scale.set(1.05, .62, 1.35); shoe.position.set(x * 1.12, -1.5, .07); body.add(shoe);
    const cuffS = new THREE.Mesh(new THREE.CylinderGeometry(.1, .11, .07, 18), K); cuffS.position.set(x * 1.05, -1.42, 0); body.add(cuffS);
  }
  // cappello di Babbo Natale / da festa
  if (hat === "natale") {
    const h = new THREE.Group(); h.position.set(-.05, 1.55, .05); h.rotation.z = .35; body.add(h);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(.42, .9, 24, 1, true), RED); cone.position.y = .42; h.add(cone);
    const fill = new THREE.Mesh(new THREE.ConeGeometry(.41, .9, 24), RED); fill.position.y = .42; h.add(fill);
    const brim = new THREE.Mesh(new THREE.TorusGeometry(.42, .1, 12, 28), W); brim.rotation.x = Math.PI / 2; h.add(brim);
    const pom = new THREE.Mesh(new THREE.SphereGeometry(.12, 16, 12), W); pom.position.set(.18, .88, 0); h.add(pom);
    cone.rotation.z = -.15; fill.rotation.z = -.15;
  } else if (hat === "capodanno") {
    const h = new THREE.Group(); h.position.set(.05, 1.6, .05); h.rotation.z = -.2; body.add(h);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(.2, .55, 24), GOLD); cone.position.y = .27; h.add(cone);
    const pom = new THREE.Mesh(new THREE.SphereGeometry(.07, 14, 10), RED); pom.position.y = .57; h.add(pom);
  }
  // ombra morbida a terra
  const sc = document.createElement("canvas"); sc.width = sc.height = 128; const sx = sc.getContext("2d"); const gr = sx.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, "rgba(0,0,0,.45)"); gr.addColorStop(1, "rgba(0,0,0,0)"); sx.fillStyle = gr; sx.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .7), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -1.6; root.add(shadow);
  return { root, body, eyes: [eL, eR], aL, aR, shadow };
}

function mount(host, opts) {
  opts = opts || {};
  const api = { talk() {}, wave() {}, dispose() {}, ready: false };
  if (!webgl()) { host.innerHTML = `<img src="site/timmy.webp" alt="Timmy" style="height:100%;width:auto;display:block;margin:auto">`; return api; }
  let dead = false;
  loadThree().then(THREE => {
    if (dead) return;
    const W = () => host.clientWidth || 300, H = () => host.clientHeight || 200;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1)); renderer.setSize(W(), H());
    renderer.outputEncoding = THREE.sRGBEncoding; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .95;
    const cv = renderer.domElement; cv.style.cssText = "display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab"; cv.setAttribute("aria-label", "Timmy in 3D: trascina per girarlo"); cv.setAttribute("role", "img");
    host.innerHTML = ""; host.appendChild(cv);
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(30, W() / H(), .1, 50); cam.position.set(0, .5, 7.7); cam.lookAt(0, .42, 0);
    scene.add(new THREE.HemisphereLight(0xfff6dd, 0x3a3226, .95));
    const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(2.5, 4, 5); scene.add(key);
    const rim = new THREE.DirectionalLight(0xfff0b0, .7); rim.position.set(-3, 2, -4); scene.add(rim);
    const T = build(THREE, opts.hat); scene.add(T.root); T.root.scale.setScalar(opts.scale || 1);
    // interazione: trascina per ruotare, con inerzia; lo sguardo segue il dito/mouse
    let rotY = -.25, vel = 0, drag = false, lx = 0, look = { x: 0, y: 0 }, talkT = -9, waveT = 0, blinkAt = 2;
    cv.addEventListener("pointerdown", e => { drag = true; lx = e.clientX; vel = 0; cv.style.cursor = "grabbing"; try { cv.setPointerCapture(e.pointerId); } catch (_) {} });
    cv.addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); look.x = ((e.clientX - r.left) / r.width - .5) * 2; look.y = ((e.clientY - r.top) / r.height - .5) * 2; if (drag) { const d = (e.clientX - lx) * .012; rotY += d; vel = d; lx = e.clientX; } });
    const up = () => { drag = false; cv.style.cursor = "grab"; };
    cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up); cv.addEventListener("pointerleave", () => { look.x = look.y = 0; });
    cv.addEventListener("click", () => { api.talk(); });
    const ro = new ResizeObserver(() => { renderer.setSize(W(), H()); cam.aspect = W() / H(); cam.updateProjectionMatrix(); }); ro.observe(host);
    let raf = 0, t0 = performance.now(), visible = true;
    const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible && !raf) raf = requestAnimationFrame(loop); }); io.observe(host);
    function loop(now) {
      raf = 0; if (dead) return;
      const t = (now - t0) / 1000;
      if (!drag) { vel *= .93; rotY += vel; rotY += (Math.sin(t * .35) * .35 - .1 + look.x * .35 - rotY) * (Math.abs(vel) > .002 ? 0 : .02); }
      T.root.rotation.y = rotY;
      const tk = t - talkT, jump = tk < .7 ? Math.sin(tk / .7 * Math.PI) : 0;
      T.body.position.y = (RM ? 0 : Math.sin(t * 2.2) * .035) + jump * .35;
      T.body.scale.set(1 + jump * .04, 1 - jump * .05 + (RM ? 0 : Math.sin(t * 2.2 + 1) * .01), 1);
      T.body.rotation.z = RM ? 0 : Math.sin(t * 1.1) * .03;
      T.body.rotation.x = look.y * .06;
      T.shadow.scale.setScalar(1 - jump * .3);
      // saluto con la mano
      const wv = Math.max(0, 1 - (t - waveT) / 3.2), base = RM ? 0 : Math.sin(t * 6) * .25 * (.25 + wv);
      T.aL.sh.rotation.z = -2.6 + base * .35; T.aL.elbow.rotation.z = .35 + base;
      T.aR.sh.rotation.z = .22 + (RM ? 0 : Math.sin(t * 2.2 + .5) * .04);
      // occhi: sguardo e battito di ciglia
      const blink = t > blinkAt ? Math.max(.08, Math.abs(Math.cos((t - blinkAt) / .18 * Math.PI / 2))) : 1;
      if (t > blinkAt + .18) blinkAt = t + 2.5 + Math.random() * 3;
      T.eyes.forEach(e => { e.scale.y = t > blinkAt - .001 && t < blinkAt + .18 ? blink : 1; e.userData.pup.position.x = .02 + look.x * .035; e.userData.pup.position.y = -.01 - look.y * .03; });
      renderer.render(scene, cam);
      if (visible && document.visibilityState === "visible") raf = requestAnimationFrame(loop);
    }
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && !raf && visible) raf = requestAnimationFrame(loop); });
    raf = requestAnimationFrame(loop);
    api.talk = () => { talkT = (performance.now() - t0) / 1000; waveT = talkT; };
    api.wave = () => { waveT = (performance.now() - t0) / 1000; };
    api.dispose = () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); renderer.dispose(); try { renderer.forceContextLoss(); } catch (e) {} cv.remove(); };
    api.ready = true; api.talk();
  }).catch(() => { host.innerHTML = `<img src="site/timmy.webp" alt="Timmy" style="height:100%;width:auto;display:block;margin:auto">`; });
  const outer = api.dispose; api.dispose = () => { dead = true; outer(); };
  return api;
}
window.Timmy3D = { mount };
})();
