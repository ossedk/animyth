# Re-exports a Tripo landmark as a plain GLB (no meshopt), textures capped at 1024 px.
# Blender --factory-startup -b -P tools/convert_landmark.py -- in.glb out.glb [check.png]
import bpy, sys
src, dst, *rest = sys.argv[sys.argv.index('--') + 1:]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src)
for image in bpy.data.images:
    if image.size[0] > 1024:
        image.scale(1024, 1024)
if rest:
    import mathutils
    scene = bpy.context.scene
    objs = [o for o in scene.objects if o.type == 'MESH']
    lo = mathutils.Vector((1e9,)*3); hi = mathutils.Vector((-1e9,)*3)
    for o in objs:
        for c in o.bound_box:
            w = o.matrix_world @ mathutils.Vector(c)
            lo = mathutils.Vector(map(min, lo, w)); hi = mathutils.Vector(map(max, hi, w))
    mid = (lo + hi) / 2; span = max(hi - lo)
    print('BOUNDS', [round(v, 3) for v in lo], [round(v, 3) for v in hi])
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); scene.collection.objects.link(cam); scene.camera = cam
    cam.location = mid + mathutils.Vector((span * 1.3, -span * 1.5, span * .9))
    cam.rotation_euler = (mid - cam.location).to_track_quat('-Z', 'Y').to_euler()
    sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN')); sun.data.energy = 4; scene.collection.objects.link(sun)
    sun.rotation_euler = (0.8, 0.2, 0.6)
    scene.world = bpy.data.worlds.new('w'); scene.world.use_nodes = True
    scene.world.node_tree.nodes['Background'].inputs[0].default_value = (.25, .28, .34, 1)
    scene.render.resolution_x = scene.render.resolution_y = 420
    scene.render.filepath = rest[0]
    try: scene.render.engine = 'BLENDER_EEVEE_NEXT'
    except Exception: scene.render.engine = 'BLENDER_EEVEE'
    bpy.ops.render.render(write_still=True)
    for o in (cam, sun): bpy.data.objects.remove(o)
bpy.ops.export_scene.gltf(filepath=dst, export_format='GLB', export_image_format='WEBP', export_image_quality=82, export_apply=True)
