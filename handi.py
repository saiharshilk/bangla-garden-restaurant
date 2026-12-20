import bpy, math, os
bpy.ops.wm.read_factory_settings(use_empty=True)
profile=[(.01,-.94),(.9,-.94),(1.12,-.91),(1.28,-.84),(1.44,-.71),(1.55,-.54),(1.61,-.34),(1.62,-.18),(1.6,-.04),(1.55,.09),(1.44,.21),(1.28,.32),(1.22,.39),(1.21,.48),(1.25,.55),(1.4,.6),(1.42,.65),(1.37,.69),(1.2,.64),(1.14,.5),(1.18,.32),(1.47,.02),(1.52,-.25),(1.39,-.58),(1,-.82),(.01,-.82)]
verts=[]
faces=[]
n=160
for j,(r,y) in enumerate(profile):
 for i in range(n):
  a=2*math.pi*i/n
  verts.append((r*math.cos(a),r*math.sin(a),y))
  if j:
   k=j*n+i;l=j*n+(i+1)%n
   faces.append((k-n,l-n,l,k))
mesh=bpy.data.meshes.new('Copper')
mesh.from_pydata(verts,[],faces)
obj=bpy.data.objects.new('Handi',mesh)
bpy.context.collection.objects.link(obj)
for p in mesh.polygons:p.use_smooth=True
obj.modifiers.new('Soft curves','SUBSURF').levels=1
bpy.ops.export_scene.gltf(filepath=os.path.abspath('public/handi.glb'),export_apply=True)
