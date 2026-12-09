"""Bake the battle rigs' weathered armor forms from Blender meshes.

Run with Blender in background mode. Vertices are normalized in game axes,
then exported with per-corner bevel normals for the articulated WebGL rig.
"""
import json
import math
from pathlib import Path
import random

import bmesh
import bpy
from mathutils import Vector


def rock(name, layers, bevel, seed):
    rng = random.Random(seed)
    obj_mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()
    sides = 8
    for level, width, depth, offset in layers:
        for i in range(sides):
            angle = math.tau * i / sides + math.pi / sides
            radial = rng.uniform(.86, 1.12)
            bm.verts.new((math.cos(angle) * width * radial + offset,
                          math.sin(angle) * depth * radial,
                          level + rng.uniform(-.041, .041)))
    bmesh.ops.convex_hull(bm, input=list(bm.verts))
    bm.to_mesh(obj_mesh)
    bm.free()
    obj = bpy.data.objects.new(name, obj_mesh)
    bpy.context.collection.objects.link(obj)
    for polygon in obj_mesh.polygons:
        polygon.use_smooth = True

    rounding = obj.modifiers.new("Hand-worn facets", "BEVEL")
    rounding.width = bevel
    rounding.segments = 2
    rounding.affect = "EDGES"
    rounding.limit_method = "ANGLE"
    rounding.angle_limit = math.radians(15)
    rounding.harden_normals = True
    rough = obj.modifiers.new("Tumbled planes", "WEIGHTED_NORMAL")
    rough.keep_sharp = True
    rough.weight = 42

    surface = obj.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh()
    surface.calc_loop_triangles()
    coordinates, normals = [], []
    for triangle in surface.loop_triangles:
        for loop_index in triangle.loops:
            loop = surface.loops[loop_index]
            position = surface.vertices[loop.vertex_index].co
            normal = surface.corner_normals[loop_index].vector if surface.corner_normals else triangle.normal
            for source, output in [(position, coordinates), (normal, normals)]:
                output.extend(round(value, 4) for value in (source.x, source.z, -source.y))
    return {"positions": coordinates, "normals": normals}


slate_layers = [(-.48, .34, .33, .05), (-.34, .51, .49, -.02),
                (.26, .53, .52, .015), (.47, .39, .36, -.03)]
basalt_layers = [(-.48, .29, .33, .04), (-.29, .48, .46, .06),
                 (.19, .52, .52, -.02), (.45, .35, .39, -.07)]
shield_layers = [(-.49, .24, .33, .045), (-.33, .47, .42, -.055),
                 (.17, .51, .53, -.018), (.44, .41, .39, .084)]
library = {}
for material, layers, width in [("slate", slate_layers, .098), ("basalt", basalt_layers, .065), ("shield", shield_layers, .075)]:
    for variant in range(3):
        library[f"{material}{variant}"] = rock(f"{material}{variant}", layers, width, variant*37 + len(material))
target = Path(__file__).resolve().parents[1] / "assets" / "battle-sculpts.json"
target.write_text(json.dumps(library, separators=(",", ":")) + "\n")
print(f"Baked {len(library)} armor meshes to {target}")
