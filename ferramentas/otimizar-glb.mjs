// Otimiza uma CÓPIA de GLB para a web: dedup + prune + weld + quantização (KHR_mesh_quantization, lida nativamente pelo GLTFLoader; sem wasm, sem Draco/meshopt).
// Uso: node ferramentas/otimizar-glb.mjs entrada.glb saida.glb
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, weld, quantize } from '@gltf-transform/functions';
const [inp, out] = process.argv.slice(2);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read(inp);
await doc.transform(dedup(), weld(), prune({ keepExtras: true, keepLeaves: true }), quantize({ quantizePosition: 16, quantizeNormal: 10, quantizeTexcoord: 14, quantizeColor: 8 }));
await io.write(out, doc);
console.log('ok', out);
