# Converts a Tripo landmark like convert_landmark.py, but first removes the flat backdrop sheet
# Tripo sometimes builds behind the subject (a leftover of the reference image's background).
# Blender --factory-startup -b -P tools/strip_backdrop.py -- in.glb out.glb check-prefix
import bpy, sys, bmesh, mathutils, numpy as np
src, dst, check = sys.argv[sys.argv.index('--') + 1:]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src)
for image in bpy.data.images:
    if image.size[0] > 1024: image.scale(1024, 1024)
o = [o for o in bpy.context.scene.objects if o.type == 'MESH'][0]
bm = bmesh.new(); bm.from_mesh(o.data)
faces = list(bm.faces)
normals = np.array([f.normal[:] for f in faces]); centres = np.array([f.calc_center_median()[:] for f in faces]); areas = np.array([f.calc_area() for f in faces])
# The sheet stands upright across the X axis, wider and taller than the subject, and may be bowed:
# fit a curved surface x = f(y, z) to the faces out at its rim, then take everything lying on it.
def basis(p): y, z = p[:, 1], p[:, 2]; return np.stack([np.ones(len(p)), y, z, y * y, y * z, z * z], 1)
upright = np.abs(normals[:, 0]) > .7
rim = upright & ((np.abs(centres[:, 1]) > .8 * np.abs(centres[:, 1]).max()) | (centres[:, 2] > centres[:, 2].min() + .82 * np.ptp(centres[:, 2])))
keep = rim & (np.abs(centres[:, 0] - np.median(centres[rim, 0])) < .08)
for tol in (.05, .03, .02, .02):
    coef = np.linalg.lstsq(basis(centres[keep]) * areas[keep, None], centres[keep, 0] * areas[keep], rcond=None)[0]
    dist = np.abs(centres[:, 0] - basis(centres) @ coef)
    keep = upright & (dist < tol)
cand = (dist < .028) & (np.abs(normals[:, 0]) > .4)
# Only what is joined to the rim counts, so surfaces of the subject that happen to cross the sheet stay whole.
spot = {}
for i, f in enumerate(faces):
    if cand[i]:
        for v in f.verts: spot.setdefault(tuple(round(x, 4) for x in v.co), []).append(i)
sheet = np.zeros(len(faces), bool); stack = [i for i in np.flatnonzero(cand & rim)]; sheet[stack] = True
while stack:
    i = stack.pop()
    for v in faces[i].verts:
        for j in spot[tuple(round(x, 4) for x in v.co)]:
            if not sheet[j]: sheet[j] = True; stack.append(j)
print('SHEET faces', int(sheet.sum()), 'of', len(faces), 'area share', round(float(areas[sheet].sum() / areas.sum()), 3))
bmesh.ops.delete(bm, geom=[f for f, s in zip(faces, sheet) if s], context='FACES')
off = lambda pts: np.abs(pts[:, 0] - basis(pts) @ coef)
# Drop crumbs left hanging in the sheet's plane.
bm.verts.ensure_lookup_table(); seen = set(); crumbs = []
weld = {}
for v in bm.verts: weld.setdefault(tuple(round(x, 4) for x in v.co), []).append(v)
for v in bm.verts:
    if v.index in seen: continue
    stack = [v]; seen.add(v.index); part = []
    while stack:
        x = stack.pop(); part.append(x)
        around = [e.other_vert(x) for e in x.link_edges] + weld[tuple(round(a, 4) for a in x.co)]
        for y in around:
            if y.index not in seen: seen.add(y.index); stack.append(y)
    pts = np.array([p.co[:] for p in part])
    if len(part) < 4000 and off(pts).max() < .05: crumbs += part
print('CRUMBS', len(crumbs))
bmesh.ops.delete(bm, geom=crumbs, context='VERTS')
bm.to_mesh(o.data); o.data.update()
scene = bpy.context.scene
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); scene.collection.objects.link(cam); scene.camera = cam
sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN')); sun.data.energy = 4; scene.collection.objects.link(sun); sun.rotation_euler = (.8, .2, .6)
scene.world = bpy.data.worlds.new('w'); scene.world.use_nodes = True
scene.world.node_tree.nodes['Background'].inputs[0].default_value = (.6, .2, .6, 1)
scene.render.resolution_x = scene.render.resolution_y = 520
try: scene.render.engine = 'BLENDER_EEVEE_NEXT'
except Exception: scene.render.engine = 'BLENDER_EEVEE'
for i, pos in enumerate([(1.5, -1.3, .9), (-1.5, 1.3, .8), (1.5, 1.3, .8), (-1.5, -1.3, .9)]):
    cam.location = pos; cam.rotation_euler = (-cam.location).to_track_quat('-Z', 'Y').to_euler()
    scene.render.filepath = f'{check}-{i}.png'; bpy.ops.render.render(write_still=True)
for x in (cam, sun): bpy.data.objects.remove(x)
bpy.ops.export_scene.gltf(filepath=dst, export_format='GLB', export_image_format='WEBP', export_image_quality=82, export_apply=True)
