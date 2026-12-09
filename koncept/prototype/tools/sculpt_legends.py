"""Build the articulated, closed 3D meshes used by the 12-card arena.

Run with Blender 5 in background mode. The authored coordinates below are in
game space (Y up, +Z forward). The exported GLBs use the same axes and contain
part pivots, UV coordinates, eye textures and physically based materials.
"""
import math
from pathlib import Path
import random

import bmesh
import bpy
from mathutils import Euler, Vector
from mathutils.geometry import delaunay_2d_cdt


ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"
TAU = math.tau


def xyz(point):
    x, y, z = point
    return (x, -z, y)


def linear(value):
    scaled = value / 255
    return scaled / 12.92 if scaled <= .04045 else ((scaled + .055) / 1.055) ** 2.4


def color(code):
    return tuple(linear(int(code[pos:pos+2],16)) for pos in (0,2,4)) + (1.0,)


def material(name, base, rough=.78, metal=.05, image=None, emit=None, strength=0):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = color(base)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    surface = nodes.get("Principled BSDF")
    surface.inputs["Base Color"].default_value = mat.diffuse_color
    surface.inputs["Roughness"].default_value = rough
    surface.inputs["Metallic"].default_value = metal
    if image:
        bitmap = bpy.data.images.load(str(ASSETS / image), check_existing=True)
        tex = nodes.new("ShaderNodeTexImage")
        tex.image = bitmap
        mat.node_tree.links.new(tex.outputs["Color"], surface.inputs["Base Color"])
    if emit:
        surface.inputs["Emission Color"].default_value = color(emit)
        surface.inputs["Emission Strength"].default_value = strength
    return mat


def joint(name, parent=None, position=(0,0,0)):
    obj = bpy.data.objects.new(name, None)
    bpy.context.collection.objects.link(obj)
    obj.parent = parent
    obj.location = xyz(position)
    return obj


def sculpt(name, parent, verts, faces, mat, position=(0,0,0), smooth=True, uv=None, scale=1):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata([xyz(v) for v in verts], [], faces)
    mesh.update()
    bm = bmesh.new()
    bm.from_mesh(mesh)
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    bm.to_mesh(mesh)
    bm.free()
    mesh.materials.append(mat)
    layer = mesh.uv_layers.new(name="Stone UV")
    for p in mesh.polygons:
        p.use_smooth = smooth
        axis = max(range(3), key=lambda a: abs(p.normal[a]))
        for li in p.loop_indices:
            i = mesh.loops[li].vertex_index
            if uv is not None:
                layer.data[li].uv = uv[i]
            else:
                x, y, z = verts[i]
                a, b = [(z,y),(x,y),(x,z)][axis]
                layer.data[li].uv = (.29+a*scale,.41+b*scale)
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.parent = parent
    obj.location = xyz(position)
    return obj


def ring_faces(rings, count):
    faces = []
    for row in range(rings-1):
        for i in range(count):
            a = row*count+i
            b = row*count+(i+1)%count
            faces.append((a,b,b+count,a+count))
    faces.append(tuple(reversed(range(count))))
    faces.append(tuple(range((rings-1)*count,rings*count)))
    return faces


def ellipsoid(parent, name, mat, position, radii, rotate=(0,0,0), seed=1, grain=.03, uv=None, density=22):
    rx, ry, rz = radii
    verts, coordinates = [], []
    turns = 13
    rotation = Euler(rotate, "XYZ").to_matrix()
    for row in range(turns+1):
        lat = math.pi*row/turns
        for i in range(density):
            longitude = TAU*i/density
            factor = 1+grain*math.sin(5.2*longitude+seed+8*lat)*math.cos(3.2*longitude+seed*.5-7*lat)
            ring = max(.001, math.sin(lat))
            dx, dy, dz = ring*math.cos(longitude), math.cos(lat), ring*math.sin(longitude)
            verts.append(rotation @ Vector((dx*rx*factor,dy*ry*factor,dz*rz*factor)))
            if uv:
                cx,cy,sx,sy,width,height = uv
                coordinates.append(((cx+dx*sx)/width,1-(cy-dy*sy)/height))
    return sculpt(name,parent,verts,ring_faces(turns+1,density),mat,position,uv=coordinates or None,scale=.51/max(radii))


def plate(parent, name, mat, position, size, rotate=(0,0,0), seed=1, bevel=.036, levels=None):
    rng = random.Random(seed)
    rx,ry,rz = size
    rotation = Euler(rotate,"XYZ").to_matrix()
    profile = levels or [(-1,.68,.65),(-.70,.96,.96),(.66,1,1),(1,.68,.70)]
    verts = []
    for layer, wx, wz in profile:
        for i in range(7):
            a = TAU*i/7 + .28
            bend = rng.uniform(.86,1.10)
            v = Vector((rx*math.cos(a)*wx*bend, ry*(layer+rng.uniform(-.11,.11)), rz*math.sin(a)*wz*bend))
            verts.append(rotation @ v)
    bm = bmesh.new()
    for v in verts:
        bm.verts.new(v)
    bmesh.ops.convex_hull(bm, input=list(bm.verts))
    bm.verts.index_update()
    points = [v.co.copy() for v in bm.verts]
    faces = [tuple(v.index for v in f.verts) for f in bm.faces]
    bm.free()
    object = sculpt(name,parent,points,faces,mat,position,smooth=True,scale=.61/max(size))
    edge = object.modifiers.new("Hand-tumbled edges","BEVEL")
    edge.width = bevel
    edge.segments = 2
    edge.limit_method = "ANGLE"
    edge.angle_limit = .36
    edge.harden_normals = True
    normals = object.modifiers.new("Stone face normals","WEIGHTED_NORMAL")
    normals.keep_sharp = True
    normals.weight = 38
    return object


def sweep(parent, name, mat, samples, position=(0,0,0), count=9, smooth=True):
    centers = [Vector(s[:3]) for s in samples]
    verts = []
    uv = []
    for index,(point, sample) in enumerate(zip(centers,samples)):
        tangent = (centers[min(index+1,len(samples)-1)]-centers[max(index-1,0)]).normalized()
        across = tangent.cross(Vector((0,0,1)))
        if across.length < .12:
            across = tangent.cross(Vector((0,1,0)))
        across.normalize()
        cross = across.cross(tangent).normalized()
        rx = sample[3]
        ry = sample[4] if len(sample)>4 else rx
        for i in range(count):
            angle = TAU*i/count
            verts.append(point+across*(rx*math.cos(angle))+cross*(ry*math.sin(angle)))
            uv.append((i/count, index/max(1,len(samples)-1)))
    return sculpt(name,parent,verts,ring_faces(len(samples),count),mat,position,smooth=smooth,uv=uv)


def claw(parent,name,base,position,length,angle=0):
    return sweep(parent,name,base,[
        (0,.025,0,.063,.071),(.006+angle*.015,.016,length*.32,.055,.064),
        (angle*.037,-length*.11,length*.66,.042,.044),(angle*.070,-length*.34,length*.97,.005,.008),
    ],position,count=13)


def brow(parent, name, mat, outline, depth=.16, bevel=.024, paint=None, projection=None):
    face = [Vector(v) for v in outline]
    count = len(face)
    perimeter = [(i,(i+1)%count) for i in range(count)]
    _, _, front, index_map, _, _ = delaunay_2d_cdt(
        [v.xy for v in face],perimeter,[list(range(count))],1,.00001,
    )
    front = [tuple(index_map[i][0] for i in triangle) for triangle in front]
    middle = sum(face,Vector())/count
    back = [middle.lerp(v,.95)-Vector((0,0,depth)) for v in face]
    faces = front + [tuple(i+count for i in triangle) for triangle in front]
    faces += [(i,j,j+count,i+count) for i,j in perimeter]
    if paint:
        cx,cy,sx,sy,width,height=projection
        uv=[((cx+x*sx)/width,1-(cy-y*sy)/height) for x,y,z in face+back]
        obj=sculpt(name,parent,face+back,faces,paint,uv=uv)
        obj.data.materials.append(mat)
        layer = obj.data.uv_layers.active
        for polygon in obj.data.polygons:
            if polygon.index<len(front):
                continue
            polygon.material_index=1
            index = max(range(3),key=lambda j:abs(polygon.normal[j]))
            for loop_index in polygon.loop_indices:
                px,py,pz = (face+back)[obj.data.loops[loop_index].vertex_index]
                u,v = [(pz,py),(px,py),(px,pz)][index]
                layer.data[loop_index].uv=(.34+u*.88,.44+v*.88)
    else:
        obj=sculpt(name,parent,face+back,faces,mat,scale=.89)
    mod = obj.modifiers.new("Weathered brow edge","BEVEL")
    mod.width = bevel
    mod.segments = 3
    if paint:
        mod.material = 1
    return obj


def stone_muzzle(parent, painted, stone):
    # The lower jaw is a single volumetric mesh. The card supplies its color
    # only along the visible front, continuing into sandstone around the rim.
    rows = [
        (-.033,.145,.558,.403),(-.084,.302,.598,.338),
        (-.134,.436,.637,.301),(-.191,.446,.613,.253),
        (-.238,.389,.576,.248),(-.289,.282,.490,.281),
        (-.328,.120,.388,.312),
    ]
    n = 19
    verts, coordinates = [],[]
    for y,width,boss,corner in rows:
        for i in range(n):
            angle = math.pi*i/(n-1)
            x = -width*math.cos(angle)
            swell = math.sin(angle)**.66
            z = corner+(boss-corner)*swell
            h = y + .048*(1-swell)
            verts.append((x,h,z))
            coordinates.append(((485+x*439)/830,1-(413-h*368)/898))
    count=len(verts)
    front = [(row*n+i,row*n+i+1,(row+1)*n+i+1,(row+1)*n+i)
             for row in range(len(rows)-1) for i in range(n-1)]
    verts += [(x*.91,y+.009, .18+(z-.30)*.22) for x,y,z in verts]
    coordinates += coordinates[:]
    back = [tuple(i+count for i in face) for face in front]
    edges = list(range(n)) + [j*n-1 for j in range(2,len(rows)+1)]
    edges += list(reversed(range(count-n,count-1))) + [j*n for j in range(len(rows)-2,0,-1)]
    rim = [(i,j,j+count,i+count) for i,j in zip(edges,edges[1:]+edges[:1])]
    obj = sculpt("Sculpted jaw with card sandstone",parent,verts,front+back+rim,painted,uv=coordinates)
    obj.data.materials.append(stone)
    for polygon in obj.data.polygons:
        if polygon.index>=len(front):
            polygon.material_index=1


def crown(parent, name, material, rock, position, height, width, lean, seed):
    # The crown is solid rock below the translucent-looking hot tip.
    rows = [(0,.75,.66,0),(.20,1,1,-.027),(.41,.90,.93,-.016),
            (.61,.71,.62,-.018),(.76,.48,.46,-.064),(.93,.20,.27,-.093),(1,.015,.04,-.076)]
    verts, uv = [], []
    n = 15
    rng = random.Random(seed)
    for elevation,rx,rz,front in rows:
        center = lean*elevation**1.8
        for i in range(n):
            angle = TAU*i/n
            noise = rng.uniform(.88,1.11)
            verts.append((center+math.cos(angle)*rx*width*noise,
                          elevation*height,
                          front+math.sin(angle)*rz*width*.73*noise))
            uv.append((i/n,elevation))
    body = sculpt(name,parent,verts,ring_faces(len(rows),n),material,position,uv=uv)
    for i,angle in enumerate([.2,2.1,4.2]):
        px = math.cos(angle)*width*.61
        pz = math.sin(angle)*width*.55
        plate(parent,name+" root",rock,(position[0]+px,position[1]+.09,position[2]+pz),
              (width*.59,height*.29,width*.55),(.19*math.sin(angle),angle,.14*math.cos(angle)),seed+i, .022)
    return body


def ombi():
    root = joint("Ombi")
    body = joint("body",root)
    at = "ombi-stone.webp"
    rock = material("OMBI Basalt","3b2a25",image=at)
    dark = material("OMBI Dark Basalt","2d221f",.88,.035,image=at)
    belt = material("OMBI Sandstone","8a6652",.89)
    face_plate = material("OMBI Portrait Stone on Brow","654134",.79,image="duel-ombi-art.webp")
    face_uv = (490,413,379,365,830,898)
    muzzle = material("OMBI Muzzle","8e6752",.84,image="duel-ombi-art.webp")
    socket = material("OMBI Eye Socket","211916",.44)
    eye = material("OMBI Amber Iris","b87139",.24,.08,image="duel-ombi-art.webp")
    seam = material("OMBI Warm Fissures","7c2d15",.70,emit="f25317",strength=.96)
    hot = material("OMBI Molten Crown","693b24",.54,image=at,emit="fc560a",strength=1.30)
    claw_mat = material("OMBI Obsidian Claw","56463e",.60,.07)
    ellipsoid(body,"Long rib cage",dark,(.0,.625,-.28),(.535,.430,.80),grain=.08)
    ellipsoid(body,"Hip mass",rock,(.0,.58,-.78),(.435,.365,.54),grain=.09)
    ellipsoid(body,"Neck",dark,(.0,.894,.283),(.425,.37,.45),grain=.08)
    ellipsoid(body,"Sandstone breast",belt,(.0,.537,.263),(.364,.31,.361),(.16,0,0),grain=.065)
    for i,(y,z) in enumerate([(.387,.48),(.47,.52),(.559,.549),(.641,.558)]):
        plate(body,"Overlapping breast keel",belt,(0,y,z),(.221+i*.026,.096,.082),(.41,-.03,.026*(i%2)),19+i,.023)
    for row,(y,z,size) in enumerate([(1.008,.124,.30),(1.044,-.177,.30),(1.03,-.466,.28),(.97,-.721,.257),(.86,-.952,.217)]):
        plate(body,"Crown of the spine",rock,(.031*math.sin(row*2),y,z),(size,.139,size*.94),(.18,.21,(-1)**row*.13),203+row,.041)
        for side in (-1,1):
            plate(body,"Basalt flank scale",rock,(side*(size+.033),y-.112,z+.044),(size*.71,.166,size*.89),
                  (.19,-side*.45,side*.54),286+row+side,.027)
            plate(body,"Lower flank shingle",dark,(side*(size+.142),y-.232,z+.006),(size*.56,.175,size*.78),
                  (.33,-side*.38,side*.63),303+row+side,.031)
            if row<4:
                sweep(body,"Heat between scales",seam,[(side*.11,y-.032,z+.18,.003),(side*.23,y-.072,z+.174,.007),
                      (side*.33,y-.154,z+.184,.006),(side*.391,y-.225,z+.14,.002)],count=6)

    head = joint("head",body,(.018,1.042,.545))
    ellipsoid(head,"Broad skull",dark,(0,.054,.010),(.562,.425,.447),grain=.054)
    stone_muzzle(head,muzzle,belt)
    for side in (-1,1):
        ellipsoid(head,"Dark recessed orbital bed",socket,(side*.310,.021,.366),(.252,.222,.103),(.08,side*.39,side*.26),grain=.02)
        crop=(374,398,50,45,830,898) if side<0 else (611,412,45,39,830,898)
        ellipsoid(head,"Phototextured curved amber eye",eye,(side*.324,.020,.479),(.198,.179,.077),
                  (.00,side*.38,side*.25),grain=.007,uv=crop,density=28)
        brow(head,"Layered basalt brow",rock,[
            (side*.117,-.048,.541),(side*.092,.183,.480),(side*.269,.307,.480),
            (side*.504,.264,.410),(side*.561,.179,.392),(side*.499,.156,.504),
            (side*.372,.143,.566),(side*.276,.099,.585),(side*.198,.052,.586)],.142,.022,face_plate,face_uv)
        brow(head,"Lower lid and cheek",rock,[(side*.124,-.091,.521),(side*.219,-.140,.551),(side*.349,-.132,.548),
            (side*.468,-.052,.496),(side*.527,-.082,.434),(side*.457,-.171,.486),
            (side*.332,-.201,.490),(side*.208,-.174,.496)],.13,.021,face_plate,face_uv)
        plate(head,"Earlike temple shard",rock,(side*.492,.052,.109),(.163,.237,.235),(.25,-side*.24,-side*.32),94+side,.027)
        plate(head,"Rear cheek plate",rock,(side*.415,.042,-.238),(.176,.212,.211),(-.02,side*.34,side*.34),112+side,.028)
        plate(head,"Occipital stone",dark,(side*.249,.256,-.275),(.246,.161,.219),(.29,-side*.18,.12*side),99+side,.028)
    brow(head,"Arrowhead between eyes",rock,[(-.217,.219,.458),(-.103,.356,.475),(.099,.374,.486),
        (.202,.236,.469),(.107,.047,.551),(.031,-.100,.568),(-.057,-.080,.551)],.16,.031,face_plate,face_uv)
    plate(head,"Rear skull plate",rock,(.04,.200,-.345),(.290,.215,.173),(.22,.03,.13),62,.032)
    crown(head,"Left crown",hot,rock,(-.326,.297,.020),.455,.168,-.116,11)
    crown(head,"Right crown",hot,rock,(.345,.293,-.013),.393,.156,.096,14)
    crown(head,"Middle crown",hot,rock,(.012,.358,.049),.624,.235,.026,10)

    for side,letter in [(-1,"L"),(1,"R")]:
        z = .338 if side<0 else .282
        front = joint("fore_"+letter,body,(side*.406,.685,z))
        ellipsoid(front,"Forearm mass",dark,(side*.08,-.222,.095),(.217,.374,.233),(.22,0,-side*.13),grain=.08)
        for i,(y,pz) in enumerate([(-.064,.070),(-.206,.130),(-.350,.185)]):
            plate(front,"Forward arm shoulder and scales",rock,(side*(.053+i*.011),y,pz),
                  (.219-i*.018,.137,.226-i*.012),(.38,-side*.18,side*.26),46+i*3+side,.026)
        paw = joint("paw_"+letter,front,(side*.083,-.488,.275 if side<0 else .222))
        for band in range(2):
            fy = -.125-band*.148
            pz = .262+band*.041
            sweep(front,"Magma in the shoulder plates",seam,[(side*.167,fy+.01,pz-.062,.003),
                (side*.091,fy-.022,pz+.019,.006),(.008,fy-.015,pz+.048,.005),
                (-side*.068,fy-.049,pz+.034,.002)],count=6)
        span = 1.1 if side<0 else .94
        ellipsoid(paw,"Forepaw",dark,(0,-.043,.089),(.216*span,.133,.253),(.01,0,0),grain=.073)
        for i in (-1,0,1):
            x = i*.117*span
            pz = .226-abs(i)*.026
            plate(paw,"Three knuckle scales",rock,(x,-.058,pz),(.082,.074,.130),(.23,0,i*.16),47+i,.019)
            claw(paw,"Three heavy claws",claw_mat,(x,-.086,pz+.066),.166 if i==0 else .145,i)
        rear = joint("hind_"+letter,body,(side*.376,.552,-.769))
        ellipsoid(rear,"Rear thigh",dark,(side*.037,-.084,-.056),(.229,.281,.247),(.47,0,side*.14),grain=.08)
        plate(rear,"Rear hip shell",rock,(side*.055,-.011,-.119),(.241,.208,.214),(.60,-side*.31,.22*side),268+side,.031)
        plate(rear,"Rear heel scale",rock,(side*.053,-.314,-.032),(.192,.193,.196),(-.28,side*.22,side*.24),253+side,.029)
        ellipsoid(rear,"Rear padded foot",dark,(side*.045,-.435,.101),(.175,.116,.225),grain=.058)
        for i in (-1,0,1):
            claw(rear,"Rear claws",claw_mat,(side*.046+i*.095,-.459,.254-abs(i)*.025),.113,i)
    tail = [
        ((-.025,.65,-1.02),(.004,-.025,-.27),.184),
        ((.004,-.025,-.27),(-.055,.047,-.23),.154),
        ((-.055,.047,-.23),(-.139,.120,-.211),.129),
        ((-.139,.120,-.211),(-.169,.186,-.094),.101),
        ((-.169,.186,-.094),(-.127,.211,.039),.071),
        ((-.127,.211,.039),(-.076,.221,.067),.047),
    ]
    parent = body
    for i,(position,delta,radius) in enumerate(tail):
        parent = joint(f"tail_{i}",parent,position)
        a,b,c = delta
        sweep(parent,"Tapered round tail armor",rock,[(0,0,0,radius*.98),(a*.45,b*.45,c*.45,radius*1.04),
              (a,b,c,radius*.74)],count=10)
        if i<4:
            plate(parent,"Tail scales",dark,(a*.38,b*.38+radius*.80,c*.38),(radius*.78,radius*.55,radius),(.32,.08,.23),303+i,.014)
            sweep(parent,"Hot tail seam",seam,[(-radius*.47,radius*.81,c*.22,.004),(0,radius*.90,c*.35,.006),
                  (radius*.5,radius*.68,c*.52,.003)],count=6)
    crown(parent,"Ember on tail tip",hot,rock,(-.054,.151,.040),.261,.086,-.060,18)
    return root


def garnets(parent, patch, seed, herb, olive, leaf):
    rng = random.Random(seed)
    cx,cy,cz,rx,rz = patch
    verts, faces = [],[]
    for i in range(134):
        angle = rng.random()*TAU
        ratio = math.sqrt(rng.random())
        x = cx+math.cos(angle)*rx*ratio
        z = cz+math.sin(angle)*rz*ratio
        y = cy - ((x-cx)/rx)**2*.069 - ((z-cz)/rz)**2*.058 + rng.uniform(-.024,.016)
        width = rng.uniform(.012,.036)
        height = rng.uniform(.015,.055)
        n = len(verts)
        verts.extend([(x-width,y,z),(x+width,y,z),(x+.013,y,z+width),(x-.013,y,z-width),
                      (x+rng.uniform(-.025,.025),y+height,z+rng.uniform(-.025,.025))])
        faces.extend([(n,n+1,n+4),(n+1,n+2,n+4),(n+2,n+3,n+4),(n+3,n,n+4),(n,n+3,n+2,n+1)])
    object = sculpt("Velvety moss colonies",parent,verts,faces,herb,smooth=False)
    for material in [olive,leaf]:
        object.data.materials.append(material)
    for polygon in object.data.polygons:
        polygon.material_index = rng.choices([0,1,2],weights=[5,4,1])[0]
    for i in range(11):
        x=cx+rng.uniform(-rx*.72,rx*.74)
        z=cz+rng.uniform(-rz*.74,rz*.72)
        y=cy+rng.uniform(-.043,-.014)
        bend=rng.uniform(-.037,.044)
        height=rng.uniform(.041,.091)
        sweep(parent,"Moss sporophyte",leaf,[(x,y,z,.003),(x+bend*.59,y+height*.69,z,.0035),(x+bend,y+height,z+.012,.0012)],count=5)


def keyhole(parent, shell, gold, cavity):
    # Triangulate an outer slab around an actual opening, then close its rim.
    x, y = .033,.720
    outer = [(-.245,.976),(.265,.974),(.330,.822),(.217,.526),(-.176,.532),(-.282,.742)]
    inner = [(x-.026,y+.006),(x-.051,y-.098),(x+.043,y-.098),(x+.022,y+.006)]
    inner += [(x+math.cos(a)*.050,y+.037+math.sin(a)*.049)
              for a in [-.79+i*4.74/18 for i in range(19)]]
    contour = outer+inner
    edges = [(i,(i+1)%len(outer)) for i in range(len(outer))]
    start = len(outer)
    edges += [(start+i,start+(i+1)%len(inner)) for i in range(len(inner))]
    vertices, _, triangles, origins, _, _ = delaunay_2d_cdt(
        [Vector(v) for v in contour],edges,[list(range(len(outer)))],1,.00001,
    )
    def within(point):
        a,b = point
        parity = False
        for (u,v),(x2,y2) in zip(inner,inner[1:]+inner[:1]):
            if (v>b)!=(y2>b) and a < (x2-u)*(b-v)/(y2-v)+u:
                parity = not parity
        return parity
    front = [tuple(face) for face in triangles if not within(sum((vertices[i] for i in face),Vector((0,0)))/len(face))]
    count = len(vertices)
    def surface(a,b):
        return .578 - .38*a*a - .07*(b-.737)**2
    coords = [(a,b,surface(a,b)) for a,b in vertices]
    coords += [(a,b,surface(a,b)-.144) for a,b in vertices]
    faces = front + [tuple(count+i for i in triangle) for triangle in front]
    by_edge = {ids[0]:i for i,ids in enumerate(origins) if ids}
    for a,b in edges:
        i,j = by_edge[a],by_edge[b]
        faces.append((i,j,j+count,i+count))
    sculpt("Single quarried breastplate with cut keyhole",parent,coords,faces,shell,smooth=False)
    ellipsoid(parent,"Keyhole inner dark channel",cavity,(x,y+.036,.533),(.053,.054,.013),grain=0,density=16)
    sweep(parent,"Keyhole interior amber edge",gold,[(x-.027,y-.010,.552,.005),
          (x-.043,y-.088,.556,.009),(x+.035,y-.088,.556,.009),(x+.019,y-.014,.552,.004)],count=6)


def tuffel():
    root = joint("Tuffel")
    body = joint("body",root)
    slate = material("TUFFEL Blue Slate","38434d",.89,.04,image="tuffel-stone.webp")
    grey = material("TUFFEL Warm Weathered Granite","625b4f",.91,.035,image="tuffel-stone.webp")
    face_plate = material("TUFFEL Portrait Stone on Brow","536278",.83,image="tuffel.webp")
    face_uv = (424,439,396,432,800,1200)
    ash = material("TUFFEL Underside","3c3a37",.91,.02,image="tuffel-stone.webp")
    cavity = material("TUFFEL Recesses","141416",.54,.02)
    eye = material("TUFFEL Amber Iris","ae6a34",.25,.04,image="tuffel.webp")
    gold = material("TUFFEL Amber Seal","6b3f1b",.73,.19,emit="ed9226",strength=1.4)
    herb = material("TUFFEL Velvet Moss","53613a",.97,0)
    olive = material("TUFFEL Moss Lichen","788451",.95,0)
    leaf = material("TUFFEL Young Moss","9c9b57",.88,0)
    ellipsoid(body,"Deep graphite torso",ash,(.0,.718,-.121),(.579,.517,.467),(.19,0,0),grain=.072)
    plate(body,"Central chest core",slate,(.01,.694,.204),(.495,.415,.314),(.14,-.095,-.026),12,.048)
    keyhole(body,grey,gold,cavity)
    for i,(y,z) in enumerate([(1.081,-.301),(.883,-.447),(.680,-.474),(.492,-.463)]):
        plate(body,"Back spine boulder",slate,(.033*math.sin(i*2),y,z),(.344-i*.021,.194,.247),(.37,.25,.10*(i-1)),73+i,.054)
        for side in (-1,1):
            plate(body,"Flank strata",grey,(side*(.369-i*.015),y-.070,z+.103),(.227,.192,.224),(.36,side*.31,-side*.25),141+i+side,.044)
    for side in (-1,1):
        plate(body,"Deep side panels",slate,(side*.448,.634,.008),(.185,.222,.315),
              (.34,side*.26,-side*.22),151+side,.043)
        plate(body,"Lower side protection",grey,(side*.343,.495,.102),(.172,.14,.204),
              (.29,-side*.28,side*.37),153+side,.033)
    garnets(body,(-.216,1.268,-.359,.17,.158),29,herb,olive,leaf)

    head = joint("head",body,(.01,1.272,.310))
    ellipsoid(head,"Solid basalt hood core",ash,(0,.031,-.018),(.629,.389,.395),(.14,-.08,-.045),grain=.081)
    ellipsoid(head,"Recessed horizontal visor",cavity,(-.006,-.046,.294),(.566,.147,.162),(.024,-.020,-.082),grain=.045)
    for side in (-1,1):
        patch=(352,467,34,32,800,1200) if side<0 else (552,518,33,30,800,1200)
        ellipsoid(head,"Recessed curved amber eyes",eye,(side*.259,-.059-(.033 if side>0 else 0),.453),(.119,.104,.057),
                  (.025,side*.15,-.062),grain=.007,density=28,uv=patch)
    brow(head,"Left granite brow slab",grey,[(-.604,.099,.280),(-.515,.305,.302),(-.380,.410,.344),
        (-.141,.406,.383),(-.039,.327,.456),(-.178,.002,.523),(-.396,.006,.492),(-.540,-.062,.433)],.252,.033,face_plate,face_uv)
    brow(head,"Massive right blue brow",slate,[(-.098,.041,.506),(-.034,.292,.467),(.103,.420,.379),(.396,.383,.333),
        (.547,.299,.294),(.504,.129,.428),(.354,-.026,.513),(.117,-.038,.534)],.286,.039,face_plate,face_uv)
    brow(head,"Left lower visor boulder",grey,[(-.602,-.152,.339),(-.509,-.094,.467),(-.397,-.137,.502),
        (-.211,-.151,.510),(-.040,-.206,.506),(-.105,-.317,.426),(-.307,-.294,.386),(-.531,-.234,.352)],.187,.028)
    brow(head,"Right lower visor boulder",grey,[(-.025,-.204,.506),(.165,-.212,.513),(.388,-.200,.454),
        (.547,-.143,.374),(.572,-.205,.320),(.421,-.335,.343),(.223,-.356,.394),(-.073,-.321,.419)],.180,.029)
    for side in (-1,1):
        plate(head,"Radial temple slab",slate,(side*.535,.016,.081),(.182,.268,.299),(.07,side*.30,-side*.20),202+side,.046)
        plate(head,"Side lower shield",grey,(side*.482,-.231,-.015),(.192,.139,.264),(.23,side*.34,side*.25),232+side,.033)
        plate(head,"Capped rear helmet slate",slate,(side*.342,.204,-.246),(.287,.208,.289),(.64,-side*.33,side*.24),211+side,.051)
        plate(head,"Rear skull underplate",grey,(side*.274,-.084,-.325),(.301,.177,.167),(-.19,side*.32,.11),251+side,.045)
    plate(head,"Crown back ridge",grey,(-.058,.389,-.131),(.376,.116,.280),(.25,-.2,.04),77,.051)
    garnets(head,(-.288,.388,.133,.249,.221),42,herb,olive,leaf)
    garnets(head,(-.265,.427,-.167,.285,.173),51,herb,olive,leaf)

    for side,letter in [(-1,"L"),(1,"R")]:
        big=1.28 if side==-1 else .96
        fore=joint("fore_"+letter,body,(side*.476,.822,.231 if side==-1 else .061))
        ellipsoid(fore,"Thick upper arm",ash,(side*.176,-.081,.017),(.247*big,.341*big,.269),(-.21,0,side*.21),grain=.089)
        plate(fore,"Black granite shoulder",slate,(side*.153,.008,.031),(.272*big,.206*big,.277*big),
              (.43,side*.21,-side*.30),343+side,.049)
        plate(fore,"Back shoulder plate",grey,(side*.151,-.032,-.199),(.244*big,.204,.161),(.26,side*.21,side*.22),351+side,.042)
        if side<0:
            plate(fore,"Chipped shoulder protrusion",grey,(-.358,.162,-.021),(.114,.129,.124),(.25,.48,-.22),364,.025)
            garnets(fore,(-.192,.191,-.138,.118,.121),64,herb,olive,leaf)
        plate(fore,"Overlapping upper forearm",slate,(side*.205,-.223,.188),(.244*big,.206*big,.250*big),
              (.53,side*.12,-side*.27),363+side,.049)
        plate(fore,"Forearm cuff",grey,(side*.213,-.392,.228),(.259*big,.138*big,.231*big),
              (.51,-side*.11,-side*.24),403+side,.041)
        hand=joint("paw_"+letter,fore,(side*.209,-.590,.376 if side==-1 else .234))
        plate(hand,"Large palm block",slate,(0,.012,.072),(.258*big,.175*big,.222*big),
              (.18,.06,side*.10),431+side,.039)
        for i in (-1,0,1):
            x=i*.157*big
            plate(hand,"Knuckle cap",slate,(x,.023,.17*big-abs(i)*.026),(.082*big,.106*big,.131*big),
                  (.29,.04,i*.20),450+i+side,.025)
            plate(hand,"Massive articulated fingers",grey,(x,-.093,.212*big-abs(i)*.040),(.083*big,.117*big,.104*big),
                  (.09,0,i*.099),474+i+side,.029)
        plate(hand,"Thumb boulder",grey,(-side*.213*big,-.069,.107),(.095*big,.133*big,.109*big),
              (.40,.12,-side*.22),482+side,.030)
        hind=joint("hind_"+letter,body,(side*.307,.492,-.391))
        plate(hind,"Short back thigh",ash,(side*.04,-.083,-.03),(.210,.220,.252),(.25,side*.15,-side*.04),523+side,.047)
        plate(hind,"Planted rear foot",slate,(side*.056,-.361,.027),(.209,.144,.295),(.14,side*.12,side*.069),536+side,.044)
        for i in (-1,1):
            plate(hind,"Rear toe slabs",grey,(side*.061+i*.087,-.394,.238),(.090,.088,.138),(.11,.06*i,.065*i),548+i+side,.027)
    return root


def export(char_id, build):
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    build()
    bpy.context.view_layer.update()
    bpy.ops.export_scene.gltf(
        filepath=str(ASSETS / (char_id+"-360.glb")),
        export_format="GLB",
        export_apply=True,
        export_animations=False,
        export_image_format="WEBP",
        export_image_quality=90,
        export_yup=True,
    )


if __name__ == "__main__":
    export("ombi",ombi)
    export("tuffel",tuffel)
