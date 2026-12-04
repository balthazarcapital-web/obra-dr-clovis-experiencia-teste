// Lista painéis de pintura da a4 (paredes.json) que não encostam em parede real do GLB (ficam "flutuando").
import { NodeIO } from '@gltf-transform/core';
import * as THREE from 'three';
import { computeBoundsTree, acceleratedRaycast } from 'three-mesh-bvh';
import { readFileSync, writeFileSync } from 'fs';
THREE.BufferGeometry.prototype.computeBoundsTree = computeBoundsTree;
THREE.Mesh.prototype.raycast = acceleratedRaycast;
const doc = await new NodeIO().read('docs/modelo/obra-dr-clovis-sem-draco.glb');
const meshes = [];
for (const node of doc.getRoot().listNodes()) {
  const m = node.getMesh(); if (!m) continue; const ex = node.getExtras() || {};
  if (ex.until || ex.kind === 'label' || (ex.only && !ex.only.split(',').includes('obra'))) continue;
  const mw = new THREE.Matrix4().fromArray(node.getWorldMatrix());
  for (const prim of m.listPrimitives()) {
    const pos = prim.getAttribute('POSITION'); if (!pos) continue;
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos.getArray()), 3));
    const idx = prim.getIndices(); if (idx) g.setIndex(new THREE.BufferAttribute(new Uint32Array(idx.getArray()), 1));
    g.applyMatrix4(mw); g.computeBoundsTree();
    const me = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })); me.userData.name = node.getName(); meshes.push(me);
  }
}
const Y = { terreo: 1.48, pav2: 5.16 };
const A = JSON.parse(readFileSync('dados/paredes.json'));
const ray = new THREE.Raycaster(); ray.near = 0; ray.far = 0.08;
const fl = [];
if (process.argv[2]) { const [x, y, z] = JSON.parse(process.argv[2]); for (const d of [[0,1,0],[0,-1,0]]) { ray.far = 10; ray.set(new THREE.Vector3(x, y, z), new THREE.Vector3(...d)); console.log('probe', d, ray.intersectObjects(meshes, false).slice(0, 3).map(h => h.object.userData.name + '@' + h.point.y.toFixed(2)).join(' ')); } }
A.walls.forEach((p, i) => {
  if (!Y[p.floor]) return;
  const thinX = p.sx < p.sz; const L = thinX ? p.sz : p.sx;
  let enc = 0, tot = 0;
  for (let t = -0.47; t <= 0.471; t += 0.0627) for (const h of [0.1, 0.35, 0.6, 0.85]) {
    const cx = p.x + (thinX ? 0 : t * L), cz = p.z + (thinX ? t * L : 0), cy = Y[p.floor] + p.y0 + p.sy * h;
    const o = new THREE.Vector3(cx, cy, -cz); let hit = false;
    for (const s of [1, -1]) { ray.set(o, thinX ? new THREE.Vector3(s, 0, 0) : new THREE.Vector3(0, 0, s)); if (ray.intersectObjects(meshes, false).length) hit = true; }
    tot++; if (hit) enc++;
  }
  if (enc < tot) fl.push({ i, room: p.room, floor: p.floor, side: p.side, enc: enc + '/' + tot, x: p.x, z: p.z });
});
const ocultar = fl.filter(f => +f.enc.split('/')[0] <= 16).map(f => f.i);
console.log('painéis', A.walls.length, 'com falha', fl.length, 'ocultar (<=25% encostado)', ocultar.length);
if (process.env.OUT) writeFileSync(process.env.OUT, JSON.stringify({ origem: 'a4-flutuantes.mjs: painéis da a4 que não encostam em parede real do GLB (<=25% dos pontos a 8 cm)', indices: ocultar }));
