import bpy, sys, math
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath='/workspace/prototipo-obra-clovis/passeio-interno/modelo/obra-dr-clovis.glb')
sc=bpy.context.scene
cam=bpy.data.cameras.new('c'); cam.type='ORTHO'
x0,x1,z0,z1=13.5,33.0,-0.5,17.8
cam.ortho_scale=max(x1-x0,z1-z0); cam.clip_start=0.01; cam.clip_end=3.0
o=bpy.data.objects.new('c',cam); sc.collection.objects.link(o); sc.camera=o
H=float(sys.argv[-1])
o.location=((x0+x1)/2,(z0+z1)/2,H); o.rotation_euler=(0,0,0)
sc.render.engine='BLENDER_WORKBENCH'
sc.display.shading.light='FLAT'; sc.display.shading.color_type='MATERIAL'
sc.display.shading.show_backface_culling=False
sc.render.resolution_x=1950; sc.render.resolution_y=int(1950*(z1-z0)/(x1-x0)) if (z1-z0)<(x1-x0) else 1950
sc.render.resolution_x=int(100*(x1-x0)); sc.render.resolution_y=int(100*(z1-z0)); cam.ortho_scale=max(x1-x0,z1-z0)
sc.world=bpy.data.worlds.new('w'); sc.world.color=(1,0,1)
sc.render.filepath='/workspace/experiencia-clovis/proposta-interiores/qa/topo_%s.png'%str(H)
bpy.ops.render.render(write_still=True)
