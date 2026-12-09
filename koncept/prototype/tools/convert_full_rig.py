# Turns a rigged FBX from the model service (full skeleton, one baked take per motion) into a plain GLB
# the game can load: no mesh compression, textures capped at 1024 px as WebP, one named animation per motion.
#   Blender --factory-startup -b -P tools/convert_full_rig.py -- in.fbx out.glb name1,name2,... [sheet-dir]
# The names rename the takes in the order they were baked. With a sheet directory, a few frames of every
# motion are rendered so the result can be judged without opening the game.
import bpy, sys, os, math
from mathutils import Vector

src, dst, names, *rest = sys.argv[sys.argv.index('--') + 1:]
names = names.split(',')
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.fbx(filepath=src, automatic_bone_orientation=False)
arm = next(o for o in bpy.data.objects if o.type == 'ARMATURE')
meshes = [o for o in bpy.data.objects if o.type == 'MESH']
for image in bpy.data.images:
    if image.size[0] > 1024:
        image.scale(1024, 1024)

actions = sorted(bpy.data.actions, key=lambda a: a.name)
print('TAKES', [(a.name, tuple(int(v) for v in a.frame_range)) for a in actions], flush=True)
# Takes are named after the motion; match by the motion name when it is there, else by order.
def take_for(name, index):
    for action in actions:
        if name in action.name.lower():
            return action
    return actions[index] if index < len(actions) else None

fps = bpy.context.scene.render.fps
arm.animation_data_create()
arm.animation_data.action = None
hands = [b for b in arm.pose.bones if 'hand' in b.name.lower() and not any(k in b.name.lower() for k in ('thumb', 'index', 'middle', 'ring', 'pinky', 'finger'))]
report = {}
used = []
for index, name in enumerate(names):
    key, _, wanted = name.partition('=')
    action = take_for(wanted or key, index)
    if not action or action in used:
        print('MISSING', name, flush=True); continue
    used.append(action)
    action.name = key
    track = arm.animation_data.nla_tracks.new(); track.name = key
    track.strips.new(key, int(action.frame_range[0]), action)
    track.mute = True
    report[key] = action

# The frame where a hand reaches furthest from the body: the game lines its hit up with it.
scene = bpy.context.scene
def reach(action):
    arm.animation_data.action = action
    best, at = -1, 0
    a, b = (int(v) for v in action.frame_range)
    scene.frame_set(a); bpy.context.view_layer.update()
    hips = arm.pose.bones[0]
    for frame in range(a, b + 1):
        scene.frame_set(frame); bpy.context.view_layer.update()
        root = (arm.matrix_world @ hips.head)
        far = max(((arm.matrix_world @ h.tail) - root).length for h in hands) if hands else 0
        if far > best: best, at = far, frame
    arm.animation_data.action = None
    return (at - a) / fps, (b - a) / fps
for key, action in report.items():
    contact, length = reach(action)
    print('CLIP', key, 'length', round(length, 3), 'reach_at', round(contact, 3), flush=True)

if rest:
    out = rest[0]; os.makedirs(out, exist_ok=True)
    pts = [m.matrix_world @ Vector(c) for m in meshes for c in m.bound_box]
    lo = Vector((min(p.x for p in pts), min(p.y for p in pts), min(p.z for p in pts))); hi = Vector((max(p.x for p in pts), max(p.y for p in pts), max(p.z for p in pts)))
    mid, size = (lo + hi) / 2, max(hi - lo)
    print('BOUNDS', tuple(round(v, 3) for v in lo), tuple(round(v, 3) for v in hi), flush=True)
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); scene.collection.objects.link(cam)
    cam.location = mid + Vector((size * 1.6, -size * 2.4, size * .5))
    cam.rotation_euler = (mid - cam.location).to_track_quat('-Z', 'Y').to_euler(); scene.camera = cam
    for i, (loc, e) in enumerate([((size * 2, -size * 2, size * 3), 3.2), ((-size * 2, -size, size), 1.4)]):
        light = bpy.data.objects.new(f'l{i}', bpy.data.lights.new(f'l{i}', 'SUN')); light.data.energy = e
        light.rotation_euler = (mid - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); scene.collection.objects.link(light)
    world = bpy.data.worlds.new('w'); world.use_nodes = True; world.node_tree.nodes['Background'].inputs[0].default_value = (.12, .12, .14, 1); scene.world = world
    engines = [e.identifier for e in bpy.types.RenderSettings.bl_rna.properties['engine'].enum_items]
    scene.render.engine = 'BLENDER_EEVEE_NEXT' if 'BLENDER_EEVEE_NEXT' in engines else 'BLENDER_EEVEE'
    scene.render.resolution_x = scene.render.resolution_y = 300
    for key, action in report.items():
        arm.animation_data.action = action
        a, b = action.frame_range
        for i, f in enumerate([0, .2, .4, .6, .8, 1]):
            scene.frame_set(int(a + (b - a) * f))
            scene.render.filepath = os.path.join(out, f'{key}-{i}.png'); bpy.ops.render.render(write_still=True)
    arm.animation_data.action = None
    scene.objects.unlink(cam) if hasattr(scene.objects, 'unlink') else None

for track in arm.animation_data.nla_tracks:
    track.mute = False
scene.frame_set(0)
bpy.ops.object.select_all(action='DESELECT')
arm.select_set(True)
for m in meshes: m.select_set(True)
bpy.ops.export_scene.gltf(filepath=dst, export_format='GLB', use_selection=True, export_animations=True,
                          export_animation_mode='NLA_TRACKS', export_image_format='WEBP', export_image_quality=90,
                          export_force_sampling=True, export_optimize_animation_size=True, export_skins=True)
print('EXPORTED', os.path.getsize(dst), flush=True)
