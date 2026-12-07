// Tributum Group — 3D chess hero scene (three.js)
// A white marble queen descends, strikes the board, and the black marble pieces levitate around her.
// Usage: const dispose = initChessScene({ canvas, hero, captureCard, replayBtn, classes }); ... dispose();
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

/**
 * @param {{ canvas: HTMLCanvasElement, hero?: HTMLElement|null, captureCard?: HTMLElement|null,
 *           replayBtn?: HTMLElement|null, classes: { ready: string, show: string } }} opts
 * @returns {() => void} dispose
 */
export function initChessScene({ canvas, hero, captureCard, replayBtn, classes }) {

  const wrap = canvas.parentElement;
  let disposed = false, rafId = 0;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = matchMedia('(max-width: 760px)').matches;

  /* ---------------- renderer / scene ---------------- */
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;   // photographic, keeps whites clean
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.VSMShadowMap;      // soft, natural shadow falloff

  const scene = new THREE.Scene();
  const BG = new THREE.Color(1.35, 1.35, 1.35);  // over-bright so it lands on near-white after tone mapping
  scene.background = BG;
  scene.fog = new THREE.Fog(BG, 15, 27);  // board melts into the white page

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
  scene.environmentIntensity = 0.7;

  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 80);
  const LOOK = new THREE.Vector3(0, 1.2, -0.6);
  const CAM_DIST = 8.6, CAM_H = 1.95;

  /* ---------------- lights ---------------- */
  scene.add(new THREE.HemisphereLight(0xffffff, 0x2c2c2c, 0.3));
  // dramatic overhead spotlight: a pool of light on the board, darkness around it
  const key = new THREE.SpotLight(0xfff1de, 3.4, 0, .7, .9, 0);
  key.position.set(-2.5, 11, 5.5);
  key.target.position.set(0, 0, -.6);
  scene.add(key.target);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.near = 4; key.shadow.camera.far = 24;
  key.shadow.radius = 9;
  key.shadow.blurSamples = 20;
  key.shadow.bias = -0.0006;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xffe6c2, 2.4);   // warm gold back light → glowing edges on the black marble
  rim.position.set(3.5, 5, -9);
  scene.add(rim);
  const rim2 = new THREE.DirectionalLight(0xc9d6ff, 1.6);  // cool counter-rim from the other side
  rim2.position.set(-6, 3, -6);
  scene.add(rim2);
  const fillL = new THREE.DirectionalLight(0xffffff, 0.6);
  fillL.position.set(6, 2, 6);
  scene.add(fillL);
  const redLight = new THREE.PointLight(0xff2424, 0, 3.2, 2);
  scene.add(redLight);

  /* ---------------- textures ---------------- */
  const ANISO = renderer.capabilities.getMaxAnisotropy();
  function canvasTex(S, draw, srgb = true) {
    const c = document.createElement('canvas'); c.width = c.height = S;
    draw(c.getContext('2d'), S);
    const t = new THREE.CanvasTexture(c);
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = ANISO;
    return t;
  }
  const rnd = (a, b) => a + Math.random() * (b - a);

  // lacquered squares with a faint grain, like a real tournament board
  const boardMap = canvasTex(2048, (g, S) => {
    const q = S / 8;
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
      const dark = (i + j) % 2 === 1;
      g.fillStyle = dark ? '#101012' : '#e9e5dc';
      g.fillRect(i * q, j * q, q, q);
      g.save(); g.beginPath(); g.rect(i * q, j * q, q, q); g.clip();
      const horiz = (i + j) % 4 < 2;
      for (let k = 0; k < 70; k++) {
        g.strokeStyle = dark ? `rgba(255,255,255,${rnd(.006, .03)})` : `rgba(90,70,40,${rnd(.01, .05)})`;
        g.lineWidth = rnd(.5, 2.5);
        g.beginPath();
        const o = rnd(0, q), w = rnd(-6, 6);
        if (horiz) { g.moveTo(i*q, j*q+o); g.bezierCurveTo(i*q+q*.33, j*q+o+w, i*q+q*.66, j*q+o-w, i*q+q, j*q+o); }
        else       { g.moveTo(i*q+o, j*q); g.bezierCurveTo(i*q+o+w, j*q+q*.33, i*q+o-w, j*q+q*.66, i*q+o, j*q+q); }
        g.stroke();
      }
      g.restore();
      g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 1.5; g.strokeRect(i*q, j*q, q, q);
    }
    const img = g.getImageData(0, 0, S, S), d = img.data;
    for (let k = 0; k < d.length; k += 4) { const n = (Math.random() - .5) * 7; d[k] += n; d[k+1] += n; d[k+2] += n; }
    g.putImageData(img, 0, 0);
  });
  // roughness variation: smudges & polish so reflections aren't perfectly uniform
  const boardRough = canvasTex(1024, (g, S) => {
    g.fillStyle = 'rgb(70,70,70)'; g.fillRect(0, 0, S, S);
    for (let k = 0; k < 260; k++) {
      const x = rnd(0, S), y = rnd(0, S), r = rnd(10, 90), v = Math.round(rnd(50, 120));
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, `rgba(${v},${v},${v},.35)`); gr.addColorStop(1, `rgba(${v},${v},${v},0)`);
      g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
    }
  }, false);
  // walnut frame with coordinates
  const frameMap = canvasTex(2048, (g, S) => {
    g.fillStyle = '#2a1a10'; g.fillRect(0, 0, S, S);
    for (let k = 0; k < 900; k++) {
      g.strokeStyle = `rgba(${rnd(0,1)>.5?'80,50,30':'15,8,4'},${rnd(.08,.3)})`;
      g.lineWidth = rnd(1, 5);
      const y = rnd(0, S), w = rnd(-14, 14);
      g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(S*.3, y+w, S*.7, y-w, S, y+w*.5); g.stroke();
    }
    const m = S * (.45 / 8.9), q = (S - 2 * m) / 8;
    g.fillStyle = 'rgba(230,215,190,.75)';
    g.font = `600 ${m * .42}px Georgia, serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    'abcdefgh'.split('').forEach((c, i) => { g.fillText(c, m + q * (i + .5), S - m / 2); g.fillText(c, m + q * (i + .5), m / 2); });
    for (let i = 0; i < 8; i++) { g.fillText(String(8 - i), m / 2, m + q * (i + .5)); g.fillText(String(8 - i), S - m / 2, m + q * (i + .5)); }
  });
  const aoTex = canvasTex(256, (g, S) => {
    const gr = g.createRadialGradient(S/2, S/2, 0, S/2, S/2, S/2);
    gr.addColorStop(0, 'rgba(0,0,0,.85)'); gr.addColorStop(.35, 'rgba(0,0,0,.45)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, S, S);
  }, false);

  /* ---------------- board ---------------- */
  const board = new THREE.Mesh(new THREE.PlaneGeometry(8, 8),
    new THREE.MeshPhysicalMaterial({ map: boardMap, roughnessMap: boardRough, roughness: 1, clearcoat: 1, clearcoatRoughness: .07 }));
  board.rotation.x = -Math.PI / 2; board.position.set(.5, .004, .5); board.receiveShadow = true;
  scene.add(board);
  const frameTop = new THREE.MeshPhysicalMaterial({ map: frameMap, roughness: .45, clearcoat: .8, clearcoatRoughness: .15 });
  const frameSide = new THREE.MeshPhysicalMaterial({ color: 0x24160d, roughness: .5, clearcoat: .6 });
  const frame = new THREE.Mesh(new THREE.BoxGeometry(8.9, .34, 8.9), [frameSide, frameSide, frameTop, frameSide, frameSide, frameSide]);
  frame.position.set(.5, -.17, .5); frame.receiveShadow = true;
  scene.add(frame);

  /* ---------------- pieces ---------------- */
  // Premium vintage stone: hand-carved marble pieces.
  // Black = Nero Marquina-style black marble with warm ivory veins; white = Carrara with soft grey veins.
  // Veins are generated from 3D noise sampled on a cylinder, so they wrap seamlessly around each turned piece.
  function stoneTextures({ base, base2, vein, vein2, fleck, seed, wear = 1, gloss = 1, veinScale = 1 }) {
    const W = 512, H = 512;
    let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const P = new Uint8Array(512); const perm = [...Array(256).keys()];
    for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [perm[i], perm[j]] = [perm[j], perm[i]]; }
    for (let i = 0; i < 512; i++) P[i] = perm[i & 255];
    const G = Float32Array.from({ length: 256 }, () => r());
    const fade = t => t * t * (3 - 2 * t);
    const h = (x, y, z) => G[P[P[P[x & 255] + (y & 255)] + (z & 255)]];
    function noise(x, y, z) {
      const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
      const xf = fade(x - xi), yf = fade(y - yi), zf = fade(z - zi);
      const L = (a, b, t) => a + (b - a) * t;
      return L(
        L(L(h(xi, yi, zi), h(xi+1, yi, zi), xf), L(h(xi, yi+1, zi), h(xi+1, yi+1, zi), xf), yf),
        L(L(h(xi, yi, zi+1), h(xi+1, yi, zi+1), xf), L(h(xi, yi+1, zi+1), h(xi+1, yi+1, zi+1), xf), yf), zf);
    }
    const fbm = (x, y, z, o = 5) => { let a = .5, f = 1, sum = 0; for (let i = 0; i < o; i++) { sum += a * noise(x*f, y*f, z*f); f *= 2.03; a *= .5; } return sum; };
    const hex = c => [parseInt(c.slice(1,3),16), parseInt(c.slice(3,5),16), parseInt(c.slice(5,7),16)];
    const [B, B2, V, V2, F] = [base, base2, vein, vein2, fleck].map(hex);

    const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
    const cc = mk(), cb = mk(), cr = mk();
    const ic = cc.getContext('2d').createImageData(W, H), ib = cb.getContext('2d').createImageData(W, H), ir = cr.getContext('2d').createImageData(W, H);
    const R = 1.3, Lz = 3.2;
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      const u = i / W * Math.PI * 2, x = Math.cos(u) * R + 9, y = Math.sin(u) * R + 9, z = j / H * Lz + 9;
      const cloud = fbm(x * 1.2, y * 1.2, z * 1.2, 4);                       // soft mottling
      const turb = fbm(x * 1.6, y * 1.6, z * 1.6, 6);
      const v1 = Math.pow(1 - Math.abs(Math.sin((z * 1.1 + x * .7 + turb * 4.2) * Math.PI)), 14 / veinScale);   // main veins
      const t2 = fbm(x * 3.1 + 4, y * 3.1, z * 3.1, 5);
      const v2 = Math.pow(1 - Math.abs(Math.sin((z * 2.6 - y * 1.3 + t2 * 5) * Math.PI)), 34) * .7; // hairline veins
      const grain = fbm(x * 22, y * 22, z * 22, 2);                         // crystalline micro-grain
      const age = Math.max(0, fbm(x * .8 + 30, y * .8, z * .8, 3) - .5) * 2 * wear; // vintage patina blotches
      const fl = r() < .003 ? 1 : 0;
      const vv = Math.min(1, v1 + v2);
      const k = (j * W + i) * 4;
      for (let c = 0; c < 3; c++) {
        let col = B[c] + (B2[c] - B[c]) * cloud;
        col += (grain - .5) * 14;
        col = col + ((v2 > v1 ? V2[c] : V[c]) - col) * vv;
        col = col * (1 - age * .12) + (c === 0 ? 6 : c === 1 ? 3 : 0) * age; // warm aged tint
        col = col + (F[c] - col) * fl * .8;
        ic.data[k + c] = col;
      }
      ic.data[k + 3] = 255;
      // bump: veins sit a touch proud/recessed like polished stone, pits from age
      const pit = r() < .006 * wear ? -60 : 0;
      const bv = 128 + (grain - .5) * 50 - vv * 35 + pit;
      ib.data[k] = ib.data[k+1] = ib.data[k+2] = bv; ib.data[k+3] = 255;
      // roughness: polished body, slightly duller veins & worn patches
      const rv = (55 + vv * 60 + age * 70 + (grain - .5) * 30 + (pit ? 90 : 0)) * gloss;
      ir.data[k] = ir.data[k+1] = ir.data[k+2] = rv; ir.data[k+3] = 255;
    }
    cc.getContext('2d').putImageData(ic, 0, 0); cb.getContext('2d').putImageData(ib, 0, 0); cr.getContext('2d').putImageData(ir, 0, 0);
    const tex = (c, srgb) => {
      const t = new THREE.CanvasTexture(c);
      t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = ANISO;
      if (srgb) t.colorSpace = THREE.SRGBColorSpace;
      return t;
    };
    return { map: tex(cc, true), bumpMap: tex(cb, false), roughnessMap: tex(cr, false) };
  }
  const blackMarble = stoneTextures({ base: '#121214', base2: '#26252a', vein: '#cbb994', vein2: '#8d8578', fleck: '#e8dcc0', seed: 41 });
  const whiteMarble = stoneTextures({ base: '#ebdcc3', base2: '#ddcbae', vein: '#bf9a6c', vein2: '#d6c09d', fleck: '#f8f1e4', seed: 97, wear: .25, gloss: .55, veinScale: .8 });
  const WHITE = new THREE.MeshPhysicalMaterial({ ...whiteMarble, bumpScale: .5, roughness: 1, clearcoat: 1, clearcoatRoughness: .035, sheen: .2, sheenColor: 0xfff4e2, sheenRoughness: .7 });
  const BLACK = new THREE.MeshPhysicalMaterial({ ...blackMarble, bumpScale: 1.6, roughness: 1, clearcoat: .6, clearcoatRoughness: .14, specularIntensity: 1 });
  const FELT = new THREE.MeshStandardMaterial({ color: 0x1b1b1d, roughness: 1 });

  function shade(m) { m.castShadow = true; m.receiveShadow = false; return m; }
  function lathe(pts, mat) {
    const curve = new THREE.SplineCurve(pts.map(([r, y]) => new THREE.Vector2(r, y)));
    const p = curve.getPoints(220);
    p[0].x = 0; p[p.length - 1].x = 0;
    return shade(new THREE.Mesh(new THREE.LatheGeometry(p, 128), mat));
  }
  function ball(r, y, mat, sy = 1) {
    const m = shade(new THREE.Mesh(new THREE.SphereGeometry(r, 64, 40), mat));
    m.position.y = y; m.scale.y = sy; return m;
  }
  // every piece is built through felt(): keep the broad, heavy stance but fit the base inside one square
  function felt(g, r) { const f = new THREE.Mesh(new THREE.CylinderGeometry(r, r, .012, 64), FELT); f.position.y = .006; g.add(f); g.scale.set(.94, .86, .94); }
  // ---- Sculpted piece family (all share the queen's heavy base, ring and collar language) ----
  // sculpt(): smooth lathe-turned body from a (radius, height) profile, with an optional vertex deform for crowns/notches
  function sculpt(prof, mat, deform, seg = 160) {
    const pts = new THREE.SplineCurve(prof.map(([r, y]) => new THREE.Vector2(r, y))).getPoints(320);
    pts[0].x = 0; pts[pts.length - 1].x = 0;
    const geo = new THREE.LatheGeometry(pts, seg);
    if (deform) {
      const P = geo.attributes.position, v = new THREE.Vector3();
      for (let i = 0; i < P.count; i++) {
        v.fromBufferAttribute(P, i);
        const th = Math.atan2(v.z, v.x), out = deform(Math.hypot(v.x, v.z), v.y, th);
        P.setXYZ(i, Math.cos(th) * out[0], out[1], Math.sin(th) * out[0]);
      }
    }
    geo.computeVertexNormals();
    return shade(new THREE.Mesh(geo, mat));
  }
  // heavy bulbous foot shared by every piece: base disc, step, bulb, ring
  const FOOT = [
    [0,.012],[.44,.012],[.455,.04],[.455,.085],[.43,.105],[.405,.115],[.405,.135],
    [.425,.18],[.43,.25],[.405,.32],[.35,.38],[.29,.415],
    [.3,.44],[.325,.47],[.305,.5],[.245,.52],
  ];
  const foot = (sr, sy) => FOOT.map(([r, y]) => [r * sr, y * sy]);
  // collar: a wide ring with a thinner ring above it, centred at height y
  const collar = (y, r) => [[r*.82,y-.06],[r,y-.02],[r*1.1,y+.02],[r*1.05,y+.06],[r*.8,y+.08],[r*.82,y+.11],[r*.9,y+.14],[r*.84,y+.17],[r*.66,y+.19]];

  function pawn(mat) {
    const g = new THREE.Group(); felt(g, .38);
    g.add(sculpt([...foot(.86, .72), [.17,.44],[.135,.54],[.13,.6], ...collar(.66, .21), [.1,.86],[0,.86]], mat));
    g.add(ball(.2, 1.02, mat));
    return g;
  }
  function bishop(mat) {
    const g = new THREE.Group(); felt(g, .39);
    g.add(sculpt([...foot(.9, .82), [.2,.52],[.155,.72],[.145,.9], ...collar(1.0, .24),
      [.15,1.2],[.2,1.28],[.215,1.38],[.2,1.48],[.15,1.58],[.08,1.66],[.045,1.69],[0,1.7]], mat));
    g.add(ball(.065, 1.77, mat));
    // carved mitre slit
    const cut = new THREE.Mesh(new THREE.BoxGeometry(.025, .2, .5), new THREE.MeshStandardMaterial({ color: mat === BLACK ? 0x040405 : 0xa99a82, roughness: .7 }));
    cut.position.set(.05, 1.46, 0); cut.rotation.z = -.62; g.add(cut);
    return g;
  }
  function rook(mat) {
    const g = new THREE.Group(); felt(g, .41);
    // tower with a turret cup; six notches cut into the rim
    g.add(sculpt([...foot(.95, .8), [.26,.5],[.235,.7],[.235,.9], ...collar(.98, .27),
      [.24,1.2],[.29,1.24],[.32,1.3],[.325,1.44],[.31,1.46],[.25,1.45],[.24,1.36],[.12,1.35],[0,1.35]], mat,
      (r, y, th) => {
        if (y < 1.38) return [r, y];
        const notch = Math.abs(Math.sin(3 * th)) < .32 ? 1 : 0;
        return [r, y - notch * THREE.MathUtils.smoothstep(y, 1.38, 1.44) * .1];
      }, 192));
    return g;
  }
  // Queen: thick-walled cup crown with six broad, rounded petals that flare outward,
  // a tapered dome rising from inside the cup, and a large polished ball on top
  function queen(mat) {
    const g = new THREE.Group(); felt(g, .44);
    g.add(sculpt([...FOOT,
      [.205,.6],[.17,.78],[.152,.98],[.158,1.1],[.19,1.18],
      [.265,1.225],[.295,1.265],[.28,1.305],[.215,1.325],
      [.22,1.355],[.24,1.385],[.225,1.415],[.175,1.435],
      // trumpet-shaped crown wall (outer)
      [.165,1.47],[.185,1.53],[.225,1.61],[.27,1.69],[.305,1.76],[.322,1.81],
      // rolled, rounded lip
      [.318,1.835],[.3,1.848],[.278,1.84],[.265,1.82],
      // inner wall down to the cup floor
      [.235,1.76],[.18,1.69],[.12,1.65],[.095,1.645],
      // central dome rising from the floor to the finial's neck
      [.092,1.67],[.085,1.76],[.07,1.86],[.052,1.95],[.04,2.02],[.036,2.06],[0,2.065],
    ], mat, (r, y, th) => {
      if (r < .1) return [r, y];                                    // leave the inner dome untouched
      const f = THREE.MathUtils.smoothstep(y, 1.56, 1.85);
      if (f <= 0) return [r, y];
      const w = 1 - Math.pow(Math.abs(Math.cos(3 * th)), 1.9);      // 6 petals, one facing the viewer; U-shaped valleys
      return [r * (1 + f * f * w * .13), y + f * (w * .17 - .05)];
    }, 288));
    g.add(ball(.09, 2.14, mat));
    return g;
  }
  function king(mat) {
    const g = new THREE.Group(); felt(g, .44);
    g.add(sculpt([...FOOT, [.205,.6],[.17,.8],[.155,1.05], ...collar(1.2, .28),
      [.2,1.45],[.27,1.58],[.29,1.68],[.22,1.75],[0,1.77]], mat));
    const v = shade(new THREE.Mesh(new THREE.BoxGeometry(.075, .32, .075), mat)); v.position.y = 1.92; g.add(v);
    const hz = shade(new THREE.Mesh(new THREE.BoxGeometry(.24, .075, .075), mat)); hz.position.y = 1.96; g.add(hz);
    return g;
  }
  function knight(mat) {
    const g = new THREE.Group(); felt(g, .4);
    g.add(sculpt([...foot(.92, .78), [.25,.44],[.29,.47],[.31,.5],[.29,.54],[.2,.56],[0,.56]], mat));
    const s = new THREE.Shape();
    s.moveTo(-.24, .26); s.lineTo(.25, .26);
    s.quadraticCurveTo(.31, .52, .17, .7);
    s.lineTo(.35, .84); s.quadraticCurveTo(.43, .94, .33, 1.02);
    s.lineTo(.12, 1.11); s.lineTo(.07, 1.27); s.lineTo(-.03, 1.15);
    s.quadraticCurveTo(-.27, 1.08, -.29, .8); s.quadraticCurveTo(-.31, .5, -.24, .26);
    const geo = new THREE.ExtrudeGeometry(s, { depth: .24, bevelEnabled: true, bevelThickness: .06, bevelSize: .045, bevelSegments: 8, curveSegments: 40 });
    geo.translate(0, .24, -.12);
    g.add(shade(new THREE.Mesh(geo, mat)));
    const eye = ball(.035, 1.22, mat); eye.position.set(.12, 1.22, .16); g.add(eye);
    const eye2 = eye.clone(); eye2.position.z = -.16; g.add(eye2);
    return g;
  }

  // soft contact shadow (ambient occlusion) under every piece
  function ao(x, z, sx, op = .55) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({ map: aoTex, transparent: true, opacity: op, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.scale.set(sx, sx, 1); m.position.set(x, .007, z);
    scene.add(m); return m;
  }

  /* ---------------- cast ---------------- */
  // the white queen stands alone in the centre — your business
  const whiteQueen = queen(WHITE);
  scene.add(whiteQueen);
  const queenAO = ao(0, 0, 1.35, .65);

  // the competition: black pieces around her that get lifted off the board
  const rand = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })(); // repeatable layout
  const CAST = [
    [bishop, -2, 0],  [rook, -1, -1.6], [knight, 1, -1.4], [bishop, 2, 0.2],
    [pawn, 0, -2.6],  [knight, -3, -2.4], [rook, 3.1, -2.4], [pawn, -1.4, 1.2],
    [pawn, 1.5, 1.3], [pawn, -2.2, -3.6], [bishop, 2.2, -3.8], [pawn, 0.9, -4.2],
  ];
  const rivals = CAST.map(([make, x, z], i) => {
    const piece = make(BLACK);
    piece.rotation.y = rand() * Math.PI * 2;
    const holder = new THREE.Group(); holder.add(piece); scene.add(holder);
    const out = new THREE.Vector3(x, 0, z).normalize();
    const spinAxis = new THREE.Vector3(rand() - .5, rand() - .5, rand() - .5).normalize();
    return {
      holder, piece, base: new THREE.Vector3(x, 0, z), aoMesh: ao(x, z, 1.15),
      // lift off the instant the queen touches the board (a hair of ripple so it doesn't look robotic)
      delay: Math.hypot(x, z) * .012 + rand() * .03,
      // pieces directly behind the queen rise above her crown so she stays clear
      height: Math.abs(x) < 1.2 ? 3.0 + rand() * .4 : .9 + rand() * 1.7,
      drift: out.multiplyScalar(.25 + rand() * .75),
      spinAxis, spin: (.5 + rand() * .9) * (rand() > .5 ? 1 : -1),
      bobF: .6 + rand() * .5, bobP: rand() * 6.28,
    };
  });

  /* ---------------- highlights ---------------- */
  const sqTex = canvasTex(256, (g, S) => {
    g.fillStyle = 'rgba(215,20,26,0.5)'; g.fillRect(0, 0, S, S);
    g.strokeStyle = 'rgba(255,70,70,1)'; g.lineWidth = 8; g.strokeRect(4, 4, S - 8, S - 8);
  });
  const glowTex = canvasTex(256, (g, S) => {
    const r = g.createRadialGradient(S/2, S/2, 0, S/2, S/2, S/2);
    r.addColorStop(0, 'rgba(255,40,40,0.85)'); r.addColorStop(.45, 'rgba(230,20,26,0.3)'); r.addColorStop(1, 'rgba(215,20,26,0)');
    g.fillStyle = r; g.fillRect(0, 0, S, S);
  });
  function decal(tex, size, x, z, y = .009) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); scene.add(m); return m;
  }
  const queenSq = decal(sqTex, 1, 0, 0);
  const queenGlow = decal(glowTex, 2.6, 0, 0, .011);
  const rings = [0, 1].map(() => {
    const r = new THREE.Mesh(new THREE.RingGeometry(.5, .56, 128),
      new THREE.MeshBasicMaterial({ color: 0xe0141b, transparent: true, opacity: 0, depthWrite: false }));
    r.rotation.x = -Math.PI / 2; r.position.y = .013; scene.add(r); return r;
  });

  /* ---------------- smoke ---------------- */
  function smokeTex() {
    return canvasTex(256, (g, S) => {
      for (let i = 0; i < 34; i++) {
        const a = Math.random() * Math.PI * 2, d = Math.random() * S * .22;
        const x = S/2 + Math.cos(a) * d, y = S/2 + Math.sin(a) * d, r = S * rnd(.08, .3);
        const gr = g.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, 'rgba(255,255,255,0.2)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = gr; g.fillRect(0, 0, S, S);
      }
    });
  }
  const smokeTexs = [smokeTex(), smokeTex(), smokeTex(), smokeTex(), smokeTex()];
  const puffs = [];
  function makeBurst(origin, count, delay, power, minR = 0) {
    for (let i = 0; i < count; i++) {
      const mat = new THREE.SpriteMaterial({ map: smokeTexs[i % 5], color: 0xf4f1ec, transparent: true, opacity: 0, depthWrite: false });
      const s = new THREE.Sprite(mat); s.visible = false; scene.add(s);
      const ang = Math.random() * Math.PI * 2, r0 = minR + Math.random() * .15;
      puffs.push({
        s, mat, origin: origin.clone().add(new THREE.Vector3(Math.cos(ang) * r0, .08 + Math.random() * .2, Math.sin(ang) * r0)),
        dir: new THREE.Vector3(Math.cos(ang), 0, Math.sin(ang)),
        speed: rnd(1.6, 4.4) * power, up: rnd(.08, .5),
        delay: delay + Math.random() * .18, life: rnd(2.2, 3.8),
        s0: rnd(.3, .6), s1: rnd(1.2, 3.0) * Math.max(.6, power),
        rot: Math.random() * 6.28, spin: (Math.random() - .5) * .5, peak: rnd(.2, .4),
      });
    }
  }

  /* ---------------- post-processing: photographic depth of field ---------------- */
  const rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
  const composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(scene, camera));
  const bokeh = new BokehPass(scene, camera, { focus: 8, aperture: .002, maxblur: .008 });
  if (!small) composer.addPass(bokeh);
  composer.addPass(new OutputPass());

  /* ---------------- timeline ---------------- */
  // 0.0  camera glides in, queen's square glows
  // 0.9  queen descends from above, spinning…   2.1  …lands and strikes the board → shockwave + white smoke
  // 2.0+ rivals are lifted off the board, tumbling in slow motion, and keep floating
  // 3.5+ smoke clears; queen holds the board
  const T = { hl: .3, drop: .5, slam: 2.2 };
  const DROP_H = 5.2;
  const ease = {
    out: t => 1 - Math.pow(1 - t, 3),
    inOut: t => t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3) / 2,
  };
  const clamp01 = x => Math.min(1, Math.max(0, x));
  const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const lerp = (a, b, t) => a + (b - a) * t;

  makeBurst(new THREE.Vector3(0, 0, 0), 120, T.slam - .03, 1.1, .35);
  rivals.forEach(r => makeBurst(r.base, 10, T.slam + r.delay, .35));

  let shown = false;
  const mouse = { x: 0, y: 0 }, mouseT = { x: 0, y: 0 };
  const tmpQ = new THREE.Quaternion();

  function update(t) {
    // queen's square highlights first — the move being planned
    const hl = smooth(T.hl, T.hl + .8, t);
    queenSq.material.opacity = hl * (.55 + .2 * Math.sin(t * 5)) * (1 - .55 * smooth(T.slam, T.slam + 1, t));

    // queen descends from above and strikes the board
    const dp = clamp01((t - T.drop) / (T.slam - T.drop));
    const up = DROP_H * (1 - Math.pow(dp, 1.7));   // glides in from above, gathering speed into the strike
    const a = t - T.slam;
    whiteQueen.position.y = up;
    whiteQueen.rotation.y = -2.2 * (1 - ease.out(dp));
    whiteQueen.visible = t > T.drop - .05;
    whiteQueen.rotation.z = a > 0 ? .03 * Math.sin(a * 24) * Math.exp(-a * 7) : 0;
    queenAO.scale.setScalar(1.35 + up * .35);
    queenAO.material.opacity = t < T.drop ? 0 : .65 / (1 + up * 1.2);

    const idle = a > 0 ? .75 + .25 * Math.sin(a * 2.2) : 0;
    queenGlow.material.opacity = hl * .45 * (a > 0 ? Math.exp(-a * 1.5) : 1) + (a > 0 ? .5 * Math.exp(-a * 2) + idle * .14 : 0);
    redLight.position.set(0, .12, .45);
    redLight.intensity = hl * .25 + (a > 0 ? 1.5 * Math.exp(-a * 2) + idle * .3 : 0);

    // shockwave rings
    rings.forEach((r, i) => {
      const ra = a - i * .18;
      if (ra <= 0) { r.material.opacity = 0; return; }
      const k = (ra % 3) / 1.8;
      r.scale.setScalar(1 + ease.out(clamp01(k)) * (4.5 - i * 1.5));
      r.material.opacity = (1 - clamp01(k)) * (ra < 3 ? .9 : .18);
    });

    // rivals lifted off the board — slow-motion, tumbling, then floating
    for (const r of rivals) {
      const la = Math.max(0, a - r.delay);
      const lift = 1 - Math.exp(-la * .8);                  // snaps up on impact, then hangs in the air
      const kick = la > 0 ? Math.min(la, .15) * 1.2 : 0;   // sharp initial pop off the board
      const bob = la > 0 ? Math.sin(t * r.bobF + r.bobP) * .12 * clamp01(la) : 0;
      r.holder.position.set(
        r.base.x + r.drift.x * lift,
        r.height * lift + kick + bob,
        r.base.z + r.drift.z * lift
      );
      // spin fast at first, then a slow, endless zero-gravity tumble
      const ang = r.spin * (la * .35 + 1.6 * (1 - Math.exp(-la * 1.2)));
      r.holder.quaternion.copy(tmpQ.setFromAxisAngle(r.spinAxis, ang));
      // pivot around the piece's middle so it tumbles like the real thing
      r.piece.position.y = -.5 * clamp01(la * 4);
      r.holder.position.y += .5 * clamp01(la * 4);
      const h = r.holder.position.y;
      r.aoMesh.position.set(r.holder.position.x, .007, r.holder.position.z);
      r.aoMesh.scale.setScalar(1.15 + h * .6);
      r.aoMesh.material.opacity = .55 / (1 + h * 3);
    }

    // smoke bursts out across the board, then clears
    for (const pf of puffs) {
      const pa = t - pf.delay;
      if (pa <= 0 || pa > pf.life) { pf.s.visible = false; continue; }
      const k = 1.7, d = (1 - Math.exp(-k * pa)) / k, n = pa / pf.life;
      pf.s.visible = true;
      pf.s.position.copy(pf.origin).addScaledVector(pf.dir, pf.speed * d);
      pf.s.position.y += pf.up * d + .08 * pa;
      pf.s.scale.setScalar(lerp(pf.s0, pf.s1, 1 - Math.exp(-2.2 * pa)));
      pf.mat.rotation = pf.rot + pf.spin * pa;
      pf.mat.opacity = pf.peak * smooth(0, .1, n) * (1 - smooth(.3, 1, n));
    }

    // camera: low, eye-level push-in with a slow orbit, tiny shake on impact
    const ci = ease.inOut(clamp01(t / 4));
    const orbit = lerp(-.32, .06, ci) + Math.sin(t * .15) * .05 * clamp01(t / 4);
    const dist = lerp(CAM_DIST + 2.2, CAM_DIST, ci);
    camera.position.set(
      Math.sin(orbit) * dist + mouse.x * .5,
      lerp(CAM_H + .9, CAM_H, ci) + mouse.y * .25,
      Math.cos(orbit) * dist
    );
    const sh = a > 0 ? .035 * Math.exp(-a * 9) : 0;
    camera.position.x += Math.sin(t * 90) * sh; camera.position.y += Math.cos(t * 77) * sh;
    camera.lookAt(LOOK);
    bokeh.uniforms.focus.value = camera.position.distanceTo(whiteQueen.position) ;


    if (!shown && t > T.slam + 1.6) { shown = true; captureCard?.classList.add(classes.show); replayBtn?.classList.add(classes.show); }
  }

  /* ---------------- loop / sizing ---------------- */
  const onPointer = e => { mouseT.x = e.clientX / innerWidth - .5; mouseT.y = .5 - e.clientY / innerHeight; };
  addEventListener('pointermove', onPointer);

  function resize() {
    const w = wrap.clientWidth, h = wrap.clientHeight;
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    composer.setPixelRatio(renderer.getPixelRatio());
    camera.aspect = w / h;
    // keep the whole action in frame whatever the column shape
    camera.fov = camera.aspect < .75 ? 38 : camera.aspect < 1 ? 34 : 30;
    camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(wrap);
  resize();

  let start = performance.now(), visible = true;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  io.observe(wrap);
  const onReplay = () => {
    start = performance.now(); shown = false;
    captureCard?.classList.remove(classes.show); replayBtn?.classList.remove(classes.show);
  };
  replayBtn?.addEventListener('click', onReplay);

  // match the hero card colour to the rendered backdrop so the stage has no visible edge
  function matchBackdrop() {
    const gl = renderer.getContext(), px = new Uint8Array(4);
    gl.readPixels(2, gl.drawingBufferHeight - 3, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
    if (hero) hero.style.background = `rgb(${px[0]},${px[1]},${px[2]})`;
  }

  function frameLoop(now) {
    if (disposed) return;
    rafId = requestAnimationFrame(frameLoop);
    if (!visible) return;
    mouse.x += (mouseT.x - mouse.x) * .04; mouse.y += (mouseT.y - mouse.y) * .04;
    const t = reduced ? 9 : (now - start) / 1000;
    update(t);
    composer.render();
  }
  update(0); composer.render(); matchBackdrop();
  requestAnimationFrame(() => canvas.classList.add(classes.ready));
  rafId = requestAnimationFrame(frameLoop);

  // ---- cleanup (React unmount / route change) ----
  return function dispose() {
    disposed = true;
    cancelAnimationFrame(rafId);
    removeEventListener('pointermove', onPointer);
    replayBtn?.removeEventListener('click', onReplay);
    ro.disconnect(); io.disconnect();
    scene.traverse(o => {
      if (o.geometry) o.geometry.dispose();
      const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
      mats.forEach(m => { Object.values(m).forEach(v => v && v.isTexture && v.dispose()); m.dispose(); });
    });
    scene.environment?.dispose();
    pmrem.dispose(); rt.dispose(); composer.dispose?.(); bokeh.dispose?.();
    renderer.dispose();
  };
}
