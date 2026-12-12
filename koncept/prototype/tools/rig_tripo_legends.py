"""Fit an Animyth combat armature to an original Tripo GLB.

Run in Blender background mode with:
  blender --factory-startup -b -P koncept/prototype/tools/rig_tripo_legends.py -- ombi /path/to/ombi.glb
Decode Meshopt-compressed inputs to ordinary GLB before importing. The input
is read only. The resulting GLB uses the existing combat joint names.
"""
import math
from pathlib import Path
import sys

import bmesh
import bpy
from mathutils import Matrix, Vector

ASSETS = Path(__file__).resolve().parents[1] / "assets"
# Landmarks in normalized game space, with Y up and +Z toward the muzzle.
# Each leg has its own shoulder, paw or hind-quarter pivot.
SHAPES = {
    "ombi": {
        "height": 1.80, "yaw": -90.0, "center_z":.026,
        "head": (0,.991,.73), "shoulders": ((-.43,.72,.48),(.42,.73,.46)),
        "hands": ((-.53,.19,.99),(.50,.21,.94)), "hips": ((-.44,.60,-.41),(.42,.60,-.39)),
        "lateral": (.21,.45), "legs_y": (.53,.93), "separate": .10,
        "head_edge": (.73,1.05), "head_depth": (.51,.83),
        "tail": [(.00,.74,-.59),(.00,.56,-.82),(.02,.49,-1.05),(.06,.53,-1.23),
                 (.10,.72,-1.37),(.11,1.01,-1.39)],
    },
    "skifer": {
        "height": 1.24, "yaw": -90.0, "center_z":.017,
        "head": (0,.49,.66), "shoulders": ((-.53,.40,.56),(.52,.39,.55)),
        "hands": ((-.56,.14,.67),(.56,.14,.65)), "hips": ((-.49,.35,-.52),(.47,.35,-.52)),
        "lateral": (.21,.45), "legs_y": (.39,.73), "separate": .04,
        "head_edge": (.36,.68), "head_depth": (.39,.77), "front_head": True,
    },
    "mossum": {
        "height": 1.76, "yaw": -90.0, "center_z":-.02, "center_x":-.055,
        "cut": (.219,0), "body": (0,.56,0), "mantle": (0,1.10,-.27),
        "head": (0,1.08,.14), "shoulders": ((-.29,.85,.16),(.30,.87,.15)),
        "hands": ((-.44,.60,.39),(.43,.88,.42)), "hips": ((-.27,.43,.06),(.28,.43,.04)),
        "upright": True,
    },
    "tuffel": {
        "height": 1.78, "yaw": -90.0, "center_z":.012, "cut":(.218,.16),
        "head": (0,1.10,.25), "shoulders": ((-.47,.86,.27),(.51,.89,.13)),
        "hands": ((-.59,.20,.81),(.61,.20,.53)), "hips": ((-.37,.47,-.40),(.38,.47,-.41)),
        "lateral": (.23,.49), "legs_y": (.63,1.07), "separate": -.06,
        "head_edge": (.91,1.23), "head_depth": (-.16,.22),
    },
}

def roster_shape(height, profile, head, shoulders, hands, hips, **details):
    return {
        "height":height, "yaw":-90.0, "profile":profile,
        "head":head, "shoulders":shoulders, "hands":hands, "hips":hips,
        "geometry_budget":42000, **details,
    }


SHAPES.update({
    "askefroe": roster_shape(1.34,"walker",(0,.88,.18),
        ((-.21,.64,.19),(.23,.66,.05)),((-.32,.45,.27),(.40,.48,.20)),((-.21,.33,.13),(.23,.33,-.04))),
    "rillik": roster_shape(1.43,"walker",(0,1.00,.20),
        ((-.24,.79,.05),(.25,.79,.06)),((-.39,.58,.13),(.40,.59,.22)),((-.21,.42,.02),(.22,.42,-.01)),
        tail=[(0,.35,-.25),(-.28,.39,-.45),(-.47,.60,-.48)]),
    "brontik": roster_shape(1.49,"walker",(0,1.04,.15),
        ((-.25,.85,.05),(.25,.85,.05)),((-.35,.71,.22),(.35,.71,.22)),((-.23,.46,.02),(.23,.46,.02)),
        head_edge=(.79,1.06),head_depth=(.05,.23)),
    "glintfin": roster_shape(1.35,"walker",(0,1.02,.16),
        ((-.19,.76,.07),(.19,.76,.07)),((-.34,.67,.22),(.34,.67,.22)),((-.17,.41,0),(.17,.41,0)),
        tail=[(0,.39,-.21),(-.24,.43,-.41),(-.44,.64,-.42)]),
    "cindervale": roster_shape(1.45,"walker",(0,.96,.20),
        ((-.19,.74,.08),(.19,.74,.08)),((-.32,.58,.20),(.32,.58,.20)),((-.17,.37,.03),(.17,.37,.03)),
        mantle=(0,.63,-.17),head_edge=(.73,.95),head_depth=(.08,.24)),
    "revling": roster_shape(1.14,"runner",(0,.48,.37),
        ((-.23,.40,.25),(.23,.40,.25)),((-.29,.12,.43),(.29,.12,.43)),((-.21,.29,-.25),(.21,.29,-.25)),
        head_edge=(.24,.49),head_depth=(.18,.39),legs_y=(.21,.47),lateral=(.12,.29),separate=.05,
        tail=[(0,.41,-.25),(0,.57,-.44),(0,.81,-.57)]),
    "plumm": roster_shape(1.29,"walker",(0,.76,.14),
        ((-.22,.59,.05),(.22,.59,.05)),((-.34,.38,.14),(.34,.38,.14)),((-.16,.33,.02),(.16,.33,.02)),
        mantle=(0,.63,-.17)),
    "bulo": roster_shape(1.09,"winged",(0,.47,.23),
        ((-.32,.43,.20),(.32,.43,.20)),((-.48,.41,.13),(.48,.41,.13)),((-.20,.15,-.17),(.20,.15,-.17)),
        body=(0,.42,0),wing_start=.24,wing_end=.43,head_edge=(.24,.47),head_depth=(.18,.38),
        tail=[(0,.44,-.21),(0,.49,-.40),(0,.75,-.53)]),
    "olumo": roster_shape(1.38,"winged",(0,.53,.17),
        ((-.34,.62,.03),(.34,.62,.03)),((-.62,.71,.04),(.62,.71,.04)),((-.16,.24,.08),(.16,.24,.08)),
        body=(0,.44,0),wing_start=.24,wing_end=.56,head_edge=(.36,.63),head_depth=(.13,.37)),
    "agerly": roster_shape(1.59,"walker",(0,1.12,.13),
        ((-.22,.89,.06),(.22,.89,.06)),((-.34,.72,.19),(.34,.72,.19)),((-.17,.60,.02),(.17,.60,.01)),
        cut=(.376,.04)),
    "vexara": roster_shape(1.41,"walker",(0,1.00,.22),
        ((-.28,.75,.03),(.28,.75,.03)),((-.44,.60,.14),(.43,.58,.20)),((-.15,.42,0),(.15,.42,0)),
        mantle=(0,.65,-.13)),
    "kazrith": roster_shape(1.59,"winged",(0,1.07,.33),
        ((-.32,.93,-.04),(.32,.93,-.04)),((-.54,1.09,-.15),(.54,1.09,-.15)),((-.24,.42,-.19),(.24,.42,-.19)),
        body=(0,.52,0),head_edge=(.68,1.16),head_depth=(.18,.45),wing_start=.28,wing_end=.56,
        tail=[(.12,.45,-.35),(.55,.53,-.57),(.95,.60,-.65)],
        cut=(.335,.15)),
})


# Wave-1 additions: landmarks are measured from the mesh itself instead of placed by hand.
# kind, height, options. "neck" is the height fraction where the head starts.
AUTO = {
    "cindrel": ("quad",1.15,{"tail":True,"head":(.45,.85)}),
    "brazik": ("biped",1.30,{"neck":.66,"tail":True}),
    "pipple": ("biped",1.36,{"neck":.72,"tail":True}),
    "nubbin": ("biped",1.12,{"neck":.50}),
    "verdantler": ("quad",1.75,{"head":(.75,1.0),"head_back":-.10}),
    "murkit": ("quad",1.15,{"tail":True,"head":(.45,.85)}),
    "nyxie": ("winged",1.22,{"neck":.52}),
    "lunessa": ("biped",1.62,{"neck":.70,"mantle":True}),
    "pebblo": ("biped",1.10,{"neck":.50}),
    "ironhide": ("quad",1.30,{"head":(-.2,.25),"head_back":.12}),
    "aegisaur": ("quad",1.40,{"tail":True,"head":(.1,.5),"head_back":.02}),
    "glimmo": ("winged",1.15,{"neck":.64}),
    "halowl": ("biped",1.35,{"neck":.62}),
    "prismane": ("quad",1.70,{"tail":True,"head":(.75,1.0),"head_back":.02}),
    # The first eight, rebuilt from clean neutral-pose pictures of their card art (tools/model-source.mjs).
    "ombi": ("quad",1.22,{"tail":True,"head":(.45,.85)}),
    "askefroe": ("biped",1.34,{}),
    "revling": ("quad",1.14,{"tail":True,"head":(.45,.85)}),
    "mossum": ("biped",1.38,{}),
    "plumm": ("biped",1.30,{}),
    "skifer": ("quad",1.15,{"head":(.45,.85)}),
    "bulo": ("winged",1.20,{}),
    "tuffel": ("biped",1.52,{}),
    "kazrith": ("quad",1.59,{"tail":True,"head":(.6,.95)}),
    "olumo": ("winged",1.38,{}),
    # Repainted with the house model in December 2026 (new card art and new neutral-pose pictures).
    "rillik": ("biped",1.43,{"tail":True}),
    "brontik": ("quad",1.30,{"head":(.45,.85)}),
    "agerly": ("biped",1.59,{}),
    "cindervale": ("winged",1.45,{}),
    "glintfin": ("biped",1.35,{"tail":True}),
}
# Wave 2: one line per legend in tools/wave2-rig.json (written by tools/wave2-setup.mjs from the card list).
import json
_wave2 = Path(__file__).with_name("wave2-rig.json")
if _wave2.exists():
    for _id,(_kind,_height,_options) in json.loads(_wave2.read_text()).items():
        AUTO.setdefault(_id,(_kind,_height,_options))


def auto_shape(kind, height, options, meshes):
    import numpy as np
    def cloud():
        points = np.array([game(vert.co) for obj in meshes for vert in obj.data.vertices])
        return points[:,0], points[:,1], points[:,2]
    def recenter(dx, dz):
        shift = Matrix.Translation(-blender((dx,0,dz)))
        for obj in meshes:
            obj.data.transform(shift)
    def tail_points(X, Y, Z, rear, root_y):
        if rear.sum() < 60:
            return None
        order = np.argsort(-Z[rear])
        thirds = np.array_split(order,3)
        points = [(float(np.median(X[rear][part])),float(np.median(Y[rear][part])),float(np.median(Z[rear][part]))) for part in thirds]
        points[0] = (0.0,root_y if root_y else points[0][1],points[0][2])
        return points

    H = height
    X,Y,Z = cloud()
    shape = {"height":H,"yaw":-90.0}
    def find_neck(low=.40, high=.76):
        # The neck is where the silhouette is slimmest between the belly and the crown.
        best, at = None, .6
        for step in range(int(low*40),int(high*40)+1):
            y = step/40*H
            band = (Y > y-.02*H) & (Y < y+.02*H)
            if band.sum() < 12:
                continue
            area = (np.percentile(X[band],96)-np.percentile(X[band],4))*(np.percentile(Z[band],96)-np.percentile(Z[band],4))
            if best is None or area < best:
                best, at = area, step/40
        return at
    if kind != "quad" and "neck" not in options:
        options = dict(options, neck=find_neck())
    if kind == "quad":
        low = (Y < .12*H) & (np.abs(X) > .05)
        middle = (np.percentile(Z[low],5)+np.percentile(Z[low],95))*.5
        front, back = np.median(Z[low & (Z>middle)]), np.median(Z[low & (Z<middle)])
        left, right = np.median(X[low & (X<0)]), np.median(X[low & (X>0)])
        recenter((left+right)*.5,(front+back)*.5)
        X,Y,Z = cloud()
        zf, zh = (front-back)*.5, -(front-back)*.5
        lx = float(np.median(np.abs(X[(Y < .12*H) & (np.abs(X) > .05)])))
        trunk = (np.abs(Z) < .25*(zf-zh)) & (np.abs(X) < lx*1.3)
        # The underside is read on the centre line, between the legs.
        belly = float(np.percentile(Y[trunk & (np.abs(X) < lx*.35)],3))
        spine = float(np.percentile(Y[trunk],98))
        lo, hi = options.get("head",(.55,.95))
        shift = options.get("head_back",0)
        shape.update(
            profile="runner", front_head=True,
            head=(0,belly+(spine-belly)*max(lo,.35),zf+shift),
            shoulders=((-lx,belly+.08,zf),(lx,belly+.08,zf)),
            hands=((-lx,belly*.28,zf),(lx,belly*.28,zf)),
            hips=((-lx,belly+.08,zh),(lx,belly+.08,zh)),
            head_edge=(belly+(spine-belly)*lo,belly+(spine-belly)*hi),
            head_depth=(zf-.10+shift,zf+.15+shift),
            legs_y=(belly*.78,belly*1.22), lateral=(lx*.30,lx*.75), separate=0.0,
            crown=spine+.06,
            geometry_budget=42000,
        )
        if options.get("tail"):
            rear = (Z < zh-.16) & (Y > .05*H)
            tail = tail_points(X,Y,Z,rear,None)
            if tail:
                shape["tail"] = tail
    elif kind == "biped":
        feet = Y < .07*H
        recenter(float((np.percentile(X[feet],5)+np.percentile(X[feet],95))*.5),float(np.median(Z[feet])))
        X,Y,Z = cloud()
        neck = options["neck"]*H
        hip = options.get("hip",.30)*H
        torso = (Y > hip) & (Y < neck) & (np.abs(Z) < .3)
        sx = float(np.percentile(np.abs(X[torso]),70))
        shape.update(
            profile="walker",
            head=(0,neck/.85,.04), shoulders=((-sx,neck*.86,.02),(sx,neck*.86,.02)),
            hands=((-sx*1.45,neck*.62,.12),(sx*1.45,neck*.62,.12)),
            hips=((-sx*.55,hip,0),(sx*.55,hip,0)), geometry_budget=42000,
        )
        if options.get("mantle"):
            shape["mantle"] = (0,H*.42,-.17)
        if options.get("tail"):
            tail = tail_points(X,Y,Z,(Z < -.30) & (Y < neck),hip)
            if tail:
                shape["tail"] = tail
    elif kind == "blob":
        # Serpents, swimmers and rooted bodies: the whole body moves as one, only the head turns on its own.
        recenter(float((np.percentile(X,2)+np.percentile(X,98))*.5),float((np.percentile(Z,2)+np.percentile(Z,98))*.5))
        neck = options["neck"]*H
        shape.update(
            profile="blob", body=(0,.30*H,0), head=(0,neck,.04),
            shoulders=((-.22*H,.50*H,.02),(.22*H,.50*H,.02)), hands=((-.30*H,.36*H,.10),(.30*H,.36*H,.10)),
            hips=((-.12*H,.16*H,0),(.12*H,.16*H,0)), geometry_budget=42000,
        )
    else:
        recenter(float((np.percentile(X,2)+np.percentile(X,98))*.5),float(np.median(Z)))
        neck = options["neck"]*H
        shape.update(
            profile="winged", body=(0,.38*H,0), head=(0,neck,.06),
            shoulders=((-.27*H,.55*H,0),(.27*H,.55*H,0)), hands=((-.45*H,.60*H,0),(.45*H,.60*H,0)),
            hips=((-.13*H,.18*H,0),(.13*H,.18*H,0)),
            head_edge=(neck*.92,neck*1.14), head_depth=(-2.0,-1.5),
            wing_start=.21*H, wing_end=.36*H, geometry_budget=42000,
        )
    print("Auto landmarks:",{key:value for key,value in shape.items()},flush=True)
    return shape


def check_render(rig, path):
    """Rest and exaggerated pose side by side, to catch bad skin weights."""
    scene = bpy.context.scene
    scene.render.engine = "BLENDER_WORKBENCH"
    scene.display.shading.light = "STUDIO"
    scene.display.shading.color_type = "TEXTURE"
    scene.render.resolution_x = scene.render.resolution_y = 480
    camera = bpy.data.objects.new("check",bpy.data.cameras.new("check"))
    scene.collection.objects.link(camera)
    scene.camera = camera
    camera.data.type = "ORTHO"
    camera.data.ortho_scale = 2.5
    camera.location = Vector((2.4,3.2,1.5))
    camera.rotation_euler = (Vector((0,0,.75))-camera.location).to_track_quat("-Z","Y").to_euler()
    scene.render.filepath = str(path)+"-rest.png"
    bpy.ops.render.render(write_still=True)
    turns = {"head":(.35,0,.45),"fore_L":(.7,0,0),"fore_R":(-.5,0,0),"hind_L":(-.5,0,0),"hind_R":(.4,0,0),
             "tail_0":(0,0,.3),"tail_1":(0,0,.4),"tail_2":(0,0,.5),"mantle":(.3,0,0)}
    for name,turn in turns.items():
        bone = rig.pose.bones.get(name)
        if bone:
            bone.rotation_mode = "XYZ"
            bone.rotation_euler = turn
    scene.render.filepath = str(path)+"-posed.png"
    bpy.ops.render.render(write_still=True)
    for bone in rig.pose.bones:
        bone.rotation_euler = (0,0,0)



def game(point):
    return Vector((point.x,point.z,-point.y))


def blender(point):
    x,y,z = point
    return Vector((x,-z,y))


def smooth(start, stop, value):
    fraction = min(1.0, max(0.0, (value-start)/(stop-start)))
    return fraction*fraction*(3-2*fraction)


def remove_card_plinth(mesh, height, slope):
    edit=bmesh.new()
    edit.from_mesh(mesh)
    cut=bmesh.ops.bisect_plane(
        edit,geom=list(edit.verts)+list(edit.edges)+list(edit.faces),
        dist=.00025,plane_co=(0,0,-height),plane_no=(0,-slope,1),
        clear_inner=True,
    )
    rim=[edge for edge in cut["geom_cut"] if isinstance(edge,bmesh.types.BMEdge) and edge.is_boundary]
    if rim:
        bmesh.ops.holes_fill(edit,edges=rim)
    for vert in edit.verts:
        vert.co.z -= slope*vert.co.y
    edit.to_mesh(mesh)
    edit.free()
    mesh.update()


def cut_low(mesh, fraction):
    """Slice off a plinth that is fused to the creature: everything below a level, with the cut closed."""
    edit=bmesh.new()
    edit.from_mesh(mesh)
    low=min(v.co.z for v in edit.verts); high=max(v.co.z for v in edit.verts)
    cut=bmesh.ops.bisect_plane(
        edit,geom=list(edit.verts)+list(edit.edges)+list(edit.faces),
        dist=.00025,plane_co=(0,0,low+(high-low)*fraction),plane_no=(0,0,1),clear_inner=True,
    )
    rim=[edge for edge in cut["geom_cut"] if isinstance(edge,bmesh.types.BMEdge) and edge.is_boundary]
    if rim:
        bmesh.ops.holes_fill(edit,edges=rim)
    edit.to_mesh(mesh)
    edit.free()
    mesh.update()


def drop_low_pieces(mesh, fraction):
    """Remove loose pieces that sit wholly in the lowest part of the model: plinths, rocks and stray shards."""
    edit=bmesh.new()
    edit.from_mesh(mesh)
    edit.verts.ensure_lookup_table()
    low=min(v.co.z for v in edit.verts); high=max(v.co.z for v in edit.verts)
    limit=low+(high-low)*fraction
    # Vertices are split along texture seams, so pieces are found by position, not by shared vertices.
    parent=list(range(len(edit.verts)))
    def find(i):
        while parent[i]!=i:
            parent[i]=parent[parent[i]]; i=parent[i]
        return i
    place={}
    for vert in edit.verts:
        key=(round(vert.co.x,4),round(vert.co.y,4),round(vert.co.z,4))
        if key in place:
            parent[find(vert.index)]=find(place[key])
        else:
            place[key]=vert.index
    for edge in edit.edges:
        a,b=find(edge.verts[0].index),find(edge.verts[1].index)
        if a!=b:
            parent[a]=b
    groups={}
    for vert in edit.verts:
        groups.setdefault(find(vert.index),[]).append(vert)
    islands=list(groups.values())
    biggest=max(islands,key=len)
    # Crumbs of the ground the picture stood on go in every case: tiny, loose, and down by the feet.
    crumb=low+(high-low)*.14
    def unwanted(island):
        top=max(v.co.z for v in island)
        return top < limit or (top < crumb and len(island) < len(edit.verts)*.03)
    gone=[v for island in islands if island is not biggest and unwanted(island) for v in island]
    # A plinth can also be the biggest piece: then the creature is what stands above it.
    if max(v.co.z for v in biggest) < limit and len(islands) > 1:
        gone+=biggest
    print("Dropped low pieces:",len(gone),"of",len(edit.verts),"vertices in",len(islands),"pieces",flush=True)
    if gone and len(gone) < len(edit.verts)*.8:
        bmesh.ops.delete(edit,geom=gone,context="VERTS")
    edit.to_mesh(mesh)
    edit.free()
    mesh.update()


def normalized_meshes(source, shape):
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    bpy.ops.import_scene.gltf(filepath=str(source), import_pack_images=True)
    source_meshes = [obj for obj in bpy.context.scene.objects if obj.type=="MESH" and len(obj.data.polygons)]
    if not source_meshes:
        raise ValueError(f"No mesh in {source}")
    bpy.context.view_layer.update()
    yaw = Matrix.Rotation(math.radians(shape["yaw"]),4,"Z")
    for obj in source_meshes:
        obj.data = obj.data.copy()
        obj.data.transform(yaw @ obj.matrix_world)
        obj.parent = None
        obj.matrix_world = Matrix.Identity(4)
        if "cut" in shape:
            remove_card_plinth(obj.data,*shape["cut"])
        if "drop_low" in shape:
            drop_low_pieces(obj.data,shape["drop_low"] or 0)
        if shape.get("cut_low"):
            cut_low(obj.data,shape["cut_low"])
        if "geometry_budget" in shape and len(obj.data.polygons) > shape["geometry_budget"]:
            bpy.context.view_layer.objects.active = obj
            reduction = obj.modifiers.new("Web geometry budget","DECIMATE")
            reduction.ratio = shape["geometry_budget"]/len(obj.data.polygons)
            bpy.ops.object.modifier_apply(modifier=reduction.name)
    vertices = [game(vert.co) for obj in source_meshes for vert in obj.data.vertices]
    low = Vector([min(p[axis] for p in vertices) for axis in range(3)])
    high = Vector([max(p[axis] for p in vertices) for axis in range(3)])
    # Keep the center of the creature's stance instead of the center of its tail.
    center_x = (low.x+high.x)*.5 + shape.get("center_x",0)
    center_z = (low.z+high.z)*.5 + shape.get("center_z",0)
    shift = Matrix.Translation(-blender((center_x,low.y,center_z)))
    scale = Matrix.Scale(shape["height"]/(high.y-low.y),4)
    for obj in source_meshes:
        obj.data.transform(scale @ shift)
    print("Source bounds (Y-up):",tuple(round(n,4) for n in low),tuple(round(n,4) for n in high),flush=True)
    return source_meshes


def armature_for(ident, shape):
    skeleton = bpy.data.armatures.new(ident.title()+" arena armature")
    rig = bpy.data.objects.new(ident.title(),skeleton)
    bpy.context.collection.objects.link(rig)
    bpy.context.view_layer.objects.active = rig
    bpy.ops.object.select_all(action="DESELECT")
    rig.select_set(True)
    bpy.ops.object.mode_set(mode="EDIT")
    positions = {}
    def add(name, position, parent=None, extent=.20):
        bone = skeleton.edit_bones.new(name)
        bone.head = blender(position)
        bone.tail = bone.head + Vector((0,0,extent))
        if parent:
            bone.parent = skeleton.edit_bones[parent]
        positions[name] = Vector(position)
    add("body",shape.get("body",(0,.05,0)),extent=.73)
    add("head",shape["head"],"body",.38)
    if "mantle" in shape:
        add("mantle",shape["mantle"],"body",.31)
    for index,letter in enumerate("LR"):
        add("fore_"+letter,shape["shoulders"][index],"body",.28)
        add("paw_"+letter,shape["hands"][index],"fore_"+letter,.15)
        add("hind_"+letter,shape["hips"][index],"body",.24)
    for index,position in enumerate(shape.get("tail",[])):
        add("tail_"+str(index),position,"body" if index==0 else "tail_"+str(index-1),.115)
    bpy.ops.object.mode_set(mode="OBJECT")
    return rig, positions


def upright_weights(point):
    x,y,z = point
    head = smooth(.92,1.20,y)
    mantle = (1-smooth(-.52,-.22,z))*smooth(.32,.68,y)*(1-head)*.72
    # The two hands and branch stay in the same bone space. Isolate the boots
    # horizontally so the tip of the branch follows the grip when he steps.
    left = 1-smooth(-.125,.125,x)
    feet = (1-smooth(.20,.57,y)) * (1-smooth(.51,.68,abs(x))) * (1-head-mantle)
    return {
        "head": head, "mantle": mantle, "hind_L": feet*left,
        "hind_R": feet*(1-left), "body": 1-head-mantle-feet,
    }


def quadruped_weights(point, shape, pivots):
    x,y,z = point
    head_y = smooth(*shape["head_edge"],y)
    head_z = smooth(*shape["head_depth"],z)
    head = head_y*(.23+.77*head_z)
    if shape.get("front_head"):
        head = head_y*head_z*.76
        if "crown" in shape:
            # Ears, antlers and frills above the back follow the head, not the spine.
            head = max(head,smooth(shape["crown"],shape["crown"]+.12,y)*smooth(-.05,.08,z)*.97)
    else:
        head = max(head,smooth(shape["head_edge"][1],shape["head_edge"][1]+.30,y)*.99)
    lateral = smooth(*shape["lateral"],abs(x))
    low = 1-smooth(*shape["legs_y"],y)
    forward = smooth(shape["separate"]-.30,shape["separate"]+.31,z)
    legs = low*lateral*(1-head)
    left = 1-smooth(-.11,.11,x)
    result = {"head":head}
    fore, hind = legs*forward, legs*(1-forward)
    for i,letter in enumerate("LR"):
        side = left if i==0 else 1-left
        paw = 1-smooth(shape["hands"][i][1]+.012,shape["hands"][i][1]+.275,y)
        result["fore_"+letter] = fore*side*(1-paw)
        result["paw_"+letter] = fore*side*paw
        result["hind_"+letter] = hind*side
    spine = 1-head-legs
    tail = shape.get("tail")
    if tail:
        distances = []
        anchor = [pivots["tail_"+str(i)] for i in range(len(tail))]
        for i,start in enumerate(anchor):
            end = anchor[min(i+1,len(anchor)-1)]
            axis=end-start
            t = max(0,min(1,(point-start).dot(axis)/axis.length_squared)) if axis.length_squared else 0
            d=(point-start-axis*t).length
            distances.append(d)
        nearest = min(distances)
        if nearest<.39:
            root_gate = 1-smooth(tail[0][2]-.10,tail[0][2]+.16,z)
            dominance = root_gate * (1-smooth(.16,.33,nearest))
            if dominance>0:
                spread = [math.exp(-((n-nearest)/.115)**2) for n in distances]
                for name in result:
                    result[name] *= 1-dominance
                spine *= 1-dominance
                for index,value in enumerate(spread):
                    result["tail_"+str(index)] = dominance*value/sum(spread)
    result["body"] = spine
    return result


def vertex_weights(point, shape, pivots):
    if shape.get("profile") == "blob":
        head = smooth(shape["head"][1]*.82,shape["head"][1]*1.12,point[1])*.9
        result = {"head":head,"body":1-head}
    elif shape.get("profile") in ("walker","winged"):
        result = roster_weights(point,shape)
    elif shape.get("upright"):
        result = upright_weights(point)
    else:
        result = quadruped_weights(point,shape,pivots)
    weights = sorted(((value,name) for name,value in result.items() if value>.006),reverse=True)[:4]
    total = sum(value for value,_ in weights)
    return [(name,value/total) for value,name in weights]

def roster_weights(point, shape):
    x,y,z = point
    head_y = shape["head"][1]
    head = smooth(head_y*.76,head_y*1.10,y)
    left = 1-smooth(-.065,.065,x)
    if shape["profile"] == "winged":
        head = smooth(*shape["head_edge"],y)*smooth(*shape["head_depth"],z)
        limb = smooth(shape["wing_start"],shape["wing_end"],abs(x)) * smooth(.35,.63,y) * (1-head)
        foot = (1-smooth(.10,.29,y))*(1-head-limb)*.54
    else:
        hip = shape["hips"][0][1]
        foot = (1-smooth(hip*.44,hip*1.15,y))*(1-head)*.95
        limb = smooth(.13,.31,abs(x))*smooth(hip*.7,hip*1.14,y)*(1-head-foot)*.80
    mantle = 0
    if "mantle" in shape:
        mantle = (1-smooth(-.32,-.06,z)) * (1-head-limb-foot)*.74
    tail = 0
    if "tail" in shape:
        tail = (1-smooth(-.56,-.27,z)) * (1-head-limb-foot-mantle)*.9
    result = {
        "body":1-head-limb-foot-mantle-tail, "head":head,
        "fore_L":limb*left, "fore_R":limb*(1-left),
        "hind_L":foot*left, "hind_R":foot*(1-left),
        "mantle":mantle,
    }
    if tail:
        tip = smooth(.41,.70,y)
        result.update(tail_0=tail*(1-tip)*.65,tail_1=tail*(.35+.20*tip),tail_2=tail*.45*tip)
    return result


def bind(meshes, rig, shape, pivots):
    for obj in meshes:
        for old in list(obj.vertex_groups):
            obj.vertex_groups.remove(old)
        groups={name:obj.vertex_groups.new(name=name) for name in pivots}
        for vert in obj.data.vertices:
            for name,value in vertex_weights(game(vert.co),shape,pivots):
                groups[name].add([vert.index],value,"REPLACE")
        obj.parent=rig
        modifier=obj.modifiers.new("Animyth combat skin", "ARMATURE")
        modifier.object=rig
        modifier.use_deform_preserve_volume=True


def main():
    ident, path, *options = sys.argv[sys.argv.index("--")+1:]
    output = Path(options[0]) if options else ASSETS/(ident+"-tripo.glb")
    if ident in AUTO:
        kind, height, settings = AUTO[ident]
        meshes=normalized_meshes(Path(path),{"height":height,"yaw":settings.get("yaw",-90.0),"geometry_budget":42000,"drop_low":settings.get("drop_low"),"cut_low":settings.get("cut_low")})
        shape=auto_shape(kind,height,settings,meshes)
    else:
        shape=dict(SHAPES[ident])
        if options[1:] == ["isolated"]:
            shape.pop("cut",None)
        meshes=normalized_meshes(Path(path),shape)
    rig,pivots=armature_for(ident,shape)
    bind(meshes,rig,shape,pivots)
    bpy.ops.object.select_all(action="DESELECT")
    rig.select_set(True)
    for obj in meshes:
        obj.select_set(True)
    bpy.ops.export_scene.gltf(filepath=str(output), export_format="GLB",
        export_image_format="WEBP",export_image_quality=83 if "profile" in shape else 93, export_animations=False, use_selection=True,
        export_yup=True, export_skins=True)
    if options[1:2] == ["check"]:
        check_render(rig,options[2])

if __name__=="__main__":
    main()
