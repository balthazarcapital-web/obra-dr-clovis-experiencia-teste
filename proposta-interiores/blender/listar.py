import bpy, mathutils, json
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath='/workspace/prototipo-obra-clovis/passeio-interno/modelo/obra-dr-clovis.glb')
out=[]
for o in bpy.data.objects:
    if o.type!='MESH': continue
    bb=[o.matrix_world@mathutils.Vector(c) for c in o.bound_box]
    xs=[v.x for v in bb]; ys=[v.y for v in bb]; zs=[v.z for v in bb]
    out.append(dict(n=o.name, mats=[m.name for m in o.data.materials if m], x=[round(min(xs),2),round(max(xs),2)], z=[round(min(ys),2),round(max(ys),2)], y=[round(min(zs),2),round(max(zs),2)], nv=len(o.data.vertices)))
json.dump(out, open('/workspace/experiencia-clovis/proposta-interiores/qa/objetos.json','w'), ensure_ascii=False, indent=0)
