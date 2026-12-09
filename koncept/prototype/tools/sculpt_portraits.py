"""Model closed articulated reliefs from the approved card illustrations.

Blender triangulates each artist-authored silhouette and adds a convex surface,
a back and a connecting rim. Pixel coordinates serve as fixed projection UVs
so the appearance of the card is preserved at the reference angle.
"""
import json
from math import exp
from pathlib import Path

import bpy
from mathutils import Vector
from mathutils.geometry import delaunay_2d_cdt


def points(sequence):
    return [tuple(map(int, point.split(','))) for point in sequence.split()]


# Each part lists its origin in the illustration, front projection depth in
# meters, solid thickness, contour and a series of sculpting landmarks.
OMBI = {
    "tail": ((154,465), -.25, .26,
             """153,393 167,418 156,452 143,488 120,523 95,556 77,566 54,555 34,535 19,515
             8,487 3,455 9,421 8,389 18,368 33,352 45,335 72,322 85,316 104,315 113,328
             116,344 107,362 93,377 77,388 58,408 41,424 39,451 52,468 72,476 95,453 110,431 127,408""",
             [(42,475,29,.135),(106,489,48,.09)]),
    "body": ((263,532), -.08, .55,
             """48,630 53,611 67,586 75,562 80,535 90,514 96,489 102,461 110,441 127,421
             118,417 134,403 164,382 171,370 191,357 219,346 252,343 289,363 335,392
             398,412 454,445 503,490 549,521 581,547 596,581 619,619 627,650 642,676 665,689
             677,704 682,724 666,728 634,730 610,731 592,725 567,725 549,716 535,701 517,678
             502,669 476,676 449,692 437,717 419,739 389,741 347,715 312,695 287,704 231,722
             195,727 159,712 151,727 121,730 102,734 65,731 42,730 20,729 25,697 38,674 40,649""",
             [(189,460,105,.20),(455,584,115,.19),(77,688,66,.12),(592,699,65,.14)]),
    "paw": ((280,498), .22, .31,
            """254,474 291,464 318,479 342,499 350,530 349,563 361,585 362,618 369,648
            383,671 404,687 419,704 430,726 435,747 433,779 427,789 414,797 415,814 405,827
            386,821 367,811 351,800 334,798 322,822 308,840 294,840 279,827 269,811 249,807
            242,822 230,833 219,830 210,811 206,791 197,785 196,757 205,734 214,710 207,693
            196,674 188,650 183,627 178,609 191,588 202,573 209,547 218,527 227,509 239,494""",
            [(281,546,53,.13),(284,648,62,.17),(300,769,82,.34),(384,757,36,.12)]),
    "head": ((470,455), .21, .46,
             """245,409 260,400 272,389 263,371 239,353 228,333 220,310 214,281 233,277
             259,280 252,269 247,249 238,231 234,209 234,189 240,173 252,159 262,141 273,116
             275,102 265,87 271,81 282,81 304,96 330,112 351,130 356,145 348,158 353,173
             369,188 379,206 389,191 390,180 401,165 403,149 418,130 429,114 443,94 438,72
             446,50 455,25 469,3 482,1 488,23 503,47 526,66 553,90 576,111 594,131 606,153
             616,177 625,196 624,213 628,223 640,212 653,190 654,164 647,145 650,135 659,137
             676,151 692,171 705,192 717,214 720,238 718,263 714,287 707,307 727,311
             739,319 735,339 726,361 716,382 702,397 690,413 690,427 703,442 694,454
             681,465 661,478 644,491 626,499 608,503 590,515 563,525 532,532 498,535
             465,530 435,521 411,507 390,497 366,493 343,484 319,470 299,460 274,447 256,430""",
             [(474,462,77,.26),(362,397,73,.18),(613,409,61,.19),(516,253,120,.21),(486,119,70,.10)]),
}
TUFFEL = {
    "body": ((435,700), -.09, .66,
             """16,822 27,779 45,744 79,710 109,704 132,684 148,640 172,593 207,551 256,522
             317,511 378,521 428,536 480,557 530,573 576,596 610,617 634,656 645,695 637,739 611,767
             573,799 552,832 549,857 514,873 481,879 451,874 399,887 351,892 315,889 272,893 217,887
             172,884 131,897 93,900 59,912 25,905 8,897 11,861""",
             [(429,706,105,.33),(485,718,56,.15),(106,837,76,.17)]),
    "rear_hand": ((634,665), .015, .35,
                  """599,629 636,621 653,631 673,650 689,673 706,690 722,710 725,725 719,738 734,750
                  746,760 765,782 779,801 788,822 788,844 783,869 770,879 741,882 705,883 670,887
                  634,885 602,882 577,873 569,852 568,829 575,811 588,794 579,780 566,762 552,741
                  543,715 552,689 566,660 582,643""",
                  [(644,704,67,.11),(691,824,61,.16)]),
    "paw": ((149,557), .22, .37,
            """21,572 20,554 29,529 42,502 63,488 74,480 94,489 111,503 130,522 139,531 164,519
            192,521 212,534 244,545 273,568 294,596 303,621 300,641 315,657 329,685 348,718
            362,747 375,768 382,789 404,800 428,816 447,834 454,855 455,878 464,904 469,928 474,952
            477,979 468,994 450,1001 425,1012 401,1017 375,1015 350,1022 323,1035 281,1038
            260,1036 244,1030 230,1022 207,1029 173,1031 148,1030 123,1032 101,1027 82,1019
            63,998 59,972 61,948 65,925 74,901 82,883 75,869 63,841 58,810 57,776 60,753 47,739
            37,723 30,704 23,681 26,654 39,623 43,604 39,591 31,584""",
            [(146,584,84,.16),(198,714,110,.20),(265,875,92,.41),(312,951,93,.35)]),
    "head": ((427,515), .22, .56,
             """138,411 147,382 161,360 182,347 188,318 192,296 204,277 217,257 238,240 262,230
             290,226 306,222 335,226 359,234 384,231 412,222 436,218 463,223 485,238 507,247
             533,249 568,253 593,263 626,276 646,294 655,315 661,343 660,357 679,368 693,381
             703,397 709,418 709,444 709,467 707,488 699,526 688,544 682,568 670,593 653,612
             627,624 604,635 577,645 542,649 507,648 467,642 435,636 401,625 371,615 331,601
             304,593 276,581 247,568 229,550 213,532 204,512 195,494 172,489 154,477 146,460
             142,444""",
             [(541,368,108,.29),(324,350,112,.19),(425,484,128,.16),(544,572,106,.23)]),
}


def inside(poly, point):
    x, y = point
    crossed = False
    for (a, b), (c, d) in zip(poly, poly[1:] + poly[:1]):
        if (b > y) != (d > y) and x < (c - a) * (y - b) / (d - b) + a:
            crossed = not crossed
    return crossed


def build_part(name, dimensions, datum, definition):
    pivot, depth, thickness, contour, landmarks = definition
    width, height = dimensions
    center_x, floor_y, ratio = datum
    polygon = points(contour)
    outline_count = len(polygon)
    coords = list(polygon)
    for y in range(min(y for x, y in polygon) + 10, max(y for x, y in polygon), 17):
        for x in range(min(x for x, y in polygon) + 10, max(x for x, y in polygon), 17):
            if inside(polygon, (x, y)):
                coords.append((x, y))
    front_vertices, _, front_faces, origins, _, _ = delaunay_2d_cdt(
        [Vector(co) for co in coords],
        [(i, (i + 1) % outline_count) for i in range(outline_count)],
        [list(range(outline_count))], 1, 0.01,
    )
    outline_index = {ids[0]: i for i, ids in enumerate(origins) if ids and ids[0] < outline_count}
    verts = []
    uv = []
    px = (pivot[0] - center_x) * ratio
    py = (floor_y - pivot[1]) * ratio
    for index, (x, y) in enumerate(front_vertices):
        relief = sum(amp * exp(-((x - a)**2 + (y - b)**2) / spread**2)
                     for a, b, spread, amp in landmarks)
        along_outline = any(i < outline_count for i in origins[index])
        raise_front = relief * (.37 if along_outline else 1)
        verts.append(((x - center_x) * ratio - px, (floor_y - y) * ratio - py, raise_front))
        uv.append((x / width, 1 - y / height))
    face_count = len(verts)
    # The rear rounds inward so the contour does not read as a thin cut edge.
    verts += [(x*.80, y*.91, -.32*thickness-z*.70) for x, y, z in verts[:face_count]]
    faces = [tuple(reversed(face)) for face in front_faces]
    front_count = len(faces)
    faces += [tuple(i + face_count for i in face) for face in front_faces]
    for i in range(outline_count):
        a, b = outline_index[i], outline_index[(i + 1) % outline_count]
        faces.extend([(a,b,b+face_count),(a,b+face_count,a+face_count)])
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    uv_layer = mesh.uv_layers.new(name="Card projection")
    uv += uv[:face_count]
    for poly in mesh.polygons:
        for index in poly.loop_indices:
            uv_layer.data[index].uv = uv[mesh.loops[index].vertex_index]
    obj = bpy.data.objects.new(name, mesh)
    obj.location = (px, py, depth)
    bpy.context.collection.objects.link(obj)
    return {
        "offset": [round(n,5) for n in (px, py, depth)],
        "vertices": [round(n,5) for vertex in verts for n in vertex],
        "uv": [round(n,5) for pair in uv for n in pair],
        "triangles": [index for face in faces for index in face],
        "front": front_count * 3,
    }


models = {}
for ident, dimensions, datum, parts in [
    ("ombi", (830,898), (398,839, .00216), OMBI),
    ("tuffel", (800,1200), (411,1033, .00250), TUFFEL),
]:
    models[ident] = {part:build_part(f"{ident}-{part}", dimensions, datum, setup)
                     for part, setup in parts.items()}

target = Path(__file__).resolve().parents[1] / "assets" / "portrait-meshes.json"
target.write_text(json.dumps(models, separators=(",",":")) + "\n")
print("Built", sum(len(parts) for parts in models.values()), "closed portrait parts in", target)
