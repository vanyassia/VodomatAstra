import bpy as b
print([(x.name,bool(x.packed_file)) for x in b.data.images if x.type=='IMAGE'])
print(len(b.data.objects))
for area in b.context.screen.areas:
 if area.type=='VIEW_3D':
  space=area.spaces.active
  space.region_3d.view_perspective='CAMERA'
  space.overlay.show_overlays=False
  space.shading.color_type='TEXTURE'
b.ops.object.select_all(action='DESELECT')
b.data.objects['Студия'].hide_select=True
b.context.view_layer.objects.active=b.data.objects.get("Живая вода")
b.context.preferences.filepaths.save_version=0
b.ops.wm.save_as_mainfile(filepath=str(base / 'Voda.blend'),compress=True)
