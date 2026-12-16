from pathlib import Path
base = Path(__file__).resolve().parents[1]
import bpy as b,mathutils as m,os
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
b.ops.import_scene.gltf(filepath=str(base / 'Voda.glb'))
s.world=b.data.worlds.new('Studio');s.world.use_nodes=True
n=s.world.node_tree
env=n.nodes.new('ShaderNodeTexEnvironment');env.image=b.data.images.load('/usr/share/blender/datafiles/studiolights/world/studio.exr');n.links.new(env.outputs[0],n.nodes['Background'].inputs[0]);n.nodes['Background'].inputs[1].default_value=.48
def aim(o,t):o.rotation_euler=(m.Vector(t)-o.location).to_track_quat('-Z','Y').to_euler()
def light(loc,p,size,color=(1,1,1),point=False):
 b.ops.object.light_add(type='POINT' if point else 'AREA',location=loc);o=b.context.object;o.data.energy=p;o.data.color=color
 if point:o.data.shadow_soft_size=size
 else:o.data.shape='DISK';o.data.size=size;aim(o,(0,0,1))
light((-2,-3,3.8),200,2.4)
light((2,1,3),130,2.2,(.8,.89,1))
light((.5,-4,1),58,2)
light((.015,-.254,1.31),1.2,.062,(.008,.18,1),True)
light((.036,-.236,1.16),1.2,.045,(.002,.7,1),True)
import math
curve=[(-15,0),(2,0)]+[(2+2*math.sin(math.pi*i/64),2-2*math.cos(math.pi*i/64)) for i in range(1,33)]+[(4,15)]
mesh=b.data.meshes.new("Циклорама")
mesh.from_pydata([(x,y,z) for y,z in curve for x in (-20,20)],[],[(i,i+1,i+3,i+2) for i in range(0,len(curve)*2-2,2)])
obj=b.data.objects.new("Студия",mesh);s.collection.objects.link(obj)
b.context.view_layer.objects.active=obj
obj.rotation_euler.z=.333
for poly in mesh.polygons:poly.use_smooth=True
ground=b.context.object;ground.name='Студия'
floor=b.data.materials.new('Фон');floor.use_nodes=True;ground.data.materials.append(floor);f=floor.node_tree.nodes.get('Principled BSDF');f.inputs['Base Color'].default_value=(.77,.81,.88,1);f.inputs['Roughness'].default_value=.45;f.inputs['Emission Color'].default_value=(.77,.81,.88,1);f.inputs['Emission Strength'].default_value=.73
b.ops.object.camera_add(location=(2.25,-6.5,1.92));s.camera=b.context.object;aim(s.camera,(0,0,1));s.camera.data.lens=99
s.render.engine='CYCLES';s.cycles.samples=72;s.cycles.use_adaptive_sampling=True;s.cycles.adaptive_threshold=.055;s.cycles.adaptive_min_samples=6;s.cycles.sample_clamp_indirect=2;s.cycles.max_bounces=4;s.cycles.use_denoising=False;s.render.resolution_x=1000;s.render.resolution_y=1280;s.render.resolution_percentage=80
s.view_settings.view_transform='AgX';s.view_settings.look='AgX - Medium High Contrast'
s.render.filepath=str(base / 'Studio.png')
b.ops.file.pack_all()
exec(open(base / 'source/check.py').read())
b.ops.render.render(write_still=True)
