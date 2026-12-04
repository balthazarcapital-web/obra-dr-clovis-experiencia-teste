// Experiência Dr. Clóvis — capa editorial + entrada pela porta real + passeio 3D por rolagem.
// Script clássico (IIFE) gerado com esbuild; three.js local; sem módulos, sem workers, sem Draco.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import ACAB from '../dados/paredes.json';
import INT from '../dados/interiores-layout.json';
import AMB from '../dados/ambientes-brutos.json';
import LOCAIS from '../dados/locais.json';   // locais reais (mesmo GLB do site "Locais da obra"); y = piso do pavimento
import { computeBoundsTree, acceleratedRaycast } from 'three-mesh-bvh';
THREE.BufferGeometry.prototype.computeBoundsTree = computeBoundsTree;
THREE.Mesh.prototype.raycast = acceleratedRaycast;

const MARCO = 3;
const FASE = 'a';   // fase 2: a = modo livre · b = interiores em todos os pavimentos · c = tour pela obra toda   // interiores publicados por marco: 1 recepção · 2 + espera · 3 + consultório
const VERSAO = 'exp-clovis-f2' + FASE;
// ambientes mobiliados (proposta de interiores) e as áreas a4 que eles substituem
const AMBIENTES = ['recepcao', 'espera_sul', 'consultorio'].slice(0, MARCO);
const A4_SUBST = { recepcao: ['RECEPÇÃO / ESPERA', 'ESPERA NORTE'], espera_sul: ['ESPERA SUL'], consultorio: ['CONSULT. INDIF. 01'] };
const A4_OCULTAR = new Set(AMBIENTES.flatMap(a => A4_SUBST[a]));
const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const IS_TOUCH = ('ontouchstart' in window) || ((navigator.maxTouchPoints || 0) > 0);
const IS_MOBILE = IS_TOUCH || /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');
const mqReduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
const REDUCE = () => params.get('rm') === '1' || mqReduce.matches;
const DPR = window.devicePixelRatio || 1;
window.__qaVersao = VERSAO;

function falha(msg, err) {
  if (window.__expFalha) window.__expFalha(msg, err);
  console.error(msg, err);
}

// ---------- qualidade adaptativa: primeiro efeitos e sombras, por último a resolução ----------
const TIERS = [
  { ao: true, shadows: true, pr: Math.min(DPR, 2) },
  { ao: false, shadows: true, pr: Math.min(DPR, 2) },
  { ao: false, shadows: false, pr: Math.min(DPR, 2) },
  { ao: false, shadows: false, pr: Math.min(DPR, 1.5) },
  { ao: false, shadows: false, pr: Math.max(1, Math.min(DPR, 1.25)) },
  { ao: false, shadows: false, pr: 1 }
];
let tier = IS_MOBILE ? 1 : 0;
if (IS_MOBILE) TIERS[1].pr = TIERS[2].pr = Math.min(DPR, 1.75);
if (params.get('q') != null) tier = Math.max(0, Math.min(TIERS.length - 1, +params.get('q')));
const autoQ = params.get('q') == null;

// ---------- renderer / cena ----------
const canvas = $('c');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
} catch (e) {
  falha('Este navegador não abriu o WebGL (modo 3D interativo).', e);
  throw e;
}
renderer.setPixelRatio(TIERS[tier].pr);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;   // cena e sol estáticos: a sombra é calculada uma vez
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.95;
renderer.outputColorSpace = THREE.SRGBColorSpace;
const MAX_ANISO = renderer.capabilities.getMaxAnisotropy();
const ANISO = Math.min(MAX_ANISO, IS_MOBILE ? 4 : 8);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xb9cfe0);   // sem névoa sobre o prédio
const camera = new THREE.PerspectiveCamera(36, innerWidth / innerHeight, 0.06, 900);
scene.add(camera);

// luz igual ao visualizador original (HDRI + hemisférica + sol na direção do render do Blender)
const SUN_DIR = new THREE.Vector3(-0.74, 0.59, -0.33).normalize();
const hemi = new THREE.HemisphereLight(0xe4eef6, 0x7a6a55, 0.36);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffe8cc, 2.9);
sun.castShadow = true;
sun.shadow.mapSize.set(IS_MOBILE ? 2048 : 4096, IS_MOBILE ? 2048 : 4096);
sun.shadow.camera.near = 5; sun.shadow.camera.far = 200;
sun.shadow.camera.left = sun.shadow.camera.bottom = -40;
sun.shadow.camera.right = sun.shadow.camera.top = 40;
sun.shadow.bias = -0.0002; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3;
const SUN_TGT = new THREE.Vector3(14, 0, -8);
sun.position.copy(SUN_TGT).addScaledVector(SUN_DIR, 90);
sun.target.position.copy(SUN_TGT);
scene.add(sun, sun.target);
// luz de preenchimento interna (como no passeio original), acompanha a câmera só do lado de dentro
const fill = new THREE.PointLight(0xffd9ad, 0, 11, 2);
fill.position.set(0.15, 0.1, -0.2);
camera.add(fill);

let composer = null, gtao = null;
function setupComposer() {
  if (composer || !TIERS[tier].ao) return;
  try {
    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    gtao = new GTAOPass(scene, camera, innerWidth, innerHeight);
    gtao.output = GTAOPass.OUTPUT.Default;
    gtao.blendIntensity = 0.8;
    gtao.updateGtaoMaterial({ radius: 0.6, distanceExponent: 1.5, thickness: 1.5, scale: 1.0, samples: 12 });
    gtao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 12 });
    composer.addPass(gtao);
    // brilho bem sutil só nas luminárias (limiar alto), sem névoa nem vinheta
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.16, 0.35, 0.92));
    composer.addPass(new OutputPass());
    composer.setPixelRatio(renderer.getPixelRatio());
    composer.setSize(innerWidth, innerHeight);
  } catch (e) { console.warn('AO desligado', e); composer = null; }
}
function applyTier() {
  const t = TIERS[tier];
  if (Math.abs(renderer.getPixelRatio() - t.pr) > 1e-3) { renderer.setPixelRatio(t.pr); resize(); }
  if (!t.ao && composer) { composer.dispose && composer.dispose(); composer = null; gtao = null; }
  if (t.ao) setupComposer();
  if (sun.castShadow !== t.shadows) { sun.castShadow = t.shadows; renderer.shadowMap.needsUpdate = true; scene.traverse(o => { if (o.material) { const a = Array.isArray(o.material) ? o.material : [o.material]; a.forEach(m => m.needsUpdate = true); } }); }
}

// ---------- materiais (mesmo ajuste do visualizador original; materiais do modelo preservados) ----------
function prepMaterial(m) {
  const n = m.name || '';
  if (m.map) { m.map.anisotropy = ANISO; }
  if (m.normalMap) m.normalMap.anisotropy = Math.min(4, ANISO);
  m.envMapIntensity = 0.85;
  if (n.startsWith('vidro_guarda')) Object.assign(m, { transparent: true, opacity: 0.22, roughness: 0.04, metalness: 0.15, depthWrite: false, envMapIntensity: 1.6 });
  else if (n.startsWith('vidro_escuro')) Object.assign(m, { roughness: 0.06, metalness: 0.4, envMapIntensity: 1.5 });
  else if (n.startsWith('vidro')) Object.assign(m, { transparent: true, opacity: 0.42, roughness: 0.03, metalness: 0.2, depthWrite: false, envMapIntensity: 1.8 });
  else if (n.startsWith('luminaria')) m.emissiveIntensity = 2.0;
  else if (/inox|aluminio|metal|acm_grafite|carro/.test(n)) m.envMapIntensity = 1.3;
  m.side = THREE.FrontSide;
}

// ---------- pinturas e pisos do térreo (versão a4: sem móveis, tons claros, parede de destaque na recepção) ----------
const Y = { terreo: 1.48 };
const texLoader = new THREE.TextureLoader();
const texCache = {};
function texPBR(name) {
  if (texCache[name]) return texCache[name];
  const l = (suf, srgb) => { const t = texLoader.load('tex/' + name + '_' + suf + '.jpg'); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.LinearSRGBColorSpace; t.anisotropy = ANISO; return t; };
  return (texCache[name] = { col: l('color', true), nor: l('nor'), rough: l('rough') });
}
function matPiso(tipo, wu, du) {
  const src = texPBR(tipo === 'vinyl' ? 'woodfloor' : 'tiles107');
  const tile = tipo === 'vinyl' ? 1.8 : (tipo === 'ceramic' ? 1.4 : 2.2);
  return new THREE.MeshStandardMaterial({ map: src.col, normalMap: src.nor, roughnessMap: src.rough, roughness: tipo === 'vinyl' ? 0.55 : 0.28, metalness: 0.02, envMapIntensity: 0.7, color: tipo === 'ceramic' ? 0xf2f0ea : 0xffffff });
}
const matParedeCache = {};
function matParede(hex) {
  return matParedeCache[hex] || (matParedeCache[hex] = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.86, metalness: 0, envMapIntensity: 0.35, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }));
}
function buildAcabamentos() {
  const g = new THREE.Group(); g.name = 'acabamentos-a4';
  for (const f of ACAB.floors) {
    if (f.floor !== 'terreo' || A4_OCULTAR.has(f.name)) continue;
    const w = f.x1 - f.x0, d = f.z1 - f.z0;
    const geo = new THREE.PlaneGeometry(w, d);
    const tile = f.mat === 'vinyl' ? 1.8 : (f.mat === 'ceramic' ? 1.4 : 2.2);
    const uv = geo.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * w / tile, uv.getY(k) * d / tile);
    const m = new THREE.Mesh(geo, matPiso(f.mat, w, d));
    m.rotation.x = -Math.PI / 2;
    m.position.set((f.x0 + f.x1) / 2, Y.terreo + 0.012, -(f.z0 + f.z1) / 2);
    m.receiveShadow = true;
    g.add(m);
  }
  for (const p of ACAB.walls) {
    if (p.floor !== 'terreo' || A4_OCULTAR.has(p.room)) continue;
    const m = new THREE.Mesh(new THREE.BoxGeometry(p.sx, p.sy, p.sz), matParede(p.color));
    m.position.set(p.x, Y.terreo + p.y0 + p.sy / 2, -p.z);
    m.receiveShadow = true;
    g.add(m);
  }
  scene.add(g);
}

// ---------- palavra CLÓVIS atrás do prédio (mesmo render, com profundidade: o prédio esconde parte das letras) ----------
const TITULO = { x: 46, y: 10.5, z: -8.2, w: 52, cor: '#1f262b', op: 0.92 };
let tituloMesh = null;
function buildTitulo() {
  const c = document.createElement('canvas');
  c.width = 4096; c.height = 1162;
  const g = c.getContext('2d');
  g.clearRect(0, 0, c.width, c.height);
  g.fillStyle = TITULO.cor;
  g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  let fs = 1100;
  const fonte = (s) => `600 ${s}px "Didot", "Bodoni 72", "Playfair Display", "Noto Serif Display", "Noto Serif", Georgia, "DejaVu Serif", "Times New Roman", serif`;
  g.font = fonte(fs);
  while (g.measureText('CLÓVIS').width > c.width * 0.96 && fs > 200) { fs -= 20; g.font = fonte(fs); }
  if (g.letterSpacing !== undefined) g.letterSpacing = '0px';
  g.fillText('CLÓVIS', c.width / 2, c.height * 0.93);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = MAX_ANISO;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: TITULO.op, alphaTest: 0.02, depthWrite: false, toneMapped: false, side: THREE.FrontSide });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(TITULO.w, TITULO.w * c.height / c.width), mat);
  mesh.userData.aspecto = c.height / c.width;
  mesh.rotation.y = -Math.PI / 2;     // virado para oeste (para a rua)
  mesh.renderOrder = -1;              // desenhado antes do prédio; o prédio cobre por profundidade
  mesh.name = 'titulo-clovis';
  scene.add(mesh);
  tituloMesh = mesh;
  posTitulo();
  return mesh;
}
function posTitulo(o) {
  if (!tituloMesh) return;
  const t = Object.assign({}, poseCapa().titulo, o || {});
  tituloMesh.position.set(t.x, t.y, t.z);
  const k = t.w / TITULO.w;
  tituloMesh.scale.set(k, k, 1);
}

// ---------- câmeras-chave ----------
const EYE = 1.65, YOLHO = Y.terreo + EYE;
const PORTA = { x: 14.44, z: -4.59, y: Y.terreo };          // vão de vidro entre montantes z −3,90 / −5,16 (porta da planta)
const FORA = new THREE.Vector3(12.9, YOLHO, PORTA.z);          // em frente à porta, do lado de fora
// grande angular (~24 mm equivalente: ~74° na horizontal), na altura dos olhos; no retrato o vertical é limitado a 90°
const HFOV_IN = 74;
function fovInterior() { const a = innerWidth / innerHeight; const v = 2 * Math.atan(Math.tan(HFOV_IN * Math.PI / 360) / a) * 180 / Math.PI; return Math.max(56, Math.min(90, v)); }
function poseCapa() {
  const a = innerWidth / innerHeight;
  const P = JSON.parse(JSON.stringify(window.__qaCapa || {}));
  for (const k in P) for (const f of ['pos', 'tgt']) if (Array.isArray(P[k][f])) P[k][f] = new THREE.Vector3(...P[k][f]);
  if (a < 0.8) return Object.assign({ pos: new THREE.Vector3(-6, 4.0, -5.4), tgt: new THREE.Vector3(20, 10.2, -5.8), fov: 66, titulo: { x: 40, y: 19.5, z: -5.9, w: 27 } }, P.retrato);
  if (a < 1.25) return Object.assign({ pos: new THREE.Vector3(-9, 3.4, -5.0), tgt: new THREE.Vector3(20, 8.4, -6.4), fov: 46, titulo: { x: 44, y: 16, z: -7, w: 44 } }, P.quadrado);
  return Object.assign({ pos: new THREE.Vector3(-8, 3.2, -5.0), tgt: new THREE.Vector3(20, 8.2, -6.6), fov: 36, titulo: { x: 46, y: 14.2, z: -7.6, w: 56 } }, P.paisagem);
}
function dirDe(theta) { return new THREE.Vector3(Math.cos(theta), 0, Math.sin(theta)); }

// ---------- percurso (validado com a colisão do passeio: ferramentas/planejar-percurso.mjs) ----------
// θ: 0 = leste (+x), −π/2 = norte (−z, planta para cima), +π/2 = sul.
// curvas dos interiores validadas também contra os móveis (proposta-interiores/ferramentas/planejar-percurso-interiores.mjs)
const T_REC = { nome: 'Recepção', sub: 'Balcão ripado em carvalho · pendentes quentes · térreo', pts: [[12.9, -4.59], [14.2, -4.59], [15.0, -4.7], [15.4, -4.9]], rest: -0.62 };
const T_ESP = { nome: 'Espera', sub: 'Sofá, poltronas de couro e tapete · térreo', pts: [[15.4, -4.9], [15.6, -4.5], [15.7, -4.1]], rest: 1.3 };
const T_C01 = { nome: 'Consultório', sub: 'Consultório indiferenciado 01 · térreo', pts: [[15.7, -4.1], [17.0, -4.5], [22.0, -5.4], [26.8, -5.75], [28.3, -5.95], [28.85, -6.9], [28.9, -11.4], [28.2, -12.8], [26.0, -13.1], [21.6, -13.2], [20.75, -13.65], [20.6, -14.4]], rest: -2.05 };
// trechos antigos (a4) usados até o marco do ambiente correspondente
const T_ESP_A4 = { nome: 'Espera', sub: 'Espera · térreo', pts: [[15.4, -4.9], [16.0, -5.6], [17.9, -5.95], [19.9, -6.15]], rest: 0.0 };
const T_C05_A4 = { nome: 'Consultório', sub: 'Consultório indiferenciado 05 · térreo', pts: [[19.9, -6.15], [25.2, -5.5], [30.4, -4.85]], rest: 0.2 };
const TRECHOS = MARCO >= 3 ? [T_REC, T_ESP, T_C01] : MARCO === 2 ? [T_REC, T_ESP, Object.assign({}, T_C05_A4, { pts: [[15.7, -4.1], [17.0, -4.5], [22.0, -5.4], [25.2, -5.5], [30.4, -4.85]] })] : [T_REC, T_ESP_A4, T_C05_A4];
const ENTRADA_THETA = 0;
for (const t of TRECHOS) {
  t.curve = new THREE.CatmullRomCurve3(t.pts.map(p => new THREE.Vector3(p[0], YOLHO, p[1])), false, 'centripetal');
}
if (window.__expRest) window.__expRest.forEach((v, i) => { if (TRECHOS[i]) TRECHOS[i].rest = v; });
const MOVE = 0.7;
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const easeIO = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
function mixAng(a, b, t) { let d = ((b - a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; return a + d * t; }
function poseInterior(q) {
  q = Math.min(1, Math.max(0, q));
  const n = TRECHOS.length;
  const f = Math.min(n - 1e-6, q * n), i = Math.floor(f), u = f - i;
  const tr = TRECHOS[i];
  const e = easeIO(Math.min(1, u / MOVE));
  const pos = tr.curve.getPointAt(e);
  const tan = tr.curve.getTangentAt(Math.min(0.999, Math.max(0.001, e)));
  const thTan = Math.atan2(tan.z, tan.x);
  const prev = i === 0 ? ENTRADA_THETA : TRECHOS[i - 1].rest;
  let th = mixAng(prev, thTan, smooth(0, 0.3, e));
  th = mixAng(th, tr.rest, smooth(0.62, 1, e));
  const resting = u >= MOVE;
  return { pos, th, i, u, resting, nome: resting ? tr.nome : (i === 0 && u < 0.08 ? 'Entrada' : ''), sub: resting ? tr.sub : (i === 0 && u < 0.08 ? 'Porta principal · fachada oeste' : '') };
}

// ---------- estado ----------
let modo = 'carregando';      // capa | indo | dentro | voltando
let anim = null;
let progAlvo = 0, progVis = 0;
const _tgt = new THREE.Vector3();
function setCam(pos, tgt, fov) {
  camera.position.copy(pos);
  camera.lookAt(tgt);
  if (Math.abs(camera.fov - fov) > 1e-4) { camera.fov = fov; camera.updateProjectionMatrix(); }
}
function interiorTarget(p) { return _tgt.copy(p.pos).add(dirDe(p.th)).setY(p.pos.y - 0.02); }

// ---------- DOM ----------
const body = document.body;
const hudNome = $('hudNome'), hudSub = $('hudSub'), barra = $('barra'), hotspot = $('porta');
const fadeEl = $('fade');
function setModo(m) {
  modo = m;
  body.dataset.modo = m;
}
function scrollMax() { return Math.max(1, document.documentElement.scrollHeight - innerHeight); }
function lerScroll() { progAlvo = Math.min(1, Math.max(0, (window.scrollY || window.pageYOffset || 0) / scrollMax())); }
addEventListener('scroll', () => { if (modo === 'dentro') lerScroll(); }, { passive: true });

function fadeTo(on, ms) { fadeEl.style.transitionDuration = ms + 'ms'; fadeEl.style.opacity = on ? '1' : '0'; }

function entrar() {
  if (modo !== 'capa') return;
  const c = poseCapa();
  const fim = { pos: FORA.clone(), tgt: FORA.clone().add(dirDe(ENTRADA_THETA)).setY(YOLHO - 0.02), fov: fovInterior() };
  window.scrollTo(0, 0); progAlvo = progVis = 0;
  setModo('indo');
  if (REDUCE()) {
    fadeTo(true, 200);
    setTimeout(() => { setCam(fim.pos, fim.tgt, fim.fov); setModo('dentro'); lerScroll(); fadeTo(false, 200); }, 210);
    return;
  }
  anim = { t0: performance.now(), dur: 1200, a: { pos: camera.position.clone(), tgt: c.tgt.clone(), fov: camera.fov }, b: fim, fim: () => { setModo('dentro'); lerScroll(); } };
}
function voltar() {
  if (modo !== 'dentro' && modo !== 'livre') return;
  const deLivre = modo === 'livre';
  const c = poseCapa();
  setModo('voltando');
  const atual = deLivre ? { pos: camera.position.clone(), th: 0 } : poseInterior(progVis);
  const a = { pos: camera.position.clone(), tgt: interiorTarget(atual).clone(), fov: camera.fov };
  const terminar = () => { $('btnModo').textContent = 'Explorar livre'; window.scrollTo(0, 0); progAlvo = progVis = 0; hudNome.textContent = ''; hudSub.textContent = ''; body.classList.remove('repouso'); barra.style.transform = 'scaleX(0)'; setModo('capa'); };
  if (REDUCE() || deLivre || atual.pos.x > 15.5) {
    // de dentro do prédio a volta é por fusão (~400 ms) para não atravessar paredes
    fadeTo(true, 200);
    setTimeout(() => { setCam(c.pos, c.tgt, c.fov); terminar(); fadeTo(false, 200); }, 210);
    return;
  }
  anim = { t0: performance.now(), dur: 1200, a, b: c, fim: terminar };
}
hotspot.addEventListener('click', (e) => { e.preventDefault(); entrar(); });
$('voltar').addEventListener('click', (e) => { e.preventDefault(); voltar(); });
$('entrarTxt').addEventListener('click', (e) => { e.preventDefault(); entrar(); });

function posHotspot() {
  if (modo !== 'capa') return;
  const p = new THREE.Vector3(PORTA.x - 0.12, PORTA.y + 1.05, PORTA.z).project(camera);
  const x = (p.x * 0.5 + 0.5) * innerWidth, y = (-p.y * 0.5 + 0.5) * innerHeight;
  hotspot.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
  window.__qaPortaTela = { x, y, visivel: p.z < 1 && x > 0 && y > 0 && x < innerWidth && y < innerHeight };
}

// ---------- carga ----------
const loadTxt = $('loadTxt'), loadBar = $('loadBar');
const manager = new THREE.LoadingManager();
const partes = [];
function loadSky() {
  return new Promise((res) => {
    new RGBELoader(manager).load('modelo/ceu_1k.hdr', (hdr) => {
      hdr.mapping = THREE.EquirectangularReflectionMapping;
      const pm = new THREE.PMREMGenerator(renderer);
      scene.environment = pm.fromEquirectangular(hdr).texture;
      scene.background = hdr;
      scene.backgroundIntensity = 0.9;
      pm.dispose();
      res();
    }, undefined, () => res());
  });
}
function loadModel() {
  return new Promise((res, rej) => {
    new GLTFLoader(manager).load('modelo/obra-dr-clovis-sem-draco.glb?v=' + VERSAO, (gltf) => {
      const root = gltf.scene;
      root.traverse(o => {
        const u = o.userData || {};
        if (!u.layer) return;
        // estado "obra concluída" do visualizador original (t = 1): some o que só existe durante a obra e os rótulos
        if (u.until || u.kind === 'label' || (u.only && !u.only.split(',').includes('obra'))) { o.visible = false; return; }
        partes.push(o);
      });
      root.traverse(o => {
        if (!o.isMesh) return;
        const arr = Array.isArray(o.material) ? o.material : [o.material];
        arr.forEach(prepMaterial);
        const glass = arr.every(m => (m.name || '').startsWith('vidro') && m.transparent);
        o.castShadow = !glass && !(arr[0].name || '').startsWith('luminaria');
        o.receiveShadow = true;
      });
      scene.add(root);
      modeloRaiz = root;
      res(gltf);
    }, (ev) => {
      if (ev.total) {
        const p = ev.loaded / ev.total;
        loadBar.style.width = (p * 100).toFixed(0) + '%';
        loadTxt.textContent = `Carregando o modelo 3D… ${(p * 100).toFixed(0)}%`;
      } else if (ev.loaded) loadTxt.textContent = `Carregando o modelo 3D… ${(ev.loaded / 1048576).toFixed(1)} MB`;
    }, (e) => rej(e));
  });
}

// ---------- interiores (móveis, pisos, pinturas, forro e luzes quentes da proposta) ----------
const intGrupo = new THREE.Group(); intGrupo.name = 'interiores';
const intLuzes = new THREE.Group(); intLuzes.name = 'interiores-luzes';
let intInfo = null;
let modeloRaiz = null;
const intRaizes = [];
function atualizaInteriores() { /* fase b: carga sob demanda por pavimento */ }
function loadInteriores() {
  return new Promise((res) => {
    new GLTFLoader().load('modelo/interiores.glb?v=' + VERSAO, (gltf) => {
      const root = gltf.scene;
      for (const n of [...root.children]) {
        const u = n.userData || {};
        if (u.room !== 'terreo' && !AMBIENTES.includes(u.room)) root.remove(n);
      }
      let pecas = 0;
      intRaizes.push(root);
      root.traverse(o => {
        if (o.userData && o.userData.kind && o.name.startsWith('prop__')) pecas++;
        if (!o.isMesh) return;
        let col = 0, p = o;
        while (p) { if (p.userData && p.userData.collide !== undefined) { col = p.userData.collide; break; } p = p.parent; }
        o.castShadow = !!col; o.receiveShadow = true; o.userData.colide = !!col;
        const ms = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of ms) {
          if (m.map) m.map.anisotropy = ANISO;
          m.envMapIntensity = /porcelanato|quartzo|latao|aluminio|metal|tela|laca/.test(m.name || '') ? 0.9 : 0.45;
          if (/forro/.test(m.name || '')) { m.envMapIntensity = 0.12; m.emissive = new THREE.Color(0x6a6156); }   // forro de gesso: sem reflexo azul do céu
        }
      });
      intGrupo.add(root);
      let luzes = 0;
      for (const L of INT.lights) {
        if (!AMBIENTES.includes(L.room)) continue;
        if (IS_MOBILE && L.type === 'spot' && L.k !== 'destaque') continue;   // celular: só pendentes e destaques
        const col = new THREE.Color(L.color);
        let light;
        if (L.type === 'spot') {
          light = new THREE.SpotLight(col, L.intensity, L.distance, L.angle, L.penumbra, 2);
          light.target.position.set(L.tx, L.ty, -L.tz);
          intLuzes.add(light.target);
        } else light = new THREE.PointLight(col, L.intensity, L.distance, 2);
        light.position.set(L.x, L.y, -L.z);
        light.castShadow = false;
        intLuzes.add(light); luzes++;
      }
      scene.add(intGrupo, intLuzes);
      renderer.shadowMap.needsUpdate = true;
      intInfo = { ambientes: AMBIENTES, pecas, luzes };
      res(true);
    }, undefined, (e) => { console.warn('Interiores não carregados', e); intInfo = { erro: String(e && e.message || e) }; res(false); });
  });
}

// ---------- MODO LIVRE (andar com WASD/setas ou joystick; olhar arrastando; colisão do passeio: raios a 3 alturas, raio 0,30 m, piso abaixo) ----------
// Circulação vertical verificada no GLB (proposta-interiores/ferramentas/perfil-vertical.mjs):
//  · rampa interna SS2↔SS1: percorrível (superfície contínua de −3,64 a −1,64 e vão aberto na laje do SS1) → anda-se por ela;
//  · escada e elevador: a laje do pavimento de cima é contínua sobre a escada e o elevador é um volume fechado → não dá para subir andando;
//    a troca térreo/2º pav./SS1 é feita pelo seletor de pavimento (fusão curta) no hall da escada e do elevador.
const PAVS = {
  ss2: { nome: 'Subsolo 2', y: -3.72 }, ss1: { nome: 'Subsolo 1', y: -1.12 },
  terreo: { nome: 'Térreo', y: 1.48 }, pav2: { nome: '2º pavimento', y: 5.16 }
};
const PAV_ORDEM = ['ss2', 'ss1', 'terreo', 'pav2'];
const SPAWN_ID = { ss2: 'garagem-ss2', ss1: 'garagem-ss1', terreo: 'recepcao', pav2: 'hall-pav2' };
const RAIO = 0.30;
const livre = { yaw: 0, pitch: 0, pes: Y.terreo, andar: 'terreo', vel: 0 };
let colMeshes = null, colPronto = false;
const rayL = new THREE.Raycaster();
const _o = new THREE.Vector3(), _d = new THREE.Vector3(), _n = new THREE.Vector3();
function visivelCadeia(o) { while (o) { if (!o.visible) return false; o = o.parent; } return true; }
function montarColisao() {
  const out = [];
  const add = (o) => {
    if (!o.isMesh || !visivelCadeia(o)) return;
    const g = o.geometry; if (!g.boundsTree) g.computeBoundsTree();
    out.push(o);
  };
  if (modeloRaiz) modeloRaiz.traverse(o => { if (o.isMesh && !(o.userData && o.userData.kind === 'label')) add(o); });
  for (const r of intRaizes) r.traverse(o => { if (o.isMesh && o.userData.colide) add(o); });
  colMeshes = out; colPronto = true;
  return out.length;
}
function andarDe(pes) { let best = 'terreo', d = 1e9; for (const k of PAV_ORDEM) { const dd = Math.abs(PAVS[k].y - pes); if (dd < d) { d = dd; best = k; } } return best; }
function bloqueadoL(ox, pes, oz, dx, dz, dist) {
  if (dist < 1e-6) return false;
  _d.set(dx, 0, dz).normalize(); rayL.near = 0.02; rayL.far = dist + RAIO;
  for (const hy of [pes + 0.30, pes + 0.90, pes + 1.50]) {
    rayL.set(_o.set(ox, hy, oz), _d);
    const hits = rayL.intersectObjects(colMeshes, false);
    for (const h of hits) {
      if (h.face) { _n.copy(h.face.normal).transformDirection(h.object.matrixWorld); if (Math.abs(_n.y) > 0.55) continue; }
      if (h.distance < dist + RAIO) return true;
    }
  }
  return false;
}
function pisoEm(x, z, pes) {
  rayL.near = 0; rayL.far = 1.2; rayL.set(_o.set(x, pes + 0.45, z), _d.set(0, -1, 0));
  const hits = rayL.intersectObjects(colMeshes, false);
  for (const h of hits) {
    if (h.face) { _n.copy(h.face.normal).transformDirection(h.object.matrixWorld); if (Math.abs(_n.y) < 0.5) continue; }
    return h.point.y;
  }
  return null;
}
const teclas = new Set();
const joyL = { fwd: 0, strafe: 0 };
addEventListener('keydown', (e) => { if (modo !== 'livre') return; if (/^(KeyW|KeyA|KeyS|KeyD|Arrow(Up|Down|Left|Right)|ShiftLeft|ShiftRight)$/.test(e.code)) { teclas.add(e.code); e.preventDefault(); } });
addEventListener('keyup', (e) => teclas.delete(e.code));
addEventListener('blur', () => teclas.clear());
let __qaColisoes = 0;
function moverLivre(dt) {
  let f = joyL.fwd, s = joyL.strafe;
  if (teclas.has('KeyW') || teclas.has('ArrowUp')) f += 1;
  if (teclas.has('KeyS') || teclas.has('ArrowDown')) f -= 1;
  if (teclas.has('KeyD') || teclas.has('ArrowRight')) s += 1;
  if (teclas.has('KeyA') || teclas.has('ArrowLeft')) s -= 1;
  const corre = teclas.has('ShiftLeft') || teclas.has('ShiftRight');
  const mag = Math.hypot(f, s);
  if (mag > 1) { f /= mag; s /= mag; }
  if ((f || s) && colPronto) {
    const v = (corre ? 3.2 : 1.6) * Math.min(dt, 0.05);
    const fx = -Math.sin(livre.yaw), fz = -Math.cos(livre.yaw);   // yaw 0 = norte (−z)
    const rx = Math.cos(livre.yaw), rz = -Math.sin(livre.yaw);
    const dx = (fx * f + rx * s) * v, dz = (fz * f + rz * s) * v;
    const p = camera.position;
    const tenta = (mx, mz) => {
      const d = Math.hypot(mx, mz); if (d < 1e-6) return false;
      if (bloqueadoL(p.x, livre.pes, p.z, mx, mz, d)) return false;
      const h = pisoEm(p.x + mx, p.z + mz, livre.pes);
      if (h === null || h - livre.pes > 0.42 || livre.pes - h > 0.6) return false;
      p.x += mx; p.z += mz; livre.pes = h; return true;
    };
    if (!tenta(dx, dz)) { __qaColisoes++; if (!tenta(dx, 0)) tenta(0, dz); }
  }
  const a = andarDe(livre.pes);
  if (a !== livre.andar) { livre.andar = a; marcarPav(); atualizaInteriores(); }
  aplicaOlharL();
}
function aplicaOlharL() {
  camera.position.y = livre.pes + EYE;
  camera.rotation.order = 'YXZ';
  camera.rotation.set(livre.pitch, livre.yaw, 0);
}
// olhar: arrastar (mouse ou dedo fora do joystick)
let arraste = null;
canvas.addEventListener('pointerdown', (e) => { if (modo !== 'livre') return; arraste = { id: e.pointerId, x: e.clientX, y: e.clientY }; try { canvas.setPointerCapture(e.pointerId); } catch (_) {} });
canvas.addEventListener('pointermove', (e) => {
  if (modo !== 'livre' || !arraste || arraste.id !== e.pointerId) return;
  const k = e.pointerType === 'touch' ? 0.0045 : 0.0032;
  livre.yaw -= (e.clientX - arraste.x) * k; livre.pitch = Math.max(-1.1, Math.min(1.1, livre.pitch - (e.clientY - arraste.y) * k));
  arraste.x = e.clientX; arraste.y = e.clientY;
});
const fimArraste = (e) => { if (arraste && arraste.id === e.pointerId) arraste = null; };
canvas.addEventListener('pointerup', fimArraste); canvas.addEventListener('pointercancel', fimArraste);
// joystick (mesma lógica do passeio-interno, branch fix/passeio-mobile ed467c0)
(() => {
  const base = $('joyBase'), knob = $('joyKnob'); let pid = null;
  const apply = (cx, cy) => {
    const r = base.getBoundingClientRect(), maxR = r.width / 2;
    let dx = cx - (r.left + maxR), dy = cy - (r.top + maxR); const d = Math.hypot(dx, dy);
    if (d > maxR) { dx *= maxR / d; dy *= maxR / d; }
    knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
    joyL.strafe = dx / maxR; joyL.fwd = -dy / maxR;
    if (Math.abs(joyL.fwd) < 0.12) joyL.fwd = 0; if (Math.abs(joyL.strafe) < 0.12) joyL.strafe = 0;
  };
  const end = () => { pid = null; joyL.fwd = joyL.strafe = 0; knob.style.transform = 'translate(-50%, -50%)'; };
  base.addEventListener('pointerdown', (ev) => { ev.preventDefault(); ev.stopPropagation(); pid = ev.pointerId; try { base.setPointerCapture(pid); } catch (_) {} apply(ev.clientX, ev.clientY); });
  base.addEventListener('pointermove', (ev) => { if (pid !== ev.pointerId) return; ev.preventDefault(); apply(ev.clientX, ev.clientY); });
  base.addEventListener('pointerup', end); base.addEventListener('pointercancel', end);
})();
if (IS_TOUCH) body.classList.add('toque');
// locais reais (lista de ambientes e pontos de teleporte; coordenadas conferidas com os pisos do GLB)
const selLocais = $('locais');
function preencheLocais() {
  selLocais.innerHTML = '';
  const o0 = document.createElement('option'); o0.value = ''; o0.textContent = 'Ir para…'; selLocais.appendChild(o0);
  for (const p of LOCAIS.places) {
    if (p.floor !== livre.andar || p.mode === 'outside' && livre.andar !== 'terreo') continue;
    const o = document.createElement('option'); o.value = p.id; o.textContent = p.name; selLocais.appendChild(o);
  }
}
selLocais.addEventListener('change', () => { const p = LOCAIS.places.find(q => q.id === selLocais.value); if (p) irPara(p); selLocais.value = ''; selLocais.blur(); });
function marcarPav() {
  document.querySelectorAll('#livre [data-pav]').forEach(b => b.classList.toggle('on', b.dataset.pav === livre.andar));
  preencheLocais();
}
document.querySelectorAll('#livre [data-pav]').forEach(b => b.addEventListener('click', (e) => { e.preventDefault(); const p = LOCAIS.places.find(q => q.id === SPAWN_ID[b.dataset.pav]); if (p) irPara(p); b.blur(); }));
function irPara(p, rapido) {
  const exec = () => {
    camera.position.set(p.x, p.y + EYE, p.z);
    livre.pes = p.y; livre.andar = p.floor;
    livre.yaw = Math.atan2(-(p.look[0] - p.x), -(p.look[1] - p.z)); livre.pitch = p.pitch || 0;
    marcarPav(); atualizaInteriores(); aplicaOlharL(); nomeLivre(true);
  };
  if (rapido || REDUCE()) { exec(); return; }
  fadeTo(true, 200); setTimeout(() => { exec(); fadeTo(false, 200); }, 210);
}
function nomeLivre(forca) {
  const x = camera.position.x, z = -camera.position.z;
  let nome = PAVS[livre.andar].nome, sub = 'Modo livre';
  const rs = (AMB.rooms[livre.andar] || []).filter(r => x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1).sort((a, b) => a.area - b.area);
  if (rs.length) {
    nome = rs[0].name;
    if (/^(ESPERA SUL|ESPERA NORTE|RECEPÇÃO \/ ESPERA)$/.test(nome)) nome = z < 4.16 ? 'ESPERA' : (x < 19.7 ? 'RECEPÇÃO' : 'ESPERA');
    sub = PAVS[livre.andar].nome + ' · modo livre';
  }
  else if (livre.andar === 'ss1' || livre.andar === 'ss2') sub = 'Garagem · modo livre';
  if (forca || hudNome.textContent !== nome) { hudNome.textContent = nome; hudSub.textContent = sub; }
}
function entrarLivre() {
  if (modo !== 'dentro') return;
  if (!colPronto) montarColisao();
  const dir = new THREE.Vector3(); camera.getWorldDirection(dir);
  livre.yaw = Math.atan2(-dir.x, -dir.z); livre.pitch = 0;
  livre.pes = camera.position.y - EYE; livre.andar = andarDe(livre.pes);
  setModo('livre'); body.classList.add('repouso');
  $('btnModo').textContent = 'Voltar ao tour';
  marcarPav(); aplicaOlharL(); nomeLivre(true);
}
function sairLivre() {
  if (modo !== 'livre') return;
  fadeTo(true, 200);
  setTimeout(() => {
    setModo('dentro'); $('btnModo').textContent = 'Explorar livre';
    teclas.clear(); joyL.fwd = joyL.strafe = 0;
    window.scrollTo(0, progVis * scrollMax()); progAlvo = progVis;
    atualizaInteriores();
    const p = poseInterior(progVis); setCam(p.pos, interiorTarget(p), fovInterior());
    hudNome.textContent = p.nome; hudSub.textContent = p.sub;
    fadeTo(false, 200);
  }, 210);
}
$('btnModo').addEventListener('click', (e) => { e.preventDefault(); if (modo === 'livre') sairLivre(); else entrarLivre(); e.currentTarget.blur(); });
window.__qaLivre = () => ({ modo, andar: livre.andar, pes: +livre.pes.toFixed(3), pos: camera.position.toArray().map(v => +v.toFixed(3)), yaw: +livre.yaw.toFixed(3), colisoes: __qaColisoes, malhasColisao: colMeshes ? colMeshes.length : 0, nome: hudNome.textContent });
window.__qaEntrarLivre = () => { entrarLivre(); return window.__qaLivre(); };
window.__qaSairLivre = () => sairLivre();
window.__qaIrPara = (id) => { const p = LOCAIS.places.find(q => q.id === id); if (p) irPara(p, true); return window.__qaLivre(); };
window.__qaTeleporte = (x, pes, z) => { camera.position.set(x, pes + EYE, z); livre.pes = pes; livre.andar = andarDe(pes); aplicaOlharL(); return window.__qaLivre(); };
window.__qaPassos = (n, fwd, strafe) => { const f0 = joyL.fwd, s0 = joyL.strafe; joyL.fwd = fwd; joyL.strafe = strafe || 0; for (let i = 0; i < n; i++) moverLivre(1 / 30); joyL.fwd = f0; joyL.strafe = s0; nomeLivre(); return window.__qaLivre(); };
window.__qaJoy = (fwd, strafe) => { joyL.fwd = fwd || 0; joyL.strafe = strafe || 0; return true; };
window.__qaYaw = (y) => { livre.yaw = y; return true; };


// ---------- loop ----------
function resize() {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight, false);
  if (composer) { composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(innerWidth, innerHeight); }
  if (modo === 'capa') { const c = poseCapa(); setCam(c.pos, c.tgt, c.fov); }
  posTitulo();
}
addEventListener('resize', resize);

let fps = 0, nF = 0, tF = performance.now(), lastTs = performance.now(), lentos = 0, rapidos = 0;
function ajustaQualidade() {
  if (!autoQ || document.hidden) return;
  if (fps < 38 && tier < TIERS.length - 1) { if (++lentos >= 2) { tier++; lentos = 0; applyTier(); } }
  else lentos = 0;
}
function frame(ts) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.25, (ts - lastTs) / 1000) || 0.016; lastTs = ts;
  nF++; if (ts - tF >= 1000) { fps = Math.round(nF * 1000 / (ts - tF)); nF = 0; tF = ts; ajustaQualidade(); }
  if (anim) {
    const k = Math.min(1, (ts - anim.t0) / anim.dur), e = easeIO(k);
    const p = anim.a.pos.clone().lerp(anim.b.pos, e);
    const t = anim.a.tgt.clone().lerp(anim.b.tgt, e);
    setCam(p, t, anim.a.fov + (anim.b.fov - anim.a.fov) * e);
    if (k >= 1) { const f = anim.fim; anim = null; f && f(); }
  } else if (modo === 'dentro') {
    progVis = REDUCE() ? progAlvo : progVis + (progAlvo - progVis) * (1 - Math.exp(-dt * 3.2))   // inércia: desacelera suave quando a rolagem para;
    if (Math.abs(progAlvo - progVis) < 2e-5) progVis = progAlvo;
    const p = poseInterior(progVis);
    setCam(p.pos, interiorTarget(p), fovInterior());
    barra.style.transform = `scaleX(${progVis.toFixed(4)})`;
    if (hudNome.textContent !== p.nome) { hudNome.textContent = p.nome; hudSub.textContent = p.sub; }
    body.classList.toggle('repouso', !!p.nome);
  } else if (modo === 'livre') {
    moverLivre(dt); nomeLivre();
  } else if (modo === 'capa') {
    posHotspot();
  }
  fill.intensity = modo === 'livre' ? 0.75 : (camera.position.x > PORTA.x ? Math.min(0.75, (camera.position.x - PORTA.x) * 2) : 0);
  if (composer) composer.render(); else renderer.render(scene, camera);
}

// ---------- QA ----------
window.__qaFps = () => fps;
window.__qaTier = () => ({ tier, ...TIERS[tier], aniso: ANISO, dpr: DPR, mobile: IS_MOBILE, reduce: REDUCE() });
window.__qaEstado = () => ({ modo, progAlvo: +progAlvo.toFixed(4), progVis: +progVis.toFixed(4), cam: camera.position.toArray().map(v => +v.toFixed(3)), fov: camera.fov, nome: hudNome.textContent, porta: window.__qaPortaTela, anim: !!anim });
window.__qaCam = (p, t, fov) => { anim = null; setModo('qa'); setCam(new THREE.Vector3(...p), new THREE.Vector3(...t), fov || camera.fov); renderer.shadowMap.needsUpdate = true; if (composer) composer.render(); else renderer.render(scene, camera); return true; };
window.__qaInterior = (q) => { const p = poseInterior(q); return { pos: p.pos.toArray().map(v => +v.toFixed(3)), th: +p.th.toFixed(3), nome: p.nome, i: p.i, u: +p.u.toFixed(3) }; };
window.__qaEntrar = () => entrar();
window.__qaTitulo = (o) => { posTitulo(o); return true; };
window.__qaVoltar = () => voltar();
window.__qaInteriores = () => intInfo;
window.__qaTrechos = () => TRECHOS.map(t => ({ nome: t.nome, rest: t.rest, pts: t.pts }));

// ---------- início ----------
(async () => {
  try {
    await Promise.all([loadSky(), loadModel(), loadInteriores()]);
    buildAcabamentos();
  } catch (e) {
    falha('Não foi possível carregar o modelo 3D. ' + (e && e.message ? e.message : ''), e);
    return;
  }
  buildTitulo();
  resize();
  const c = poseCapa();
  setCam(c.pos, c.tgt, c.fov);
  renderer.shadowMap.needsUpdate = true;
  applyTier();
  setModo('capa');
  const ld = $('loading'); ld.style.opacity = '0'; setTimeout(() => ld.remove(), 700);
  window.__qaReady = true;
  requestAnimationFrame(frame);
})();
