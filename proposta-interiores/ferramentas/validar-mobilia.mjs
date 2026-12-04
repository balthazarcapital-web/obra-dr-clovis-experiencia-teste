import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import * as THREE from 'three';
import { computeBoundsTree, acceleratedRaycast } from 'three-mesh-bvh';
import { readFileSync } from 'fs';
THREE.BufferGeometry.prototype.computeBoundsTree = computeBoundsTree;
THREE.Mesh.prototype.raycast = acceleratedRaycast;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read('docs/modelo/obra-dr-clovis-sem-draco.glb');
const HIDE = new Set(['ss2','ss1','rampa','ss2slab','ss1slab','pav2','pav2Teto','caixa','fundacao']);
const meshes = [];
for (const node of doc.getRoot().listNodes()) {
  const m = node.getMesh(); if (!m) continue; const ex = node.getExtras() || {};
  if (ex.until || ex.kind === 'label' || HIDE.has(ex.layer)) continue;
  if (ex.only && !ex.only.split(',').includes('obra')) continue;
  const mw = new THREE.Matrix4().fromArray(node.getWorldMatrix());
  for (const prim of m.listPrimitives()) { const pos = prim.getAttribute('POSITION'); if (!pos) continue;
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos.getArray()), 3));
    const idx = prim.getIndices(); if (idx) g.setIndex(new THREE.BufferAttribute(new Uint32Array(idx.getArray()), 1));
    g.applyMatrix4(mw); g.computeBoundsTree(); const me = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
    me.userData.name = node.getName(); me.updateMatrixWorld(true); meshes.push(me); } }
const L = JSON.parse(readFileSync('dados/interiores-layout.json', 'utf8'));
const FL = 1.48, rc = new THREE.Raycaster(); const dn = new THREE.Vector3(0, -1, 0);
let bad = 0; const SKIP = new Set(['escada', 'elevador']);
for (const p of L.pieces) {
  if (SKIP.has(p.kind) || !p.collide) continue;
  const hits = []; const e = 0.03;
  const X0 = p.x0 + e, X1 = p.x1 - e, Z0 = p.z0 + e, Z1 = p.z1 - e;
  const segs = [[X0, Z0, X1, Z0], [X1, Z0, X1, Z1], [X1, Z1, X0, Z1], [X0, Z1, X0, Z0], [X0, Z0, X1, Z1], [X1, Z0, X0, Z1]];
  for (let t = 0.25; t < 1; t += 0.25) { segs.push([X0, Z0 + (Z1 - Z0) * t, X1, Z0 + (Z1 - Z0) * t]); segs.push([X0 + (X1 - X0) * t, Z0, X0 + (X1 - X0) * t, Z1]); }
  for (const hy of [0.1, 0.3, 0.9, 1.5]) for (const [ax, az, bx, bz] of segs) {
    const o = new THREE.Vector3(ax, FL + hy, -az), d = new THREE.Vector3(bx - ax, 0, -(bz - az)); const len = d.length(); if (len < 1e-3) continue;
    rc.set(o, d.normalize()); rc.far = len; const h = rc.intersectObjects(meshes, false)[0];
    if (h) hits.push([+ax.toFixed(2), +az.toFixed(2), hy, +h.distance.toFixed(2), h.object.userData.name]);
  }
  if (hits.length) { bad++; console.log('PAREDE', p.name, p.room, `x ${p.x0}-${p.x1} z ${p.z0}-${p.z1}`, hits.length, JSON.stringify(hits.slice(0, 3))); }
}
// sobreposição entre peças com colisão
const C = L.pieces.filter(p => p.collide && !SKIP.has(p.kind));
for (let i = 0; i < C.length; i++) for (let j = i + 1; j < C.length; j++) {
  const a = C[i], b = C[j]; const ox = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), oz = Math.min(a.z1, b.z1) - Math.max(a.z0, b.z0);
  if (ox > 0.02 && oz > 0.02) console.log('SOBREPOE', a.name, b.name, ox.toFixed(2), oz.toFixed(2));
}
// zonas de porta (0,8 m para dentro do ambiente) livres
const DZ = JSON.parse(process.argv[2] || '[]');
for (const d of DZ) for (const p of C) { const ox = Math.min(d[2], p.x1) - Math.max(d[1], p.x0), oz = Math.min(d[4], p.z1) - Math.max(d[3], p.z0); if (ox > 0.01 && oz > 0.01) console.log('PORTA', d[0], p.name); }
console.log('FIM peças', L.pieces.length, 'com problema de parede', bad);
