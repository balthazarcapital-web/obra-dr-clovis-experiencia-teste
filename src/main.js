// Experiência Dr. Clóvis v2 — capa de crepúsculo, maquete (dollhouse) por pavimento, entrada em zoom contínuo pelo vidro da fachada,
// tour por ambientes guiado por clique (Anterior/Próximo) com animação autônoma e giro lento, card de vidro, minimapa e modo livre.
// Script clássico (IIFE) gerado com esbuild; three.js local; sem módulos, sem workers, sem wasm, sem Draco.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import ACAB from '../dados/paredes.json';
import INT from '../dados/interiores-layout.json';
import INT2 from '../dados/interiores-pav2.json';
import INTS1 from '../dados/interiores-ss1.json';
import INTS2 from '../dados/interiores-ss2.json';
import A4F from '../dados/a4-flutuantes.json';   // painéis da a4 que não encostam em parede real (ferramenta a4-flutuantes.mjs)
import AMB from '../dados/ambientes-brutos.json';
import LOCAIS from '../dados/locais.json';   // locais reais (mesmo GLB do site "Locais da obra"); y = piso do pavimento
import { computeBoundsTree, acceleratedRaycast } from 'three-mesh-bvh';
THREE.BufferGeometry.prototype.computeBoundsTree = computeBoundsTree;
THREE.Mesh.prototype.raycast = acceleratedRaycast;

const VERSAO = 'exp-clovis-v2-m5';
const MARCO = 3;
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
renderer.shadowMap.type = THREE.PCFShadowMap;   // sombras mais definidas (fim de tarde)
renderer.shadowMap.autoUpdate = false;   // cena e sol estáticos: a sombra é calculada uma vez
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.outputColorSpace = THREE.SRGBColorSpace;
const MAX_ANISO = renderer.capabilities.getMaxAnisotropy();
const ANISO = Math.min(MAX_ANISO, IS_MOBILE ? 4 : 8);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x2a3550);   // sem névoa sobre o prédio
const camera = new THREE.PerspectiveCamera(36, innerWidth / innerHeight, 0.06, 900);
scene.add(camera);

// golden hour: sol baixo a oeste (entra pela fachada de vidro da recepção), céu de crepúsculo
const SUN_DIR = new THREE.Vector3(-0.86, 0.30, 0.20).normalize();
const hemi = new THREE.HemisphereLight(0xaebbd2, 0x6e5e50, 0.5);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffcf9e, 3.0);
sun.castShadow = true;
sun.shadow.mapSize.set(IS_MOBILE ? 1024 : 4096, IS_MOBILE ? 1024 : 4096);
sun.shadow.camera.near = 5; sun.shadow.camera.far = 200;
sun.shadow.camera.left = sun.shadow.camera.bottom = -34;
sun.shadow.camera.right = sun.shadow.camera.top = 34;
sun.shadow.bias = -0.00025; sun.shadow.normalBias = 0.025; sun.shadow.radius = 1.2;
const SUN_TGT = new THREE.Vector3(22, 0, -8.5);
sun.position.copy(SUN_TGT).addScaledVector(SUN_DIR, 90);
sun.target.position.copy(SUN_TGT);
scene.add(sun, sun.target);
// luz de preenchimento interna (como no passeio original), acompanha a câmera só do lado de dentro
const fill = new THREE.PointLight(0xfff0e0, 0, 11, 2);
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
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.14, 0.35, 0.93));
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
const Y = { ss2: -3.72, ss1: -1.12, terreo: 1.48, pav2: 5.16 };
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
    if (!Y[f.floor] || A4_OCULTAR.has(f.name)) continue;
    const w = f.x1 - f.x0, d = f.z1 - f.z0;
    const geo = new THREE.PlaneGeometry(w, d);
    const tile = f.mat === 'vinyl' ? 1.8 : (f.mat === 'ceramic' ? 1.4 : 2.2);
    const uv = geo.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * w / tile, uv.getY(k) * d / tile);
    const m = new THREE.Mesh(geo, matPiso(f.mat, w, d));
    m.rotation.x = -Math.PI / 2;
    m.position.set((f.x0 + f.x1) / 2, Y[f.floor] + 0.012, -(f.z0 + f.z1) / 2);
    m.receiveShadow = true;
    g.add(m);
  }
  const flut = new Set(A4F.indices);
  ACAB.walls.forEach((p, idx) => {
    if (!Y[p.floor] || A4_OCULTAR.has(p.room) || flut.has(idx)) return;
    const m = new THREE.Mesh(new THREE.BoxGeometry(p.sx, p.sy, p.sz), matParede(p.color));
    m.position.set(p.x, Y[p.floor] + p.y0 + p.sy / 2, -p.z);
    m.receiveShadow = true;
    g.add(m);
  });
  scene.add(g);
}

// ---------- carga ----------
const loadTxt = $('loadTxt'), loadBar = $('loadBar');
const manager = new THREE.LoadingManager();
const partes = [];
let ceuTex = null;
// céu de crepúsculo (gradiente) — fundo e reflexos coerentes nos vidros e pisos polidos; sem névoa
function loadSky() {
  const c = document.createElement('canvas'); c.width = 8; c.height = 512;
  const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 512);
  gr.addColorStop(0.00, '#1c2742'); gr.addColorStop(0.22, '#3b4d78'); gr.addColorStop(0.36, '#8a7fa6');
  gr.addColorStop(0.44, '#e59b7a'); gr.addColorStop(0.495, '#ffc58a'); gr.addColorStop(0.51, '#8c7b72'); gr.addColorStop(1.0, '#2b2622');
  g.fillStyle = gr; g.fillRect(0, 0, 8, 512);
  const t = new THREE.CanvasTexture(c); t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace;
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromEquirectangular(t).texture; pm.dispose();
  scene.background = t; ceuTex = t;
  return Promise.resolve();
}
function loadModel() {
  return new Promise((res, rej) => {
    new GLTFLoader(manager).load('modelo/obra-web.glb?v=' + VERSAO, (gltf) => {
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
const intInfo = {};
let modeloRaiz = null;
const intRaizes = [];
function atualizaInteriores() { loadInteriores(livre.andar); usarLuzes(livre.andar); }
// um GLB de interiores por pavimento, carregado sob demanda (cópias otimizadas: dedup + quantização, sem wasm)
const INT_ANDAR = { terreo: { url: 'modelo/int-terreo.glb', lay: INT }, pav2: { url: 'modelo/int-pav2.glb', lay: INT2 }, ss1: { url: 'modelo/int-ss1.glb', lay: INTS1 }, ss2: { url: 'modelo/int-ss2.glb', lay: INTS2 } };
const intCarga = {};
function loadInteriores(andar) {
  const cfg = INT_ANDAR[andar]; if (!cfg) return Promise.resolve(false);
  if (intCarga[andar]) return intCarga[andar];
  return (intCarga[andar] = new Promise((res) => {
    new GLTFLoader().load(cfg.url + '?v=' + VERSAO, (gltf) => {
      const root = gltf.scene; root.userData.andar = andar;
      if (cfg.filtra) for (const n of [...root.children]) { const u = n.userData || {}; if (u.room !== 'terreo' && !AMBIENTES.includes(u.room)) root.remove(n); }
      let pecas = 0;
      root.traverse(o => {
        if (o.userData && o.userData.kind && o.name.startsWith('prop__')) pecas++;
        if (!o.isMesh) return;
        let col = 0, p = o;
        while (p) { if (p.userData && p.userData.collide !== undefined) { col = p.userData.collide; break; } p = p.parent; }
        o.castShadow = !!col; o.receiveShadow = true; o.userData.colide = !!col;
        const ms = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of ms) {
          if (m.map) m.map.anisotropy = ANISO;
          m.envMapIntensity = /porcelanato|quartzo|latao|aluminio|metal|tela|laca|inox|espelho|pedra|vidro/.test(m.name || '') ? 0.9 : 0.45;
          if (/forro/.test(m.name || '')) { m.envMapIntensity = 0.12; m.emissive = new THREE.Color(0x5e5c58); }   // forro de gesso: sem reflexo azul do céu
        }
      });
      intGrupo.add(root); intRaizes.push(root);
      if (!intGrupo.parent) scene.add(intGrupo);
      colPronto = false;                       // a colisão do modo livre passa a incluir os móveis deste pavimento
      renderer.shadowMap.needsUpdate = true;
      intInfo[andar] = { pecas, luzes: luzesDe(andar).length };
      if (luzAndar === andar) { luzAndar = null; usarLuzes(andar); }
      res(true);
    }, undefined, (e) => { console.warn('Interiores não carregados', andar, e); intInfo[andar] = { erro: String(e && e.message || e) }; res(false); });
  }));
}
// conjunto fixo de luzes (não recompila shaders ao trocar de pavimento): reaproveitado pelo pavimento atual
const POOL = { spot: [], point: [] };
(function criaPool() {
  const ns = IS_MOBILE ? 2 : 6, np = IS_MOBILE ? 4 : 6;
  for (let i = 0; i < ns; i++) { const l = new THREE.SpotLight(0xffffff, 0, 5, 0.6, 0.85, 2); intLuzes.add(l, l.target); POOL.spot.push(l); }
  for (let i = 0; i < np; i++) { const l = new THREE.PointLight(0xffffff, 0, 5, 2); intLuzes.add(l); POOL.point.push(l); }
  scene.add(intLuzes);
})();
const BRANCO = new THREE.Color(0xffffff);
function luzesDe(andar) {
  const cfg = INT_ANDAR[andar]; if (!cfg || !intCarga[andar]) return [];
  return cfg.lay.lights.filter(L => !cfg.filtra || AMBIENTES.includes(L.room));
}
let luzAndar = null; const luzPos = new THREE.Vector3(1e5, 0, 0);
function usarLuzes(andar, forca) {
  if (andar === luzAndar && !forca) return; luzAndar = andar;
  const Ls = INT_ANDAR[andar] && intInfo[andar] && !intInfo[andar].erro ? luzesDe(andar) : [];
  // térreo com todas as salas: o conjunto fixo de luzes vai para as fontes mais próximas da câmera (destaque ganha 2 m de vantagem)
  const cx = camera.position.x, cz = -camera.position.z;
  const dist = (L) => Math.hypot(L.x - cx, L.z - cz) - (L.k === 'destaque' ? 2 : 0);
  luzPos.copy(camera.position);
  const spots = Ls.filter(L => L.type === 'spot').sort((a, b) => dist(a) - dist(b)), pts = Ls.filter(L => L.type !== 'spot').sort((a, b) => dist(a) - dist(b));
  POOL.spot.forEach((l, i) => {
    const L = spots[i]; if (!L) { l.intensity = 0; return; }
    l.color.set(L.color).lerp(BRANCO, 0.3); l.intensity = L.intensity; l.distance = L.distance; l.angle = L.angle; l.penumbra = L.penumbra;
    l.position.set(L.x, L.y, -L.z); l.target.position.set(L.tx, L.ty, -L.tz); l.target.updateMatrixWorld();
  });
  POOL.point.forEach((l, i) => {
    const L = pts[i]; if (!L) { l.intensity = 0; return; }
    l.color.set(L.color).lerp(BRANCO, 0.3); l.intensity = L.intensity; l.distance = L.distance; l.position.set(L.x, L.y, -L.z);
  });
}

// ---------- pavimentos, maquete (dollhouse) e corte ----------
const EYE = 1.65, YOLHO = Y.terreo + EYE;
const PORTA = { x: 14.44, z: -4.59, y: Y.terreo };          // vão de vidro da porta principal (fachada oeste)
const FORA = new THREE.Vector3(12.9, YOLHO, PORTA.z);
const PAVS = {
  ss2: { nome: 'Subsolo 2', num: '−2', y: Y.ss2, sub: 'Garagem coberta · rampa interna para o subsolo 1', esconder: ['ss1', 'ss2slab', 'ss1slab', 'terreo', 'terreoTeto', 'pav2', 'pav2Teto', 'caixa', 'site', 'entorno', 'acesso'] },
  ss1: { nome: 'Subsolo 1', num: '−1', y: Y.ss1, sub: 'Garagem coberta · acesso de veículos pela rua', esconder: ['ss1slab', 'terreo', 'terreoTeto', 'pav2', 'pav2Teto', 'caixa', 'site', 'entorno'] },
  terreo: { nome: 'Térreo', num: 'T', y: Y.terreo, sub: 'Recepção, esperas, consultórios e salas de exames', esconder: ['terreoTeto', 'pav2', 'pav2Teto', 'caixa'] },
  pav2: { nome: '2º pavimento', num: '2', y: Y.pav2, sub: 'Consultórios de pediatria, espera e espaço infantil', esconder: ['pav2Teto', 'caixa'] }
};
const PAV_ORDEM = ['ss2', 'ss1', 'terreo', 'pav2'];
const CORTE = 2.35;                                           // altura do corte da maquete acima do piso (paredes cortadas, móveis inteiros)
const clipPlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 1e4);   // sempre ligado (evita recompilar shaders); 1e4 = sem corte
renderer.clippingPlanes = [clipPlane];
function setCorte(h) { clipPlane.constant = h; }
// luz: 'ouro' = fim de tarde (capa e interiores); 'maquete' = luz de estúdio clara para a maquete
const SUN_MAQ = new THREE.Vector3(-0.42, 0.86, 0.30).normalize();
let luzAtual = 'ouro';
function setLuz(tipo) {
  if (tipo === luzAtual) return; luzAtual = tipo;
  if (tipo === 'maquete') {
    sun.position.copy(SUN_TGT).addScaledVector(SUN_MAQ, 90); sun.color.set(0xfff1e0); sun.intensity = 2.4;
    hemi.color.set(0xffffff); hemi.groundColor.set(0xcfc4b4); hemi.intensity = 1.15;
    scene.background = new THREE.Color(0xe9e5de);
  } else {
    sun.position.copy(SUN_TGT).addScaledVector(SUN_DIR, 90); sun.color.set(0xffcf9e); sun.intensity = 3.0;
    hemi.color.set(0xaebbd2); hemi.groundColor.set(0x6e5e50); hemi.intensity = 0.5;
    scene.background = ceuTex;
  }
  renderer.shadowMap.needsUpdate = true;
}
let camadasOcultas = '';
function mostrarCamadas(andar) {   // andar = null: prédio inteiro
  const chave = andar || '';
  if (chave === camadasOcultas) return;
  camadasOcultas = chave;
  const esc = andar ? new Set(PAVS[andar].esconder) : new Set();
  for (const o of partes) o.visible = !esc.has(o.userData.layer);
  renderer.shadowMap.needsUpdate = true;
}
// órbita lenta contínua com inércia
const orb = { az: Math.PI + 0.62, el: 0.80, vel: 0.05, arr: null, alvo: new THREE.Vector3(23.6, 0, -8.7) };
function raioMaquete() { const a = innerWidth / innerHeight; return 36 * Math.max(1, 1.55 / a); }   // retrato: afasta até caber a largura do prédio
function poseMaquete(andar, az) {
  const y = PAVS[andar].y, R = raioMaquete(), A = az === undefined ? orb.az : az;
  const alvo = orb.alvo.clone().setY(y + 0.8);
  const pos = new THREE.Vector3(alvo.x + R * Math.cos(orb.el) * Math.cos(A), alvo.y + R * Math.sin(orb.el), alvo.z + R * Math.cos(orb.el) * Math.sin(A));
  return { pos, alvo, fov: 30 };
}
function poseCapa() {
  const a = innerWidth / innerHeight;
  if (a < 0.8) return { pos: new THREE.Vector3(-8, 4.2, -2.4), tgt: new THREE.Vector3(22, 9.6, -7.4), fov: 62 };
  if (a < 1.25) return { pos: new THREE.Vector3(-10, 3.4, 1.0), tgt: new THREE.Vector3(21, 7.4, -7.4), fov: 44 };
  return { pos: new THREE.Vector3(-9, 3.0, 3.5), tgt: new THREE.Vector3(20, 6.6, -8.6), fov: 34 };
}
// FOV natural no interior (~35 mm): vertical 40° na paisagem; no retrato limita a horizontal a ~58°
function fovInterior() { const a = innerWidth / innerHeight; if (a >= 1) return 40; const v = 2 * Math.atan(Math.tan(29 * Math.PI / 180) / a) * 180 / Math.PI; return Math.min(78, Math.max(40, v)); }

// ---------- ambientes do tour (nós) — só rótulos reais do GLB/planta; área só quando vem de ambientes-brutos.json ----------
function areaDe(andar, nome) { const r = (AMB.rooms[andar] || []).find(q => q.name === nome); return r ? r.area : null; }
function yawPara(px, pz, lx, lz) { return Math.atan2(-(lx - px), -(lz - pz)); }
function yawTheta(th) { return Math.atan2(-Math.cos(th), -Math.sin(th)); }
// caminhos validados passo a passo contra paredes e móveis (proposta-interiores/ferramentas/planejar-percurso-interiores.mjs: 0 colisões)
const NOS = {
  terreo: [
    { id: 'recepcao', nome: 'Recepção', rotulo: 'RECEPÇÃO / ESPERA', frase: 'Balcão em carvalho ripado, o nome Dr. Clóvis em latão e pendentes de luz quente.', pos: [15.4, -4.9], yaw: yawTheta(-0.62), pitch: -0.05,
      entrada: [[12.9, -4.59], [14.2, -4.59], [15.0, -4.7], [15.4, -4.9]] },
    { id: 'espera-sul', nome: 'Espera', rotulo: 'ESPERA SUL', frase: 'Sofá de linho, poltronas de couro caramelo, tapete de lã e arte sobre a parede aqua.', pos: [15.7, -4.1], yaw: yawTheta(1.3), pitch: -0.07,
      de: [[15.4, -4.9], [15.6, -4.5], [15.7, -4.1]] },
    { id: 'espera-norte', nome: 'Espera', rotulo: 'ESPERA NORTE', frase: 'Poltronas de couro junto à parede areia, mesas laterais e quadro em tons de terra.', pos: [21.0, -4.75], yaw: yawPara(21.0, -4.75, 21.5, -7.6), pitch: -0.08,
      de: [[15.7, -4.1], [17.0, -4.6], [19.2, -4.75], [21.0, -4.75]] },
    { id: 'consult-01', nome: 'Consultório Indiferenciado 01', rotulo: 'CONSULT. INDIF. 01', frase: 'Mesa de carvalho, maca em vinil aqua, painel ripado e luz de 4000 K sobre o exame.', pos: [20.6, -14.4], yaw: yawTheta(-2.05), pitch: -0.08,
      de: [[21.0, -4.75], [22.6, -5.35], [26.8, -5.75], [28.3, -5.95], [28.85, -6.9], [28.9, -11.4], [28.2, -12.8], [26.0, -13.1], [21.6, -13.2], [20.75, -13.65], [20.6, -14.4]] },
    { id: 'ultrassom', nome: 'Ultrassonografia', rotulo: 'ULTRASSONOGRAFIA', frase: 'Maca de exame, aparelho de ultrassom com monitor, mocho e cadeira para acompanhante, luz baixa.', pos: [24.3, -11.3], yaw: yawPara(24.3, -11.3, 23.9, -9.0), pitch: -0.14,
      de: [[20.6, -14.4], [20.75, -13.65], [21.6, -13.1], [23.6, -12.95], [24.3, -12.3], [24.3, -11.3]] },
    { id: 'procedimentos', nome: 'Sala de procedimentos', rotulo: 'SALA DE PROCEDIMENTOS', frase: 'Maca sob foco cirúrgico, bancada com pia em quartzo, carrinho de apoio e mocho.', pos: [27.2, -11.4], yaw: yawPara(27.2, -11.4, 26.2, -9.6), pitch: -0.14,
      de: [[24.3, -11.3], [24.35, -12.3], [25.0, -12.95], [26.6, -12.95], [27.2, -12.3], [27.2, -11.4]] },
    { id: 'escada-elevador', nome: 'Escada e elevador', rotulo: 'RECEPÇÃO / ESPERA', frase: 'Degraus em carvalho com espelhos brancos, corrimão de madeira, guarda-corpo de vidro e portas de inox escovado.', pos: [21.0, -6.5], yaw: yawPara(21.0, -6.5, 20.3, -3.2), pitch: 0.03,
      de: [[27.2, -11.4], [27.3, -12.3], [28.2, -12.8], [28.9, -11.4], [28.85, -6.9], [28.3, -5.95], [26.8, -5.75], [22.6, -5.35], [21.5, -5.6], [21.0, -6.5]] }
  ],
  // 2º pavimento: ambientes reais da planta (ambientes-brutos.json / locais.json); trechos validados com a mobília do int-pav2 (488 passos, 0 colisões)
  pav2: [
    { id: 'pav2-kids', nome: 'Espaço infantil', rotulo: 'ESPAÇO KIDS', frase: 'Tapete macio, mesinha com banquinhos coloridos, estante baixa com brinquedos e pufes.', pos: [24.4, -4.9], yaw: yawPara(24.4, -4.9, 23.9, -1.3), pitch: -0.2 },
    { id: 'pav2-espera', nome: 'Espera', rotulo: 'ESPERA', frase: 'Poltronas de couro caramelo junto ao hall da escada e do elevador, com arte em tons de terra.', pos: [24.4, -3.7], yaw: yawPara(24.4, -3.7, 21.9, -5.55), pitch: -0.08,
      de: [[24.4, -4.9], [24.45, -4.3], [24.4, -3.7]] },
    { id: 'pav2-ped03', nome: 'Consultório de pediatria 03', rotulo: 'CONSULT. PEDIATRIA 03', frase: 'Mesa de carvalho, cadeiras em linho aqua, maca e armário — luz neutra sobre o exame.', pos: [17.1, -3.5], yaw: yawPara(17.1, -3.5, 15.9, -1.2), pitch: -0.12,
      de: [[24.4, -3.7], [23.0, -4.4], [21.5, -4.6], [18.2, -4.7], [17.3, -4.3], [17.1, -3.5]] },
    { id: 'pav2-ped01', nome: 'Consultório de pediatria 01', rotulo: 'CONSULT. PEDIATRIA 01', frase: 'Consultório voltado ao norte: mesa junto à janela, maca na parede lateral e quadro colorido.', pos: [17.5, -6.7], yaw: yawPara(17.5, -6.7, 15.9, -8.9), pitch: -0.12,
      de: [[17.1, -3.5], [17.2, -4.3], [17.4, -5.4], [17.5, -6.7]] },
    { id: 'pav2-ped02', nome: 'Consultório de pediatria 02', rotulo: 'CONSULT. PEDIATRIA 02', frase: 'Mesma linguagem dos demais: carvalho, linho aqua e pendente de luz quente sobre a mesa.', pos: [19.5, -6.7], yaw: yawPara(19.5, -6.7, 20.6, -8.9), pitch: -0.12,
      de: [[17.5, -6.7], [17.9, -5.6], [18.7, -5.5], [19.3, -6.0], [19.5, -6.7]] },
    { id: 'pav2-ci06', nome: 'Consultório 06', rotulo: 'CONSULT. INDIF. 06', frase: 'Consultório indiferenciado com mesa, maca e armário embutido junto à porta.', pos: [24.6, -6.85], yaw: yawPara(24.6, -6.85, 23.3, -8.9), pitch: -0.12,
      de: [[19.5, -6.7], [19.6, -5.5], [21.1, -4.6], [23.6, -4.8], [24.4, -5.4], [24.6, -6.85]] }
  ],
  // subsolos: garagens com sinalização (int-ss1/int-ss2); nomes do locais.json e rótulos do GLB; trechos validados (ss1 533 passos, ss2 386 passos, 0 colisões)
  ss1: [
    { id: 'portao-ss1', nome: 'Portão da garagem', frase: 'Entrada de veículos pela rua, no nível do subsolo 1, com placa "Entrada · Subsolo 1".', pos: [7.6, -7.3], yaw: yawPara(7.6, -7.3, 1.5, -7.3), pitch: -0.04 },
    { id: 'gerador-ss1', nome: 'Gerador', frase: 'Abrigo do gerador sinalizado, com faixa zebrada no piso e extintor ao lado.', pos: [12.6, -7.4], yaw: yawPara(12.6, -7.4, 10.4, -4.5), pitch: -0.1,
      de: [[7.6, -7.3], [10.0, -7.6], [12.6, -7.4]] },
    { id: 'garagem-ss1', nome: 'Estacionamento coberto', frase: 'Vagas 17 a 25 numeradas no piso e na parede, batentes de roda e pilares com faixa zebrada.', pos: [16.0, -8.6], yaw: yawPara(16.0, -8.6, 21.3, -8.6), pitch: -0.05,
      de: [[12.6, -7.4], [14.4, -8.1], [16.0, -8.6]] },
    { id: 'hall-ss1', nome: 'Elevador e escada', frase: 'Hall com piso de porcelanato, portal de pedra clara, portas de inox escovado e placas de sinalização.', pos: [21.2, -6.0], yaw: yawPara(21.2, -6.0, 20.4, -2.2), pitch: -0.02,
      de: [[16.0, -8.6], [18.8, -7.4], [21.2, -6.0]] },
    { id: 'rampa-ss1', nome: 'Rampa interna · descida', frase: 'Rampa interna que liga o subsolo 1 ao subsolo 2, indicada pela placa "Desce → Subsolo 2".', pos: [27.9, -14.75], yaw: yawPara(27.9, -14.75, 20.0, -14.75), pitch: -0.1,
      de: [[21.2, -6.0], [23.5, -8.4], [26.6, -11.2], [27.75, -11.9], [27.85, -13.2], [27.9, -14.75]] }
  ],
  ss2: [
    { id: 'garagem-ss2', nome: 'Estacionamento coberto', frase: 'Vagas 1 a 16 numeradas no piso e na parede, batentes de roda e pilares com faixa zebrada.', pos: [16.0, -8.6], yaw: yawPara(16.0, -8.6, 20.8, -8.6), pitch: -0.05 },
    { id: 'hall-ss2', nome: 'Elevador e escada', frase: 'Mesmo acabamento do subsolo 1: porcelanato, portal de pedra, portas de inox e luz no hall.', pos: [21.2, -6.0], yaw: yawPara(21.2, -6.0, 20.4, -2.2), pitch: -0.02,
      de: [[16.0, -8.6], [18.8, -7.4], [21.2, -6.0]] },
    { id: 'rampa-ss2', nome: 'Rampa interna · subida', frase: 'Chegada da rampa interna, com a placa "Sobe → Subsolo 1".', pos: [8.6, -10.55], yaw: yawPara(8.6, -10.55, 15.0, -14.75), pitch: -0.06,
      de: [[21.2, -6.0], [18.0, -7.6], [14.0, -9.0], [12.0, -9.6], [8.6, -10.55]] }
  ]
};
const TOUR_ORDEM = ['terreo', 'pav2', 'ss1', 'ss2'];
for (const andar in NOS) for (const n of NOS[andar]) n.area = n.rotulo ? areaDe(andar, n.rotulo) : null;

// ---------- estado ----------
let modo = 'carregando';      // capa | maquete | entrando | tour | movendo | saindo | livre
let andarAtual = 'terreo';
let anim = null;
const tour = { andar: 'terreo', i: 0, tRep: 0, uYaw: 0, uPitch: 0 };
const body = document.body;
const fadeEl = $('fade');
function setModo(m) { modo = m; body.dataset.modo = m; }
function fadeTo(on, ms) { fadeEl.style.transitionDuration = ms + 'ms'; fadeEl.style.opacity = on ? '1' : '0'; }
const easeIO = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
function mixAng(a, b, t) { let d = ((b - a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI; return a + d * t; }
function olharDe(pos, alvo) { const dx = alvo.x - pos.x, dy = alvo.y - pos.y, dz = alvo.z - pos.z; return { yaw: Math.atan2(-dx, -dz), pitch: Math.atan2(dy, Math.hypot(dx, dz)) }; }
function aplicaCam(pos, yaw, pitch, fov) {
  camera.position.copy(pos); camera.rotation.order = 'YXZ'; camera.rotation.set(pitch, yaw, 0);
  if (Math.abs(camera.fov - fov) > 1e-4) { camera.fov = fov; camera.updateProjectionMatrix(); }
}
function camOlhar() { return { yaw: camera.rotation.y, pitch: camera.rotation.x }; }

// ---------- UI ----------
const cardOver = $('cardOver'), cardTit = $('cardTit'), cardFrase = $('cardFrase'), cardArea = $('cardArea'), pontos = $('pontos');
const hudNome = $('hudNome'), hudSub = $('hudSub');
const nivTit = $('nivTit'), nivSub = $('nivSub'), avisoNivel = $('avisoNivel');
function fmtArea(a) { return a.toFixed(2).replace('.', ',') + ' m²'; }
function marcarNiveis() { const a = (modo === 'tour' || modo === 'movendo' || modo === 'entrando') ? tour.andar : andarAtual; document.querySelectorAll('[data-nivel]').forEach(b => b.classList.toggle('on', b.dataset.nivel === a)); }
function atualizaCard() {
  const lista = NOS[tour.andar] || []; const n = lista[tour.i]; if (!n) return;
  cardOver.textContent = `${PAVS[tour.andar].nome} · ${String(tour.i + 1).padStart(2, '0')} / ${String(lista.length).padStart(2, '0')}`;
  cardTit.textContent = n.nome; cardFrase.textContent = n.frase;
  cardArea.textContent = n.area ? `${fmtArea(n.area)} · área na planta` : '';
  cardArea.style.display = n.area ? '' : 'none';
  pontos.innerHTML = '';
  lista.forEach((q, k) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'ponto' + (k === tour.i ? ' on' : ''); b.setAttribute('aria-label', q.nome); b.addEventListener('click', () => irNo(k)); pontos.appendChild(b); });
  const ka = TOUR_ORDEM.indexOf(tour.andar), ultimo = tour.i === lista.length - 1, primeiro = tour.i === 0;
  $('btnAnt').disabled = primeiro && ka === 0; $('btnProx').disabled = ultimo && ka === TOUR_ORDEM.length - 1;
  $('btnProxTxt').textContent = ultimo ? 'Próximo pavimento' : 'Próximo ambiente';
  $('btnAntTxt').textContent = primeiro && ka > 0 ? 'Pavimento anterior' : 'Anterior';
  marcarNiveis();
  desenhaMapa();
}
function atualizaNivelUI() {
  const P = PAVS[andarAtual];
  nivTit.textContent = P.nome; nivSub.textContent = P.sub;
  $('btnEntrar').textContent = NOS[andarAtual] ? 'Entrar no ' + (andarAtual === 'terreo' ? 'térreo' : P.nome.toLowerCase()) + ' →' : 'Explorar no modo livre →';
  marcarNiveis(); desenhaMapa();
}
function mostraAviso(txt) { avisoNivel.textContent = txt; avisoNivel.classList.remove('on'); void avisoNivel.offsetWidth; avisoNivel.classList.add('on'); }

// ---------- transições ----------
// anim: { t0, dur, pos(e) -> Vector3, olhar(e) -> {yaw,pitch}, fov(e), corte(e)|null, fim }
function animar(o) { anim = Object.assign({ t0: performance.now() }, o); if (REDUCE()) anim.dur = Math.min(anim.dur, 450); }
function irMaquete(andar, instantaneo) {
  andarAtual = andar; atualizaNivelUI();
  const go = () => {
    mostrarCamadas(andar); setCorte(PAVS[andar].y + CORTE); setLuz('maquete'); loadInteriores(andar); usarLuzes(andar);
    const p = poseMaquete(andar); const o = olharDe(p.pos, p.alvo); aplicaCam(p.pos, o.yaw, o.pitch, p.fov);
    setModo('maquete'); mostraAviso(PAVS[andar].nome);
  };
  if (instantaneo) { go(); return; }
  fadeTo(true, 220); setTimeout(() => { go(); fadeTo(false, 260); }, 230);
}
function entrarTour() {
  if (modo !== 'maquete') return;
  const andar = andarAtual, lista = NOS[andar];
  if (!lista) { entrarLivreEm(andar); return; }
  const n = lista[0], y = PAVS[andar].y, ye = y + EYE;
  const p0 = camera.position.clone(), o0 = camOlhar(), f0 = camera.fov, f1 = fovInterior();
  let curva;
  if (n.entrada) {   // térreo: desce em zoom contínuo até a porta e atravessa o vidro da fachada
    const pts = [p0, new THREE.Vector3(2, y + 11, -4.9), new THREE.Vector3(8.2, ye + 1.4, -4.62), new THREE.Vector3(11.3, ye + 0.15, -4.59)]
      .concat(n.entrada.map(([x, z]) => new THREE.Vector3(x, ye, z)));
    curva = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  } else {
    curva = new THREE.CatmullRomCurve3([p0, new THREE.Vector3(n.pos[0], y + 12, n.pos[1]), new THREE.Vector3(n.pos[0], ye + 1.2, n.pos[1]), new THREE.Vector3(n.pos[0], ye, n.pos[1])], false, 'centripetal');
  }
  const portaAlvo = new THREE.Vector3(PORTA.x + 1.5, ye - 0.15, PORTA.z);
  const alvo0 = poseMaquete(andar).alvo;
  mostrarCamadas(null); setLuz('ouro'); loadInteriores(andar); usarLuzes(andar);
  const kp = TOUR_ORDEM.indexOf(andar); if (kp >= 0 && kp < TOUR_ORDEM.length - 1) setTimeout(() => loadInteriores(TOUR_ORDEM[kp + 1]), 6000);   // pré-carga leve do próximo
  tour.andar = andar; tour.i = 0; tour.uYaw = tour.uPitch = 0;
  setModo('entrando'); atualizaCard();
  animar({
    dur: n.entrada ? 4200 : 3000, curva,
    pos: (e) => curva.getPointAt(e),
    olhar: (e) => {
      const p = curva.getPointAt(e);
      const alvo = n.entrada ? alvo0.clone().lerp(portaAlvo, smooth(0, 0.6, e)) : alvo0.clone().lerp(new THREE.Vector3(n.pos[0], y, n.pos[1]), smooth(0, 0.5, e));
      const o = Math.hypot(alvo.x - p.x, alvo.z - p.z) > 0.6 ? olharDe(p, alvo) : o0;
      const k = smooth(0.72, 1, e);
      return { yaw: mixAng(o.yaw, n.yaw, k), pitch: o.pitch + (n.pitch - o.pitch) * k };
    },
    fov: (e) => f0 + (f1 - f0) * smooth(0.1, 0.8, e),
    corte: (e) => n.entrada ? y + CORTE + 40 * smooth(0.25, 0.62, e) : (e < 0.82 ? y + CORTE : y + CORTE + 40 * smooth(0.82, 1, e)),
    fim: () => { setCorte(1e4); chegouNo(); }
  });
}
function chegouNo() { setModo('tour'); tour.tRep = performance.now(); tour.uYaw = tour.uPitch = 0; atualizaCard(); }
function caminhoEntre(andar, a, b) {
  const lista = NOS[andar];
  if (b === a + 1 && lista[b].de) return lista[b].de;
  if (b === a - 1 && lista[a].de) return lista[a].de.slice().reverse();
  return null;
}
function irNo(k) {
  if (modo !== 'tour') return;
  const lista = NOS[tour.andar]; if (k < 0 || k >= lista.length || k === tour.i) return;
  const y = PAVS[tour.andar].y + EYE;
  // nós não vizinhos: encadeia os trechos validados
  let pts = [];
  const passo = k > tour.i ? 1 : -1;
  for (let j = tour.i; j !== k; j += passo) { const c = caminhoEntre(tour.andar, j, j + passo); if (!c) return; pts = pts.concat(pts.length ? c.slice(1) : c); }
  const curva = new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, y, z)), false, 'centripetal');
  const L = curva.getLength();
  const o0 = camOlhar(), n = lista[k];
  tour.i = k; setModo('movendo'); atualizaCard();
  animar({
    dur: Math.min(9000, Math.max(2400, L / 1.35 * 1000)), curva,
    pos: (e) => curva.getPointAt(e),
    olhar: (e) => {
      const tg = curva.getTangentAt(Math.min(0.999, Math.max(0.001, e)));
      const yt = Math.atan2(-tg.x, -tg.z);
      let yw = mixAng(o0.yaw, yt, smooth(0, 0.22, e));
      yw = mixAng(yw, n.yaw, smooth(0.7, 1, e));
      const pt = o0.pitch * (1 - smooth(0, 0.22, e)) + (n.pitch - 0) * smooth(0.7, 1, e) + (-0.03) * (smooth(0, 0.22, e) - smooth(0.7, 1, e));
      return { yaw: yw, pitch: pt };
    },
    fov: () => fovInterior(), corte: null,
    fim: () => chegouNo()
  });
}
function proximo() {
  if (modo !== 'tour') return;
  if (tour.i < NOS[tour.andar].length - 1) { irNo(tour.i + 1); return; }
  const k = TOUR_ORDEM.indexOf(tour.andar); if (k < TOUR_ORDEM.length - 1) trocaAndarTour(TOUR_ORDEM[k + 1], 0);
}
function anterior() {
  if (modo !== 'tour') return;
  if (tour.i > 0) { irNo(tour.i - 1); return; }
  const k = TOUR_ORDEM.indexOf(tour.andar); if (k > 0) { const a = TOUR_ORDEM[k - 1]; trocaAndarTour(a, NOS[a].length - 1); }
}
// troca de pavimento no tour: fusão curta (a escada e o elevador não são percorríveis no modelo) com o título do nível
function trocaAndarTour(andar, i) {
  if (modo !== 'tour' || !NOS[andar] || andar === tour.andar) return;
  setModo('movendo'); loadInteriores(andar);
  fadeTo(true, 380);
  setTimeout(() => {
    tour.andar = andar; tour.i = i; andarAtual = andar; usarLuzes(andar);
    const n = NOS[andar][i]; aplicaCam(new THREE.Vector3(n.pos[0], PAVS[andar].y + EYE, n.pos[1]), n.yaw, n.pitch, fovInterior());
    renderer.shadowMap.needsUpdate = true;
    chegouNo(); mostraAviso(PAVS[andar].nome); fadeTo(false, 420);
    const kp = TOUR_ORDEM.indexOf(andar); if (kp < TOUR_ORDEM.length - 1) setTimeout(() => loadInteriores(TOUR_ORDEM[kp + 1]), 6000);
  }, 400);
}
function sairTour() {
  if (modo !== 'tour' && modo !== 'livre') return;
  const andar = modo === 'livre' ? livre.andar : tour.andar;
  andarAtual = andar; atualizaNivelUI();
  const y = PAVS[andar].y;
  const p0 = camera.position.clone(), o0 = camOlhar(), f0 = camera.fov;
  const alvo = poseMaquete(andar, orb.az);
  const curva = new THREE.CatmullRomCurve3([p0, p0.clone().setY(y + EYE + 1.2), p0.clone().setY(y + 9), alvo.pos.clone().lerp(p0.clone().setY(y + 14), 0.4), alvo.pos], false, 'centripetal');
  setCorte(y + CORTE + 40);
  setModo('saindo');
  animar({
    dur: 3200, curva,
    pos: (e) => curva.getPointAt(e),
    olhar: (e) => { const p = curva.getPointAt(e); const o = olharDe(p, alvo.alvo); const k = smooth(0.05, 0.5, e); return { yaw: mixAng(o0.yaw, o.yaw, k), pitch: o0.pitch + (o.pitch - o0.pitch) * k }; },
    fov: (e) => f0 + (alvo.fov - f0) * smooth(0.2, 0.9, e),
    corte: (e) => y + CORTE + 40 * (1 - smooth(0.0, 0.3, e)),
    fim: () => { mostrarCamadas(andar); setCorte(y + CORTE); setLuz('maquete'); setModo('maquete'); mostraAviso(PAVS[andar].nome); }
  });
}
function voltarCapa() {
  fadeTo(true, 220);
  setTimeout(() => { mostrarCamadas(null); setCorte(1e4); setLuz('ouro'); const c = poseCapa(); const o = olharDe(c.pos, c.tgt); aplicaCam(c.pos, o.yaw, o.pitch, c.fov); setModo('capa'); marcarNiveis(); fadeTo(false, 300); }, 230);
}
function entrarLivreEm(andar) {
  if (!colPronto) montarColisao();
  const p = LOCAIS.places.find(q => q.id === SPAWN_ID[andar]);
  fadeTo(true, 220);
  setTimeout(() => {
    mostrarCamadas(null); setCorte(1e4); setLuz('ouro'); loadInteriores(andar); usarLuzes(andar);
    setModo('livre'); irPara(p, true); aplicaCam(camera.position, livre.yaw, livre.pitch, fovInterior());
    fadeTo(false, 260);
  }, 230);
}
function entrarLivre() {
  if (modo !== 'tour') return;
  if (!colPronto) montarColisao();
  const o = camOlhar();
  livre.yaw = o.yaw; livre.pitch = 0; livre.pes = camera.position.y - EYE; livre.andar = andarDe(livre.pes);
  setModo('livre'); marcarPav(); aplicaOlharL(); nomeLivre(true);
}
function sairLivre() {
  if (modo !== 'livre') return;
  const andar = livre.andar, lista = NOS[andar];
  teclas.clear(); joyL.fwd = joyL.strafe = 0; cancelaAlvo(); livre.vf = livre.vs = 0;
  if (!lista) { sairTour(); return; }
  // volta ao nó mais próximo do pavimento atual
  let k = 0, d = 1e9; lista.forEach((n, j) => { const dd = Math.hypot(n.pos[0] - camera.position.x, n.pos[1] - camera.position.z); if (dd < d) { d = dd; k = j; } });
  fadeTo(true, 200);
  setTimeout(() => {
    tour.andar = andar; tour.i = k; andarAtual = andar; usarLuzes(andar);
    const n = lista[k]; aplicaCam(new THREE.Vector3(n.pos[0], PAVS[andar].y + EYE, n.pos[1]), n.yaw, n.pitch, fovInterior());
    chegouNo(); fadeTo(false, 220);
  }, 210);
}

// ---------- minimapa (planta a partir de ambientes-brutos.json) ----------
const mapa = $('mapa'), mctx = mapa.getContext('2d');
const MB_OBRA = { x0: 13.9, x1: 33.1, z0: -0.4, z1: 17.6 }, MB_SUB = { x0: 0.5, x1: 33.1, z0: -0.4, z1: 17.6 };
let MB = MB_OBRA;
function desenhaMapa() {
  if (!body.classList.contains('mapaOn')) return;
  const W = mapa.width = mapa.clientWidth * Math.min(2, DPR), H = mapa.height = mapa.clientHeight * Math.min(2, DPR);
  const andar = (modo === 'tour' || modo === 'movendo' || modo === 'entrando') ? tour.andar : (modo === 'livre' ? livre.andar : andarAtual);
  MB = andar.startsWith('ss') ? MB_SUB : MB_OBRA;
  const s = Math.min(W / (MB.x1 - MB.x0), H / (MB.z1 - MB.z0)) * 0.94;
  const ox = (W - s * (MB.x1 - MB.x0)) / 2, oz = (H - s * (MB.z1 - MB.z0)) / 2;
  const X = (x) => ox + (x - MB.x0) * s, Z = (z) => oz + (MB.z1 - z) * s;   // norte (z da planta maior) para cima
  mctx.clearRect(0, 0, W, H);
  mctx.lineWidth = Math.max(1, s * 0.05); mctx.strokeStyle = 'rgba(30,34,38,.55)'; mctx.fillStyle = 'rgba(255,255,255,.55)';
  const rs = AMB.rooms[andar] || [];
  if (!rs.length) { mctx.strokeRect(X(14.45), Z(17.2), (32.7 - 14.45) * s, (17.2 - 0.21) * s); }
  for (const r of rs) { if (r.contains && r.contains.length && r.area > 40) continue; mctx.fillRect(X(r.x0), Z(r.z1), (r.x1 - r.x0) * s, (r.z1 - r.z0) * s); mctx.strokeRect(X(r.x0), Z(r.z1), (r.x1 - r.x0) * s, (r.z1 - r.z0) * s); }
  const lista = NOS[andar] || [];
  lista.forEach((n, k) => { mctx.beginPath(); mctx.arc(X(n.pos[0]), Z(-n.pos[1]), s * 0.32, 0, 7); mctx.fillStyle = (k === tour.i && andar === tour.andar) ? '#c8873e' : '#1e2226'; mctx.fill(); });
  if (modo !== 'capa' && modo !== 'maquete') {
    const cx = X(camera.position.x), cz = Z(-camera.position.z), yw = camera.rotation.y;
    mctx.beginPath(); mctx.moveTo(cx, cz); mctx.arc(cx, cz, s * 1.6, -Math.PI / 2 - yw - 0.45, -Math.PI / 2 - yw + 0.45); mctx.closePath(); mctx.fillStyle = 'rgba(200,135,62,.35)'; mctx.fill();
    mctx.beginPath(); mctx.arc(cx, cz, s * 0.28, 0, 7); mctx.fillStyle = '#c8873e'; mctx.fill();
  }
}
mapa.addEventListener('click', (e) => {
  if (modo !== 'tour') return;
  const r = mapa.getBoundingClientRect(), W = mapa.width, H = mapa.height, k = W / r.width;
  const s = Math.min(W / (MB.x1 - MB.x0), H / (MB.z1 - MB.z0)) * 0.94, ox = (W - s * (MB.x1 - MB.x0)) / 2, oz = (H - s * (MB.z1 - MB.z0)) / 2;
  const mx = (e.clientX - r.left) * k, mz = (e.clientY - r.top) * k;
  const lista = NOS[tour.andar] || [];
  lista.forEach((n, j) => { if (Math.hypot(ox + (n.pos[0] - MB.x0) * s - mx, oz + (MB.z1 + n.pos[1]) * s - mz) < s * 0.9) irNo(j); });
});

// ---------- controles ----------
$('btnProx').addEventListener('click', (e) => { e.preventDefault(); proximo(); });
$('btnAnt').addEventListener('click', (e) => { e.preventDefault(); anterior(); });
$('btnSair').addEventListener('click', (e) => { e.preventDefault(); sairTour(); });
$('btnEntrar').addEventListener('click', (e) => { e.preventDefault(); entrarTour(); });
$('btnExplorar').addEventListener('click', (e) => { e.preventDefault(); irMaquete('terreo'); });
$('btnCapaPav').addEventListener('click', (e) => { e.preventDefault(); irMaquete(andarAtual); });
$('btnVoltarCapa').addEventListener('click', (e) => { e.preventDefault(); voltarCapa(); });
$('btnLivre').addEventListener('click', (e) => { e.preventDefault(); if (modo === 'livre') sairLivre(); else if (modo === 'tour') entrarLivre(); else entrarLivreEm(andarAtual); e.currentTarget.blur(); });
$('btnLivreVoltar').addEventListener('click', (e) => { e.preventDefault(); sairLivre(); });
$('btnMapa').addEventListener('click', (e) => { e.preventDefault(); body.classList.toggle('mapaOn'); desenhaMapa(); });
$('btnTela').addEventListener('click', (e) => { e.preventDefault(); const d = document; if (d.fullscreenElement) d.exitFullscreen && d.exitFullscreen(); else d.documentElement.requestFullscreen && d.documentElement.requestFullscreen().catch(() => {}); });
document.querySelectorAll('[data-nivel]').forEach(b => b.addEventListener('click', (e) => { e.preventDefault(); const a = b.dataset.nivel; if (modo === 'capa' || modo === 'maquete') irMaquete(a); else if (modo === 'tour') trocaAndarTour(a, 0); }));
document.querySelectorAll('[data-menu]').forEach(b => b.addEventListener('click', (e) => {
  e.preventDefault(); const m = b.dataset.menu;
  if (m === 'ambientes') { if (modo === 'capa') { irMaquete('terreo', true); entrarTour(); } }
  else if (m === 'pavimentos') irMaquete(andarAtual);
  else if (m === 'planta') { body.classList.toggle('mapaOn'); desenhaMapa(); }
  else if (m === 'livre') entrarLivreEm(andarAtual);
}));
// teclado e roda do mouse (opcional): avançam os ambientes só no tour
let rodaT = 0;
addEventListener('keydown', (e) => {
  if (modo === 'tour') { if (/^(ArrowRight|PageDown|Space)$/.test(e.code)) { e.preventDefault(); proximo(); } else if (/^(ArrowLeft|PageUp)$/.test(e.code)) { e.preventDefault(); anterior(); } else if (e.code === 'Escape') sairTour(); }
  else if (modo === 'maquete') { const k = PAV_ORDEM.indexOf(andarAtual); if (e.code === 'ArrowUp' && k < 3) irMaquete(PAV_ORDEM[k + 1]); else if (e.code === 'ArrowDown' && k > 0) irMaquete(PAV_ORDEM[k - 1]); else if (e.code === 'Enter') entrarTour(); }
});
addEventListener('wheel', (e) => {
  const t = performance.now();
  if (modo === 'tour' && Math.abs(e.deltaY) > 25 && t - rodaT > 1200) { rodaT = t; if (e.deltaY > 0) proximo(); else anterior(); }
  else if (modo === 'maquete') orb.vel += e.deltaY * 0.0004;
}, { passive: true });
// arrastar: orbitar a maquete (inércia) ou olhar em volta no tour
let arrT = null;
canvas.addEventListener('pointerdown', (e) => { if (modo === 'maquete' || modo === 'tour') { arrT = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now() }; try { canvas.setPointerCapture(e.pointerId); } catch (_) {} } });
canvas.addEventListener('pointermove', (e) => {
  if (!arrT || arrT.id !== e.pointerId) return;
  const dx = e.clientX - arrT.x, dy = e.clientY - arrT.y, dt = Math.max(1, performance.now() - arrT.t);
  arrT.x = e.clientX; arrT.y = e.clientY; arrT.t = performance.now();
  if (modo === 'maquete') { orb.az += dx * 0.005; orb.vel = dx * 0.005 / (dt / 1000) * 0.5; orb.el = Math.max(0.45, Math.min(1.25, orb.el + dy * 0.003)); }
  else if (modo === 'tour') { tour.uYaw += dx * 0.004; tour.uPitch = Math.max(-0.6, Math.min(0.5, tour.uPitch + dy * 0.003)); }
});
const fimArrT = (e) => { if (arrT && arrT.id === e.pointerId) arrT = null; };
canvas.addEventListener('pointerup', fimArrT); canvas.addEventListener('pointercancel', fimArrT);
// ---------- MODO LIVRE (andar com WASD/setas ou joystick; olhar arrastando; colisão do passeio: raios a 3 alturas, raio 0,30 m, piso abaixo) ----------
// Circulação vertical verificada no GLB (proposta-interiores/ferramentas/perfil-vertical.mjs):
//  · rampa interna SS2↔SS1: percorrível (superfície contínua de −3,64 a −1,64 e vão aberto na laje do SS1) → anda-se por ela;
//  · escada e elevador: a laje do pavimento de cima é contínua sobre a escada e o elevador é um volume fechado → não dá para subir andando;
//    a troca térreo/2º pav./SS1 é feita pelo seletor de pavimento (fusão curta) no hall da escada e do elevador.
const SPAWN_ID = { ss2: 'garagem-ss2', ss1: 'garagem-ss1', terreo: 'recepcao', pav2: 'hall-pav2' };
const RAIO = 0.30;
const livre = { yaw: 0, pitch: 0, pes: Y.terreo, andar: 'terreo', vel: 0, vf: 0, vs: 0, alvo: null };
let colMeshes = null, pisoMeshes = null, colPronto = false;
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
  pisoMeshes = out.slice();   // piso só da obra: móveis bloqueiam, mas não servem de degrau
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
// altura livre: não deixa entrar onde há algo acima da cabeça (ex.: sob o patamar/lances da escada, 1,75 m do piso)
function tetoBaixo(x, z, pes) {
  rayL.near = 0; rayL.far = EYE + 0.15 - 0.5; rayL.set(_o.set(x, pes + 0.5, z), _d.set(0, 1, 0));
  return rayL.intersectObjects(colMeshes, false).length > 0;
}
window.__qaTetoBaixo = (x, z, pes) => tetoBaixo(x, z, pes ?? livre.pes);
function pisoEm(x, z, pes) {
  rayL.near = 0; rayL.far = 1.2; rayL.set(_o.set(x, pes + 0.45, z), _d.set(0, -1, 0));
  const hits = rayL.intersectObjects(pisoMeshes, false);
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
// footprints da mobília (mesmo registro do Blender): impede atravessar peças de pernas finas (maca, esteira, mesas) que os raios a 3 alturas não pegam
const RMOV = 0.22, ARQ_PECAS = { terreo: INT.pieces, pav2: INT2.pieces, ss1: INTS1.pieces, ss2: INTS2.pieces };
const PECAS = {}; for (const [a, L] of Object.entries(ARQ_PECAS)) PECAS[a] = (L || []).filter(p => p.collide && p.kind !== 'escada' && p.kind !== 'elevador' && p.x1 - p.x0 > 0.05);
function dentroMovel(x, zt, andar) {
  const L = PECAS[andar]; if (!L || !intInfo[andar] || intInfo[andar].erro) return false; const z = -zt;
  for (const p of L) if (x > p.x0 - RMOV && x < p.x1 + RMOV && z > p.z0 - RMOV && z < p.z1 + RMOV) return true;
  return false;
}
window.__qaDentroMovel = (x, z, andar) => dentroMovel(x, z, andar || livre.andar);
function moverLivre(dt) {
  let f = joyL.fwd, s = joyL.strafe;
  if (teclas.has('KeyW') || teclas.has('ArrowUp')) f += 1;
  if (teclas.has('KeyS') || teclas.has('ArrowDown')) f -= 1;
  if (teclas.has('KeyD') || teclas.has('ArrowRight')) s += 1;
  if (teclas.has('KeyA') || teclas.has('ArrowLeft')) s -= 1;
  const corre = teclas.has('ShiftLeft') || teclas.has('ShiftRight');
  // clique/toque no piso: caminha sozinho até o ponto (vira suavemente para ele); qualquer comando manual cancela
  if (livre.alvo) {
    if (f || s) cancelaAlvo();
    else {
      const p = camera.position, dx = livre.alvo.x - p.x, dz = livre.alvo.z - p.z, d = Math.hypot(dx, dz);
      const yt = Math.atan2(-dx, -dz); livre.yaw = mixAng(livre.yaw, yt, Math.min(1, dt * 4));
      const fr = Math.cos(((yt - livre.yaw + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI);
      if (d < 0.22 || performance.now() - livre.alvo.ult > 700) cancelaAlvo();
      else f = Math.max(0, fr) * Math.min(1, d / 0.8 + 0.25);
    }
  }
  const mag = Math.hypot(f, s);
  if (mag > 1) { f /= mag; s /= mag; }
  // aceleração e frenagem suaves (sem trancos)
  const kv = Math.min(1, Math.min(dt, 0.05) * 9);
  livre.vf += (f - livre.vf) * kv; livre.vs += (s - livre.vs) * kv;
  if (Math.abs(livre.vf) < 0.002 && !f) livre.vf = 0; if (Math.abs(livre.vs) < 0.002 && !s) livre.vs = 0;
  f = livre.vf; s = livre.vs;
  if ((f || s) && colPronto) {
    const v = (corre ? 3.2 : 1.6) * Math.min(dt, 0.05);
    const fx = -Math.sin(livre.yaw), fz = -Math.cos(livre.yaw);   // yaw 0 = norte (−z)
    const rx = Math.cos(livre.yaw), rz = -Math.sin(livre.yaw);
    const dx = (fx * f + rx * s) * v, dz = (fz * f + rz * s) * v;
    const p = camera.position;
    const tenta = (mx, mz) => {
      const d = Math.hypot(mx, mz); if (d < 1e-6) return false;
      if (bloqueadoL(p.x, livre.pes, p.z, mx, mz, d)) return false;
      if (dentroMovel(p.x + mx, p.z + mz, livre.andar) && !dentroMovel(p.x, p.z, livre.andar)) return false;
      const h = pisoEm(p.x + mx, p.z + mz, livre.pes);
      if (h === null || h - livre.pes > 0.42 || livre.pes - h > 0.6) return false;
      if (tetoBaixo(p.x + mx, p.z + mz, h) && !tetoBaixo(p.x, p.z, livre.pes)) return false;
      p.x += mx; p.z += mz; livre.pes = h; if (livre.alvo) livre.alvo.ult = performance.now(); return true;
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
canvas.addEventListener('pointerdown', (e) => { if (modo !== 'livre') return; arraste = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t0: performance.now() }; try { canvas.setPointerCapture(e.pointerId); } catch (_) {} });
canvas.addEventListener('pointermove', (e) => {
  if (modo !== 'livre' || !arraste || arraste.id !== e.pointerId) return;
  const k = e.pointerType === 'touch' ? 0.0045 : 0.0032;
  livre.yaw -= (e.clientX - arraste.x) * k; livre.pitch = Math.max(-1.1, Math.min(1.1, livre.pitch - (e.clientY - arraste.y) * k));
  arraste.x = e.clientX; arraste.y = e.clientY;
});
const fimArraste = (e) => {
  if (!arraste || arraste.id !== e.pointerId) return;
  const toque = Math.hypot(e.clientX - arraste.x0, e.clientY - arraste.y0) < 7 && performance.now() - arraste.t0 < 350;
  arraste = null;
  if (toque && e.type === 'pointerup' && modo === 'livre') andarAte(e.clientX, e.clientY);
};
// clique/toque no piso = caminhar até lá (marcador no chão)
const marcaAlvo = new THREE.Mesh(new THREE.RingGeometry(0.16, 0.22, 40), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, depthWrite: false }));
marcaAlvo.rotation.x = -Math.PI / 2; marcaAlvo.visible = false; marcaAlvo.renderOrder = 5; scene.add(marcaAlvo);
const rayC = new THREE.Raycaster(), _ndc = new THREE.Vector2();
function cancelaAlvo() { livre.alvo = null; marcaAlvo.visible = false; }
function andarAte(cx, cy) {
  if (!colPronto) montarColisao();
  _ndc.set((cx / innerWidth) * 2 - 1, -(cy / innerHeight) * 2 + 1);
  camera.updateMatrixWorld(); rayC.setFromCamera(_ndc, camera); rayC.far = 14;
  const h = rayC.intersectObjects(colMeshes, false)[0];
  if (!h || !h.face) return 'sem alvo';
  _n.copy(h.face.normal).transformDirection(h.object.matrixWorld);
  if (_n.y < 0.7 || Math.abs(h.point.y - livre.pes) > 0.45 || pisoMeshes.indexOf(h.object) < 0) return 'não é piso: ' + (h.object.name || h.object.parent && h.object.parent.name) + ' ny=' + _n.y.toFixed(2) + ' y=' + h.point.y.toFixed(2);   // só piso do pavimento atual
  livre.alvo = { x: h.point.x, z: h.point.z, ult: performance.now() };
  marcaAlvo.position.set(h.point.x, h.point.y + 0.02, h.point.z); marcaAlvo.visible = true;
  return true;
}
window.__qaClique = (cx, cy) => andarAte(cx, cy);
window.__qaAndarAte = (x, z) => { if (!colPronto) montarColisao(); livre.alvo = { x, z, ult: performance.now() }; for (let i = 0; i < 400 && livre.alvo; i++) moverLivre(1 / 30); return Object.assign(window.__qaLivre(), { chegou: !livre.alvo }); };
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
    livre.pes = p.y; livre.andar = p.floor; cancelaAlvo(); livre.vf = livre.vs = 0;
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
    const no = (NOS[livre.andar] || []).find(n => n.rotulo === rs[0].name && !/ESPERA|RECEPÇÃO/.test(n.rotulo));
    if (no) nome = no.nome;
    sub = PAVS[livre.andar].nome + ' · modo livre';
  }
  else if (livre.andar === 'ss1' || livre.andar === 'ss2') sub = 'Garagem · modo livre';
  if (forca || hudNome.textContent !== nome) { hudNome.textContent = nome; hudSub.textContent = sub; }
}
window.__qaLivre = () => ({ modo, andar: livre.andar, pes: +livre.pes.toFixed(3), pos: camera.position.toArray().map(v => +v.toFixed(3)), yaw: +livre.yaw.toFixed(3), colisoes: __qaColisoes, malhasColisao: colMeshes ? colMeshes.length : 0, nome: hudNome.textContent, alvo: livre.alvo ? [+livre.alvo.x.toFixed(2), +livre.alvo.z.toFixed(2)] : null });
window.__qaPitch = (p) => { livre.pitch = p; aplicaOlharL(); return true; };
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
  if (modo === 'capa') { const c = poseCapa(); const o = olharDe(c.pos, c.tgt); aplicaCam(c.pos, o.yaw, o.pitch, c.fov); }
  desenhaMapa();
}
addEventListener('resize', resize);

let fps = 0, nF = 0, tF = performance.now(), lastTs = performance.now(), lentos = 0, tMapa = 0;
function ajustaQualidade() {
  if (!autoQ || document.hidden) return;
  if (fps < 38 && tier < TIERS.length - 1) { if (++lentos >= 2) { tier++; lentos = 0; applyTier(); } }
  else lentos = 0;
}
function frame(ts) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.25, (ts - lastTs) / 1000) || 0.016; lastTs = ts;
  if (luzAndar && camera.position.distanceToSquared(luzPos) > 2.25) usarLuzes(luzAndar, true);   // reatribui as luzes a cada 1,5 m percorrido
  nF++; if (ts - tF >= 1000) { fps = Math.round(nF * 1000 / (ts - tF)); nF = 0; tF = ts; ajustaQualidade(); }
  if (anim) {
    const k = Math.min(1, (ts - anim.t0) / anim.dur), e = easeIO(k);
    const o = anim.olhar(e);
    aplicaCam(anim.pos(e), o.yaw, o.pitch, anim.fov(e));
    if (anim.corte) setCorte(anim.corte(e));
    if (k >= 1) { const f = anim.fim; anim = null; f && f(); }
  } else if (modo === 'maquete') {
    if (!arrT) { orb.az += orb.vel * dt; orb.vel += (0.05 - orb.vel) * Math.min(1, dt * 1.2); }   // inércia volta à órbita lenta
    const p = poseMaquete(andarAtual); const o = olharDe(p.pos, p.alvo); aplicaCam(p.pos, o.yaw, o.pitch, p.fov);
  } else if (modo === 'tour') {
    const n = NOS[tour.andar][tour.i];
    const t = (ts - tour.tRep) / 1000;
    const pan = REDUCE() ? 0 : 0.34 * Math.sin(t * 2 * Math.PI / 18) * smooth(0, 3, t);   // giro lento autônomo para revelar o ambiente
    if (!arrT) { tour.uYaw *= Math.exp(-dt * 0.25); tour.uPitch *= Math.exp(-dt * 0.6); }
    aplicaCam(camera.position, n.yaw + pan + tour.uYaw, n.pitch + tour.uPitch, fovInterior());
  } else if (modo === 'livre') {
    moverLivre(dt); nomeLivre();
  }
  const dentro = modo === 'tour' || modo === 'movendo' || modo === 'livre' || (modo === 'entrando' && camera.position.x > PORTA.x - 0.5) || (modo === 'saindo' && anim && (performance.now() - anim.t0) < 900);
  fill.intensity += ((dentro ? 0.6 : 0) - fill.intensity) * Math.min(1, dt * 4);
  if (body.classList.contains('mapaOn') && ts - tMapa > 120) { tMapa = ts; desenhaMapa(); }
  if (composer) composer.render(); else renderer.render(scene, camera);
}

// ---------- QA ----------
window.__qaFps = () => fps;
window.__qaTier = () => ({ tier, ...TIERS[tier], aniso: ANISO, dpr: DPR, mobile: IS_MOBILE, reduce: REDUCE() });
window.__qaEstado = () => ({ modo, andar: andarAtual, tourAndar: tour.andar, no: tour.i, nome: cardTit.textContent, cam: camera.position.toArray().map(v => +v.toFixed(3)), fov: +camera.fov.toFixed(1), corte: +clipPlane.constant.toFixed(2), anim: !!anim, interiores: intInfo, luzes: luzAndar });
window.__qaCam = (px, py, pz, tx, ty, tz, fov, corte, andar) => { anim = null; setModo('qa'); mostrarCamadas(andar || null); setCorte(corte || 1e4); setLuz('ouro'); if (andar) { loadInteriores(andar); usarLuzes(andar); } const o = olharDe(new THREE.Vector3(px, py, pz), new THREE.Vector3(tx, ty, tz)); aplicaCam(new THREE.Vector3(px, py, pz), o.yaw, o.pitch, fov || 50); renderer.shadowMap.needsUpdate = true; return true; };
window.__qaMaquete = (a) => { irMaquete(a || 'terreo', true); return window.__qaEstado(); };
window.__qaEntrarTour = () => entrarTour();
window.__qaProximo = () => proximo();
window.__qaAnterior = () => anterior();
window.__qaSair = () => sairTour();
window.__qaNos = () => Object.fromEntries(Object.entries(NOS).map(([k, v]) => [k, v.map(n => ({ id: n.id, nome: n.nome, area: n.area }))]));

// ---------- início ----------
(async () => {
  try {
    await Promise.all([loadSky(), loadModel()]);
    buildAcabamentos();
    loadInteriores('terreo');   // interiores do térreo logo depois da capa (não bloqueia a primeira imagem)
  } catch (e) {
    falha('Não foi possível carregar o modelo 3D. ' + (e && e.message ? e.message : ''), e);
    return;
  }
  // estatísticas reais da capa (dados da planta e do GLB)
  const vagas = new Set(); modeloRaiz.traverse(o => { const m = /vaga_(\d+)/.exec(o.name || ''); if (m) vagas.add(m[1]); });
  $('stVagas').textContent = vagas.size; $('stAmb').textContent = (AMB.rooms.terreo || []).length + (AMB.rooms.pav2 || []).length;
  resize();
  const c = poseCapa(); const o = olharDe(c.pos, c.tgt); aplicaCam(c.pos, o.yaw, o.pitch, c.fov);
  renderer.shadowMap.needsUpdate = true;
  applyTier();
  setModo('capa'); marcarNiveis();
  const ld = $('loading'); ld.style.opacity = '0'; setTimeout(() => ld.remove(), 700);
  window.__qaReady = true;
  requestAnimationFrame(frame);
})();
