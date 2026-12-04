// Sonda alturas de piso (raios para baixo) para saber se escada/rampa/elevador são percorríveis
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import * as THREE from 'three';
import { computeBoundsTree, acceleratedRaycast } from 'three-mesh-bvh';
THREE.BufferGeometry.prototype.computeBoundsTree = computeBoundsTree;
THREE.Mesh.prototype.raycast = acceleratedRaycast;
const doc = await new NodeIO().registerExtensions(ALL_EXTENSIONS).read('docs/modelo/obra-dr-clovis-sem-draco.glb');
const meshes = [];
for (const node of doc.getRoot().listNodes()) {
  const m = node.getMesh(); if (!m) continue; const ex = node.getExtras() || {};
  if (ex.until || ex.kind === 'label' || (ex.only && !ex.only.split(',').includes('obra'))) continue;
  if (['site', 'entorno', 'fundacao'].includes(ex.layer)) continue;
  const mw = new THREE.Matrix4().fromArray(node.getWorldMatrix());
  for (const prim of m.listPrimitives()) {
    const pos = prim.getAttribute('POSITION'); if (!pos) continue;
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos.getArray()), 3));
    const idx = prim.getIndices(); if (idx) g.setIndex(new THREE.BufferAttribute(new Uint32Array(idx.getArray()), 1));
    g.applyMatrix4(mw); g.computeBoundsTree();
    const me = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })); me.userData.name = node.getName() + '/' + (prim.getMaterial()?.getName() || ''); meshes.push(me);
  }
}
const ray = new THREE.Raycaster(); const args = JSON.parse(process.argv[2]);
for (const [x, z] of args.pts) {
  ray.set(new THREE.Vector3(x, 14, z), new THREE.Vector3(0, -1, 0)); ray.far = 25;
  const hs = ray.intersectObjects(meshes, false).filter(h => h.face && Math.abs(h.face.normal.y) > 0.5);
  console.log(x, z, hs.map(h => (14 - h.distance).toFixed(2) + ':' + h.object.userData.name.split('__').slice(1).join('_').slice(0, 30)).join(' | '));
}
