import bpy, bmesh, json, mathutils
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath='/workspace/prototipo-obra-clovis/passeio-interno/modelo/obra-dr-clovis.glb')
res={}
for h in [1.48+0.5, 1.48+1.2, 1.48+2.3, 1.48+2.9]:
    segs=[]
    for o in bpy.data.objects:
        if o.type!='MESH': continue
        bm=bmesh.new(); bm.from_mesh(o.data); bm.transform(o.matrix_world)
        geom=bm.verts[:]+bm.edges[:]+bm.faces[:]
        r=bmesh.ops.bisect_plane(bm, geom=geom, dist=1e-5, plane_co=(0,0,h), plane_no=(0,0,1))
        for e in r['geom_cut']:
            if isinstance(e,bmesh.types.BMEdge):
                a,b=e.verts[0].co,e.verts[1].co
                mi=e.link_faces[0].material_index if e.link_faces else 0
                mats=o.data.materials; mn=mats[mi].name if mi<len(mats) and mats[mi] else '?'
                segs.append([round(a.x,3),round(a.y,3),round(b.x,3),round(b.y,3),mn,o.name])
        bm.free()
    res[str(round(h,2))]=segs
json.dump(res,open('/workspace/experiencia-clovis/proposta-interiores/qa/fatias.json','w'))
