// Valida e planeja o percurso interno usando a MESMA regra de colisão do passeio (raios a 3 alturas + raio 0,30 m + piso abaixo).
// Lê o GLB (cópia sem Draco), monta só as malhas visíveis no térreo com a obra concluída e faz A* numa grade de 10 cm.
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import * as THREE from 'three';
import { computeBoundsTree, acceleratedRaycast } from 'three-mesh-bvh';
import { writeFileSync } from 'fs';
THREE.BufferGeometry.prototype.computeBoundsTree = computeBoundsTree;
THREE.Mesh.prototype.raycast = acceleratedRaycast;

const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read('docs/modelo/obra-dr-clovis-sem-draco.glb');
const ANDAR = process.env.ANDAR || 'terreo';
const YS = { ss2: -3.72, ss1: -1.12, terreo: 1.48, pav2: 5.16 };
const HIDES = {
  terreo: ['ss2', 'ss1', 'rampa', 'ss2slab', 'ss1slab', 'pav2', 'pav2Teto', 'caixa', 'fundacao'],
  pav2: ['ss2', 'ss1', 'rampa', 'ss2slab', 'ss1slab', 'terreo', 'terreoTeto', 'caixa', 'fundacao'],
  ss1: ['ss2', 'ss2slab', 'terreo', 'terreoTeto', 'pav2', 'pav2Teto', 'caixa', 'fundacao'],
  ss2: ['ss1', 'ss1slab', 'terreo', 'terreoTeto', 'pav2', 'pav2Teto', 'caixa', 'fundacao', 'acesso'],
};
const HIDE = new Set(HIDES[ANDAR]);
const meshes = [];
for (const node of doc.getRoot().listNodes()) {
  const m = node.getMesh(); if (!m) continue;
  const ex = node.getExtras() || {};
  if (ex.until || ex.kind === 'label' || HIDE.has(ex.layer)) continue;
  if (ex.only && !ex.only.split(',').includes('obra')) continue;
  const mw = new THREE.Matrix4().fromArray(node.getWorldMatrix());
  for (const prim of m.listPrimitives()) {
    const pos = prim.getAttribute('POSITION'); if (!pos) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos.getArray()), 3));
    const idx = prim.getIndices(); if (idx) g.setIndex(new THREE.BufferAttribute(new Uint32Array(idx.getArray()), 1));
    g.applyMatrix4(mw); g.computeBoundsTree();
    const me = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
    me.userData.name = node.getName() + '/' + (prim.getMaterial()?.getName() || '');
    me.updateMatrixWorld(true);
    meshes.push(me);
  }
}
// móveis da proposta (só peças com colisão)
const INTF = process.env.INTGLB === 'none' ? null : (process.env.INTGLB || (ANDAR === 'terreo' ? 'docs/modelo/interiores.glb' : null));
const doc2 = INTF ? await io.read(INTF) : null;
let nMov = 0;
if (doc2) for (const node of doc2.getRoot().listNodes()) {
  const m = node.getMesh(); if (!m) continue;
  let col = 1, p = node;
  while (p) { const ex = p.getExtras ? (p.getExtras() || {}) : {}; if (ex.collide !== undefined) { col = ex.collide; break; } const ps = p.listParents().filter(x => x.propertyType === 'Node'); p = ps[0]; }
  if (!col) continue;
  const mw = new THREE.Matrix4().fromArray(node.getWorldMatrix());
  for (const prim of m.listPrimitives()) {
    const pos = prim.getAttribute('POSITION'); if (!pos) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos.getArray()), 3));
    const idx = prim.getIndices(); if (idx) g.setIndex(new THREE.BufferAttribute(new Uint32Array(idx.getArray()), 1));
    g.applyMatrix4(mw); g.computeBoundsTree();
    const me = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
    me.userData.name = 'movel:' + node.getName();
    meshes.push(me); nMov++;
  }
}
console.log('malhas', meshes.length, 'moveis', nMov);
const EYE = 1.65, YF = YS[ANDAR], OY = YF + EYE, RAIO = 0.30;
const ray = new THREE.Raycaster();
const o = new THREE.Vector3(), d = new THREE.Vector3(), nw = new THREE.Vector3(), nm = new THREE.Matrix3();
function bloqueado(ox, oz, dx, dz) {
  const dist = Math.hypot(dx, dz); if (dist < 1e-6) return false;
  d.set(dx, 0, dz).normalize(); ray.near = 0.02; ray.far = dist + RAIO;
  for (const hy of [OY - 1.35, OY - 0.75, OY - 0.15]) {
    o.set(ox, hy, oz); ray.set(o, d);
    for (const h of ray.intersectObjects(meshes, false)) {
      if (h.face) { nw.copy(h.face.normal); if (Math.abs(nw.y) > 0.55) continue; }
      if (h.distance < dist + RAIO) return h.object.userData.name;
    }
  }
  return false;
}
function temPiso(x, z) {
  ray.near = 0.05; ray.far = EYE + 0.6; ray.set(o.set(x, OY, z), d.set(0, -1, 0));
  const hs = ray.intersectObjects(meshes, false);
  return hs.length > 0 && hs[0].distance < EYE + 0.55;
}
// grade
const S = 0.1, X0 = ANDAR.startsWith('ss') ? -10.0 : 12.0, X1 = 33.0, Z0 = -18.0, Z1 = 0.5;
const NX = Math.round((X1 - X0) / S) + 1, NZ = Math.round((Z1 - Z0) / S) + 1;
const cx = i => X0 + i * S, cz = k => Z0 + k * S;
const ok = new Int8Array(NX * NZ).fill(-1);
const piso = (i, k) => { const id = k * NX + i; if (ok[id] < 0) ok[id] = temPiso(cx(i), cz(k)) ? 1 : 0; return ok[id] === 1; };
const DIRS = [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
const edgeCache = new Map();
function pode(i, k, di, dk) {
  const key = (k * NX + i) * 8 + DIRS.findIndex(v => v[0] === di && v[1] === dk);
  if (edgeCache.has(key)) return edgeCache.get(key);
  const r = piso(i + di, k + dk) && !bloqueado(cx(i), cz(k), di * S, dk * S);
  edgeCache.set(key, r); return r;
}
// custo extra perto de parede (mantém o caminho no meio das passagens)
const clrCache = new Map();
function folga(i, k) {
  const id = k * NX + i; if (clrCache.has(id)) return clrCache.get(id);
  let c = 0;
  for (let a = 0; a < 8; a++) { const t = a * Math.PI / 4; if (bloqueado(cx(i), cz(k), Math.cos(t) * 0.35, Math.sin(t) * 0.35)) c++; }
  clrCache.set(id, c); return c;
}
const toI = x => Math.round((x - X0) / S), toK = z => Math.round((z - Z0) / S);
function astar(a, b) {
  const si = toI(a[0]), sk = toK(a[1]), gi = toI(b[0]), gk = toK(b[1]);
  const N = NX * NZ, g = new Float64Array(N).fill(Infinity), came = new Int32Array(N).fill(-1);
  const open = [[0, si, sk]]; g[sk * NX + si] = 0; let it = 0;
  while (open.length) {
    let bi = 0; for (let j = 1; j < open.length; j++) if (open[j][0] < open[bi][0]) bi = j;
    const [, i, k] = open.splice(bi, 1)[0]; const id = k * NX + i;
    if (i === gi && k === gk) break;
    if (++it > 60000) break;
    for (const [di, dk] of DIRS) {
      const ni = i + di, nk = k + dk; if (ni < 0 || nk < 0 || ni >= NX || nk >= NZ) continue;
      if (!pode(i, k, di, dk)) continue;
      const nid = nk * NX + ni, cost = g[id] + Math.hypot(di, dk) * S * (1 + 0.6 * folga(ni, nk));
      if (cost < g[nid]) { g[nid] = cost; came[nid] = id; open.push([cost + Math.hypot(ni - gi, nk - gk) * S, ni, nk]); }
    }
  }
  const gid = gk * NX + gi; if (!isFinite(g[gid])) return null;
  const path = []; for (let c = gid; c >= 0; c = came[c]) path.push([+cx(c % NX).toFixed(2), +cz(Math.floor(c / NX)).toFixed(2)]);
  return path.reverse();
}
// simplifica: mantém pontos enquanto a reta entre eles não bate (mesma regra, com folga)
function simplifica(p) {
  const out = [p[0]]; let a = 0;
  while (a < p.length - 1) {
    let b = p.length - 1;
    while (b > a + 1) {
      const [x0, z0] = p[a], [x1, z1] = p[b];
      let livre = !bloqueado(x0, z0, x1 - x0, z1 - z0);
      if (livre) { const n = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 0.1); for (let s = 1; s < n && livre; s++) { const t = s / n; if (!temPiso(x0 + (x1 - x0) * t, z0 + (z1 - z0) * t)) livre = false; } }
      if (livre) break; b--;
    }
    out.push(p[b]); a = b;
  }
  return out;
}
const args = JSON.parse(process.argv[2] || '{}');
const pts = args.pts || {};
const res = {};
for (const [nome, [a, b]] of Object.entries(args.legs || {})) {
  const t0 = Date.now(); const p = astar(pts[a], pts[b]);
  res[nome] = p ? { bruto: p.length, pts: simplifica(p) } : null;
  console.log(nome, p ? `ok ${p.length} células -> ${res[nome].pts.length} pontos` : 'SEM CAMINHO', (Date.now() - t0) + 'ms', p ? JSON.stringify(res[nome].pts) : '');
}
if (args.probe) for (const [z] of args.probe) { for (const hy of [0.3, 0.9, 1.5, 2.2]) { ray.near=0; ray.far=6; ray.set(o.set(11.5, YF+hy, z), d.set(1,0,0)); console.log("probe z",z,"h",hy, ray.intersectObjects(meshes,false).slice(0,4).map(h=>h.object.userData.name.split("__").slice(-1)[0]+"@x"+h.point.x.toFixed(2)).join(" ")); } }
if (args.scan) { let prev=""; for (let z=args.scan[0]; z>=args.scan[1]; z-=0.02) { ray.near=0; ray.far=6; ray.set(o.set(11.5, YF+1.2, z), d.set(1,0,0)); const h=ray.intersectObjects(meshes,false)[0]; const s=h? h.object.userData.name.split("/")[1]+"@"+h.point.x.toFixed(2):"livre"; if(s!==prev){console.log("z",z.toFixed(2),s); prev=s;} } }
if (args.check) for (const [x, z] of args.check) console.log('check', x, z, 'piso', temPiso(x, z), 'E', bloqueado(x, z, 1, 0), 'W', bloqueado(x, z, -1, 0), 'N', bloqueado(x, z, 0, -1), 'S', bloqueado(x, z, 0, 1));
if (args.out) writeFileSync(args.out, JSON.stringify({ pts, res }, null, 1));
// valida curvas finais (mesma interpolação do app): cada passo de 5 cm não pode bater em parede e precisa de piso
if (args.curvas) {
  let total = 0, falhas = [];
  for (const [nome, pts] of Object.entries(args.curvas)) {
    const c = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(p[0], OY, p[1])), false, 'centripetal');
    const L = c.getLength(), n = Math.ceil(L / 0.05);
    let prev = c.getPointAt(0), minFolga = 9;
    for (let s = 1; s <= n; s++) {
      const p = c.getPointAt(s / n);
      const porta = ANDAR === 'terreo' && prev.x < 14.75 && p.x > 14.0;   // travessia da porta de vidro (vão da porta da planta)
      const b = porta ? false : bloqueado(prev.x, prev.z, p.x - prev.x, p.z - prev.z);
      if (b || !temPiso(p.x, p.z)) falhas.push([nome, +p.x.toFixed(2), +p.z.toFixed(2), b || 'sem piso']);
      prev = p; total++;
    }
    console.log('curva', nome, 'comprimento', L.toFixed(2), 'm', 'passos', n);
  }
  console.log('passos testados', total, 'falhas', falhas.length, JSON.stringify(falhas.slice(0, 10)));
}
// mapa ASCII (planta, z da planta crescendo para baixo): '#' parede a <=0,15 m, '.' livre, ' ' sem piso
if (args.mapa) {
  const [xa, xb, za, zb, st] = args.mapa;
  let hdr = '      '; for (let x = xa; x <= xb + 1e-6; x += st) hdr += (Math.round(x * 10) % 10 === 0 ? String(Math.round(x) % 10) : ' ');
  console.log(hdr);
  for (let zp = za; zp <= zb + 1e-6; zp += st) {
    let l = zp.toFixed(2).padStart(6);
    for (let x = xa; x <= xb + 1e-6; x += st) {
      const z = -zp;
      if (!temPiso(x, z)) { l += ' '; continue; }
      let b = false; for (const [dx, dz] of [[1,0],[-1,0],[0,1],[0,-1]]) if (bloqueado(x, z, dx * 0.0, dz * 0.0 + 1e-4) || bloqueado(x, z, dx * 0.12, dz * 0.12)) { b = true; break; }
      l += b ? '#' : '.';
    }
    console.log(l);
  }
}
// mapa2: ocupação real vista de cima (sem raio de folga): '#' algo entre 0,2 m e 2,2 m acima do piso, '.' piso livre, ' ' vazio
if (args.mapa2) {
  const [xa, xb, za, zb, st] = args.mapa2;
  let hdr = '      '; for (let x = xa; x <= xb + 1e-6; x += st) hdr += (Math.abs(x - Math.round(x)) < st / 2 ? String(((Math.round(x) % 10) + 10) % 10) : ' ');
  console.log(hdr);
  for (let zp = za; zp <= zb + 1e-6; zp += st) {
    let l = zp.toFixed(2).padStart(6);
    for (let x = xa; x <= xb + 1e-6; x += st) {
      let w = false; ray.near = 0; ray.far = st;
      for (const hy of [0.5, 1.2]) for (const [dx, dz] of [[1,0],[-1,0],[0,1],[0,-1]]) { if (w) break; ray.set(o.set(x, YF + hy, -zp), d.set(dx, 0, dz)); if (ray.intersectObjects(meshes, false).length) w = true; }
      l += w ? '#' : (temPiso(x, -zp) ? '.' : ' ');
    }
    console.log(l);
  }
}
// altura: grade de alturas da primeira superfície abaixo de y0 (planta), p/ medir escada e elevador
if (args.altura) {
  const [xa, xb, za, zb, st, y0] = args.altura;
  let hdr = '      '; for (let x = xa; x <= xb + 1e-6; x += st) hdr += (Math.abs(x - Math.round(x)) < st / 2 ? String(((Math.round(x) % 10) + 10) % 10).padStart(5) : '     ');
  console.log(hdr);
  for (let zp = za; zp <= zb + 1e-6; zp += st) {
    let l = zp.toFixed(2).padStart(6);
    for (let x = xa; x <= xb + 1e-6; x += st) { ray.near = 0; ray.far = 12; ray.set(o.set(x, y0, -zp), d.set(0, -1, 0)); const h = ray.intersectObjects(meshes, false)[0]; l += h ? h.point.y.toFixed(2).padStart(5) : '  -- '; }
    console.log(l);
  }
}
// perfil: ao longo de z (planta) em x fixo, primeira superfície abaixo de y0 e o nome da malha
if (args.perfil) for (const [x, za, zb, st, y0] of args.perfil) {
  let prev = '';
  for (let zp = za; zp <= zb + 1e-6; zp += st) { ray.near = 0; ray.far = 12; ray.set(o.set(x, y0, -zp), d.set(0, -1, 0)); const h = ray.intersectObjects(meshes, false)[0]; const sgn = h ? h.point.y.toFixed(3) + ' ' + h.object.userData.name : '--'; if (sgn !== prev) { console.log('x', x, 'z', zp.toFixed(2), sgn); prev = sgn; } }
}
// raio horizontal: [x, y, zplan, dx, dzplan] -> lista de acertos
if (args.raio) for (const [x, y, zp, dx, dzp] of args.raio) { ray.near = 0; ray.far = 8; ray.set(o.set(x, y, -zp), d.set(dx, 0, -dzp).normalize()); console.log('raio', x, y, zp, dx, dzp, ray.intersectObjects(meshes, false).slice(0, 4).map(h => `${h.distance.toFixed(3)}@${h.object.userData.name}`).join(' | ')); }
// aberturas: para cada ambiente do pavimento (ambientes-brutos.json), percorre as 4 paredes por dentro e lista vãos (porta) e vidros (janela)
if (args.aberturas) {
  const { readFileSync } = await import('fs');
  const AMB = JSON.parse(readFileSync('dados/ambientes-brutos.json'));
  const res = {};
  for (const r of AMB.rooms[ANDAR] || []) {
    if (args.aberturas !== true && !args.aberturas.includes(r.name)) continue;
    const lados = { s: [], n: [], o: [], l: [] };
    const st = 0.05, inset = 0.12;
    const tipo = (x, zp, dx, dzp) => {
      const hit = (y) => { ray.near = 0; ray.far = 0.45; ray.set(o.set(x, y, -zp), d.set(dx, 0, -dzp)); const h = ray.intersectObjects(meshes, false)[0]; return h ? h.object.userData.name : null; };
      const a = hit(YF + 1.0), b = hit(YF + 2.35);
      if (!a) return b ? 'P' : 'A';            // porta (verga acima) ou abertura total
      return /vidro|esq/.test(a) ? 'J' : '#';
    };
    for (let x = r.x0 + 0.1; x <= r.x1 - 0.1; x += st) { lados.s.push(tipo(x, r.z0 + inset, 0, -1)); lados.n.push(tipo(x, r.z1 - inset, 0, 1)); }
    for (let z = r.z0 + 0.1; z <= r.z1 - 0.1; z += st) { lados.o.push(tipo(r.x0 + inset, z, -1, 0)); lados.l.push(tipo(r.x1 - inset, z, 1, 0)); }
    const seg = (arr, a0) => { const out = []; let cur = null; arr.forEach((c, i) => { const p = +(a0 + 0.1 + i * st).toFixed(2); if (c !== '#') { if (cur && cur.t === c) cur.b = p; else { cur = { t: c, a: p, b: p }; out.push(cur); } } else cur = null; }); return out.filter(s => s.b - s.a >= 0.3).map(s => `${s.t}${s.a}-${s.b}`).join(' '); };
    res[r.name] = { x: [r.x0, r.x1], z: [r.z0, r.z1], s: seg(lados.s, r.x0), n: seg(lados.n, r.x0), o: seg(lados.o, r.z0), l: seg(lados.l, r.z0) };
    console.log(r.name.padEnd(32), `x ${r.x0.toFixed(2)}-${r.x1.toFixed(2)} z ${r.z0.toFixed(2)}-${r.z1.toFixed(2)} | S(z0): ${res[r.name].s} | N(z1): ${res[r.name].n} | O(x0): ${res[r.name].o} | L(x1): ${res[r.name].l}`);
  }
}
