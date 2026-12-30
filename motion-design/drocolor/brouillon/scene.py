"""Brouillon Drocolor San-Pédro, 30 s, 24 i/s : 10 plans en 3D (Blender Cycles).
usage : python scene.py PLAN [--images 0,30] [--echantillons 16] [--echelle 1.0]   (python avec le paquet bpy)
Les textures viennent de ./travail (lancer preparer.py d'abord)."""
import bpy, bmesh, math, json, random, sys, pathlib
from mathutils import Vector, noise

H = pathlib.Path(__file__).resolve().parent
T = H / 'travail'
F = H.parent.parent / 'fonts'
FPS = 24
PI = math.pi
DUREES = [2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 3.0, 4.5, 2.5, 5.0]

def lin(c):
    f = lambda v: v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4
    return tuple(f(int(c[i:i + 2], 16) / 255) for i in (0, 2, 4)) + (1,)

ROUGE, FONCE, JAUNE, NOIR, BLANC = 'd20a11', '8e0509', 'ffd900', '101014', 'f4f4f4'
NUANCES = ['f7d117', 'f08a00', 'e3342f', 'c2187a', '6a3fb5', '1f6fd1', '10a5b8', '1a9c4a', '8cc63f', '8a6a4a']

# ---------- rythme ----------
def clamp(x): return max(0.0, min(1.0, x))
def prog(t, a, d): return clamp((t - a) / d)
def sortie(x): return 1 - (1 - x) ** 3
def entree(x): return x ** 3
def rebond_arriere(x, s=2.2):
    x -= 1
    return x * x * ((s + 1) * x + s) + 1
def mix(a, b, x): return a + (b - a) * x
def amorti(t, a, amp, f=9, k=7):
    return 0 if t < a else amp * math.exp(-(t - a) * k) * math.sin((t - a) * f * 2)

# ---------- matières ----------
def mat(c, rugosite=.45, metal=0.0, vernis=0.0, lumiere=0.0, relief=0.0, grain=8.0):
    m = bpy.data.materials.new('m'); m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    p = n['Principled BSDF']
    p.inputs['Base Color'].default_value = lin(c)
    p.inputs['Roughness'].default_value = rugosite
    p.inputs['Metallic'].default_value = metal
    p.inputs['Coat Weight'].default_value = vernis
    if lumiere:
        p.inputs['Emission Color'].default_value = lin(c)
        p.inputs['Emission Strength'].default_value = lumiere
    if relief:
        co = n.new('ShaderNodeNewGeometry'); tx = n.new('ShaderNodeTexNoise'); bp = n.new('ShaderNodeBump')
        tx.inputs['Scale'].default_value = grain; tx.inputs['Detail'].default_value = 6
        bp.inputs['Strength'].default_value = relief; bp.inputs['Distance'].default_value = .25
        l.new(co.outputs['Position'], tx.inputs['Vector'])
        l.new(tx.outputs['Fac'], bp.inputs['Height']); l.new(bp.outputs['Normal'], p.inputs['Normal'])
    return m

def mat_image(chemin, lumiere=None, relief=0.0, rugosite=.6, sequence=0, ajout=False, force=1.0):
    m = bpy.data.materials.new('i'); m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    p = n['Principled BSDF']; out = n['Material Output']
    tx = n.new('ShaderNodeTexImage')
    tx.image = bpy.data.images.load(str(chemin))
    tx.extension = 'EXTEND'
    if sequence:
        tx.image.source = 'SEQUENCE'
        u = tx.image_user; u.frame_duration = sequence; u.frame_start = 0; u.use_auto_refresh = True
    if ajout or lumiere:
        e = n.new('ShaderNodeEmission'); e.inputs['Strength'].default_value = force
        l.new(tx.outputs['Color'], e.inputs['Color'])
        if ajout:
            a = n.new('ShaderNodeAddShader'); tr = n.new('ShaderNodeBsdfTransparent')
            l.new(tr.outputs[0], a.inputs[0]); l.new(e.outputs[0], a.inputs[1])
            l.new(a.outputs[0], out.inputs['Surface'])
        else:
            l.new(e.outputs[0], out.inputs['Surface'])
    else:
        l.new(tx.outputs['Color'], p.inputs['Base Color'])
        p.inputs['Roughness'].default_value = rugosite
        if relief:
            bp = n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = relief; bp.inputs['Distance'].default_value = .3
            l.new(tx.outputs['Color'], bp.inputs['Height']); l.new(bp.outputs['Normal'], p.inputs['Normal'])
    return m

# ---------- objets ----------
def lier(o, parent=None):
    bpy.context.scene.collection.objects.link(o)
    if parent: o.parent = parent
    return o

def vide(loc=(0, 0, 0), parent=None):
    o = lier(bpy.data.objects.new('v', None), parent); o.location = loc
    return o

def maillage(verts, faces, m, loc=(0, 0, 0), parent=None, uvs=None, lisse=False):
    me = bpy.data.meshes.new('g'); me.from_pydata(verts, [], faces); me.update()
    if uvs:
        layer = me.uv_layers.new()
        for i, loop in enumerate(me.loops): layer.data[i].uv = uvs[loop.vertex_index]
    if lisse:
        for p in me.polygons: p.use_smooth = True
    me.materials.append(m)
    o = lier(bpy.data.objects.new('g', me), parent); o.location = loc
    return o

def plan_xz(w, h, m, loc=(0, 0, 0), parent=None):
    v = [(-w / 2, 0, -h / 2), (w / 2, 0, -h / 2), (w / 2, 0, h / 2), (-w / 2, 0, h / 2)]
    return maillage(v, [(0, 1, 2, 3)], m, loc, parent, uvs=[(0, 0), (1, 0), (1, 1), (0, 1)])

def biseau(o, l, seg=3):
    b = o.modifiers.new('b', 'BEVEL'); b.width = l; b.segments = seg; b.limit_method = 'ANGLE'
    for p in o.data.polygons: p.use_smooth = True
    return o

def boite(sx, sy, sz, m, loc=(0, 0, 0), parent=None, arrondi=0.0):
    x, y, z = sx / 2, sy / 2, sz / 2
    v = [(-x, -y, -z), (x, -y, -z), (x, y, -z), (-x, y, -z), (-x, -y, z), (x, -y, z), (x, y, z), (-x, y, z)]
    f = [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
    o = maillage(v, f, m, loc, parent)
    return biseau(o, arrondi, 6) if arrondi else o

def revolution(profil, m, loc=(0, 0, 0), parent=None, n=64, uv=False):
    """profil : liste (rayon, z), tourné autour de Z."""
    v, f, uvs = [], [], []
    zmin, zmax = min(p[1] for p in profil), max(p[1] for p in profil)
    for r, z in profil:
        for i in range(n + 1):
            a = 2 * PI * i / n - PI / 2 - PI / 2
            v.append((r * math.cos(a), r * math.sin(a), z))
            uvs.append((i / n, (z - zmin) / (zmax - zmin or 1)))
    for k in range(len(profil) - 1):
        for i in range(n):
            a = k * (n + 1) + i
            f.append((a, a + 1, a + n + 2, a + n + 1))
    return maillage(v, f, m, loc, parent, uvs=uvs if uv else None, lisse=True)

def tube(points, rayon, m, loc=(0, 0, 0), parent=None, lisse=False):
    cu = bpy.data.curves.new('c', 'CURVE'); cu.dimensions = '3D'
    cu.bevel_depth = rayon; cu.bevel_resolution = 6; cu.use_fill_caps = True
    if lisse:
        s = cu.splines.new('BEZIER'); s.bezier_points.add(len(points) - 1)
        for bp, p in zip(s.bezier_points, points):
            bp.co = p; bp.handle_left_type = bp.handle_right_type = 'AUTO'
    else:
        s = cu.splines.new('POLY'); s.points.add(len(points) - 1)
        for sp, p in zip(s.points, points): sp.co = (*p, 1)
    cu.materials.append(m)
    o = lier(bpy.data.objects.new('c', cu), parent); o.location = loc
    return o

POLICE = None
def texte(s, taille, m, loc=(0, 0, 0), parent=None, epais=.22, contour=None, largeur=8.4):
    global POLICE
    if POLICE is None: POLICE = bpy.data.fonts.load(str(F / 'Inter-Bold.otf'))
    g = vide(loc, parent)
    def un(mm, ex, off, y):
        cu = bpy.data.curves.new('t', 'FONT'); cu.body = s; cu.font = POLICE; cu.size = taille
        cu.align_x = 'CENTER'; cu.align_y = 'CENTER'; cu.extrude = ex; cu.bevel_depth = min(.035, taille * .02)
        cu.offset = off; cu.materials.append(mm)
        o = lier(bpy.data.objects.new('t', cu), g); o.rotation_euler.x = PI / 2; o.location.y = y
        return o
    o = un(m, epais, 0, 0)
    bpy.context.view_layer.update()
    w = o.dimensions.x
    k = min(1.0, largeur / w) if w else 1
    o.scale = (k, k, 1)
    if contour:
        c = un(contour, epais * .6, taille * .055, epais * .7); c.scale = (k, k, 1)
    return g

def logo3d(largeur, m, loc=(0, 0, 0), parent=None, epais=.3):
    cu = bpy.data.curves.new('l', 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'
    cu.extrude = epais / largeur; cu.bevel_depth = .004
    for poly in json.loads((T / 'logo.json').read_text()):
        s = cu.splines.new('POLY'); s.points.add(len(poly) - 1)
        for sp, (x, y) in zip(s.points, poly): sp.co = (x, y, 0, 1)
        s.use_cyclic_u = True
    cu.materials.append(m)
    g = vide(loc, parent)
    o = lier(bpy.data.objects.new('l', cu), g); o.rotation_euler.x = PI / 2; o.scale = (largeur,) * 3
    return g

def epingle(s, loc=(0, 0, 0), parent=None):
    g = vide(loc, parent)
    rouge = mat('e01018', .22, vernis=1)
    prof = [(0.001, 0), (.18, .35), (.5, .85)]
    for i in range(17):
        a = -0.72 + i * (PI / 2 + 0.72) / 16
        prof.append((.8 * math.cos(a) + .001, 1.55 + .8 * math.sin(a)))
    o = revolution(prof, rouge, parent=g); o.scale = (s, s, s)
    b = boule(.34, mat(BLANC, .25, vernis=1), (0, -.66 * s, 1.6 * s), g); b.scale = (s, s * .6, s)
    return g

def boule(r, m, loc=(0, 0, 0), parent=None):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=3, radius=r)
    me = bpy.data.meshes.new('s'); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = True
    me.materials.append(m)
    o = lier(bpy.data.objects.new('s', me), parent); o.location = loc
    return o

def rouleau(coul, s=1.0, parent=None):
    """Rouleau de peinture : manchon pelucheux, monture en métal, manche. Origine au centre du manchon."""
    g = vide(parent=parent)
    n, k = 110, 40
    v, f = [], []
    rnd = random.Random(3)
    for j in range(k + 1):
        x = -1.6 + 3.2 * j / k
        bord = min(1, (1.62 - abs(x)) / .18)
        for i in range(n):
            a = 2 * PI * i / n
            r = (.5 + rnd.uniform(-.035, .035)) * (.82 + .18 * max(0, bord))
            v.append((x, r * math.cos(a), r * math.sin(a)))
    for j in range(k):
        for i in range(n):
            a = j * n + i; b = j * n + (i + 1) % n
            f.append((a, b, b + n, a + n))
    f.append(tuple(range(n - 1, -1, -1))); f.append(tuple(range(k * n, (k + 1) * n)))
    manchon = maillage(v, f, mat(coul, .85, relief=.6, grain=30), parent=g)
    metal = mat('c9ccd2', .22, metal=1)
    tube([(-1.65, 0, 0), (1.95, 0, 0), (1.95, 0, -1.05), (0, -.1, -1.55), (0, -.1, -2.2)], .075, metal, parent=g)
    tube([(0, -.1, -2.15), (0, -.1, -3.7)], .24, mat('18181c', .35, vernis=.5), parent=g)
    g.scale = (s, s, s)
    return g, manchon

def seau(etiquette, coul, parent=None):
    """Pot de peinture 3D, base à l'origine."""
    g = vide(parent=parent)
    plast = mat('eeeeee', .28, vernis=.4)
    revolution([(.001, 0), (.98, 0), (1.04, .1), (1.16, 2.3), (1.2, 2.34), (1.2, 2.42), (1.12, 2.44), (1.12, 2.52)], plast, parent=g)
    revolution([(1.062, .34), (1.142, 1.98)], mat_image(T / f'etiquette-{etiquette}.png', rugosite=.3), parent=g, uv=True)
    revolution([(1.19, 2.5), (1.21, 2.56), (1.19, 2.62), (.9, 2.64), (.001, 2.66)], mat(coul, .25, vernis=.8), parent=g)
    metal = mat('c9ccd2', .25, metal=1)
    pts = [(1.2 * math.cos(a), -.55 * math.sin(a), 2.15 + 1.35 * math.sin(a)) for a in [PI * i / 24 for i in range(25)]]
    tube(pts, .04, metal, parent=g)
    for x in (-1.19, 1.19): boule(.13, metal, (x, 0, 2.15), g)
    return g

# ---------- décor commun ----------
ANIMS = []
def anime(o, fn): ANIMS.append((o, fn))

def camera(cible=(0, 0, 0), pos=(0, -40, 0), lentille=80):
    cam = bpy.data.cameras.new('cam'); cam.sensor_fit = 'VERTICAL'; cam.sensor_height = 32; cam.lens = lentille
    o = lier(bpy.data.objects.new('cam', cam)); o.location = pos
    o.rotation_euler = (Vector(cible) - Vector(pos)).to_track_quat('-Z', 'Y').to_euler()
    bpy.context.scene.camera = o
    return o

def lumiere(loc, puissance, taille, coul=(1, 1, 1), cible=(0, 0, 0)):
    a = bpy.data.lights.new('a', 'AREA'); a.energy = puissance; a.size = taille; a.color = coul
    o = lier(bpy.data.objects.new('a', a)); o.location = loc
    o.rotation_euler = (Vector(cible) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    return o

def studio(cle=1.0):
    lumiere((-11, -17, 11), 5200 * cle, 6)
    lumiere((13, -14, -2), 1500 * cle, 10, (.85, .9, 1))
    lumiere((6, -3, 12), 2200 * cle, 4, (1, .93, .85))

def fond(coul, y=3.0, w=44, h=48, **k):
    return plan_xz(w, h, mat(coul, k.pop('rugosite', .75), **k), (0, y, 0))

def rayons(coul, y, n=16, vitesse=.25, centre=(0, 1)):
    g = vide((centre[0], y, centre[1]))
    m = mat(coul, .8)
    for i in range(n):
        a = 2 * PI * i / n; b = a + PI / n
        maillage([(0, 0, 0), (30 * math.cos(a), 0, 30 * math.sin(a)), (30 * math.cos(b), 0, 30 * math.sin(b))], [(0, 1, 2)], m, parent=g)
    anime(g, lambda o, t: setattr(o.rotation_euler, 'y', t * vitesse))

def confettis(n, graine, y=(-3, 1.5), depart=0.0, centre=(0, 9), explosion=False, taille=.22):
    rnd = random.Random(graine)
    mats = [mat(c, .35, vernis=.5, lumiere=.12) for c in NUANCES[:8]]
    for i in range(n):
        o = boite(taille, .03, taille * rnd.uniform(.5, 1.6), mats[i % 8])
        x0, y0 = rnd.uniform(-5, 5), rnd.uniform(*y)
        z0 = rnd.uniform(-9, 16)
        a, v = rnd.uniform(0, 2 * PI), rnd.uniform(5, 17)
        r = (rnd.uniform(3, 11), rnd.uniform(3, 11), rnd.uniform(2, 8))
        vc = rnd.uniform(1.5, 4)
        def f(o, t, x0=x0, y0=y0, z0=z0, a=a, v=v, r=r, vc=vc):
            u = t - depart
            if explosion:
                if u < 0: o.scale = (0, 0, 0); return
                o.scale = (1, 1, 1)
                d = (1 - math.exp(-u * 3)) / 3
                o.location = (centre[0] + math.cos(a) * v * d * 1.3, y0, centre[1] + math.sin(a) * v * d * 1.6 - 2.6 * u * u)
            else:
                o.location = (x0 + math.sin(u * 2 + a) * .5, y0, (z0 - vc * u + 9) % 25 - 9)
            o.rotation_euler = (r[0] * t, r[1] * t, r[2] * t)
        anime(o, f)

def surgit(o, a, d=.32, de=0.0, jusqua=1.0):
    """pop : grandit avec dépassement à l'instant a, puis respire."""
    def f(o, t):
        x = prog(t, a, d)
        s = 0 if t < a else mix(de, jusqua, rebond_arriere(x)) * (1 + .018 * math.sin((t - a) * 5))
        o.scale = (s, s, s)
    anime(o, f)

def claque(o, a, x, z, de=3.2, d=.2, incline=0.0, y=-0.0):
    """le mot arrive de près de la caméra et frappe."""
    def f(o, t):
        if t < a: o.scale = (0, 0, 0); return
        p = entree(prog(t, a, d))
        s = mix(de, 1, p) + amorti(t, a + d, .12)
        o.scale = (s, s, s)
        o.location = (x, y - mix(6, 0, p), z + amorti(t, a + d, .18, 12) + .06 * math.sin(t * 4))
        o.rotation_euler = (amorti(t, a + d, .25, 7), incline * (2 - p) + .015 * math.sin(t * 3), 0)
    anime(o, f)

def secousse(cam, instants, amp=.35, base=(0, -40, 0), avance=.9, duree=2.5):
    """caméra : poussée continue + secousses sur les impacts + filé d'entrée et de sortie."""
    def f(o, t):
        dx = sum(amorti(t, a, amp, 17, 9) for a in instants)
        dz = sum(amorti(t, a, amp * 1.3, 23, 9) for a in instants)
        file = -4.5 * entree(1 - prog(t, 0, .17)) if t < .17 and cam_file[1] else 0
        file += 4.5 * entree(prog(t, duree - .17, .17))
        o.location = (base[0] + dx + (file if cam_file[0] else 0), base[1] + avance * t / duree, base[2] + dz)
    anime(cam, f)
cam_file = [True, True]   # [filés actifs, filé d'entrée]

# ---------- les 10 plans ----------
def mur_photo(y=1.0):
    return plan_xz(21, 21, mat_image(T / 'mur.jpg', relief=.35, rugosite=.85), (0, y, 0))

def eclats(n, graine, depart=0.0):
    """écailles de vieille peinture qui se détachent et tombent."""
    rnd = random.Random(graine)
    m = mat('d9b898', .8, relief=.7, grain=14)
    for i in range(n):
        k = rnd.randint(5, 8); r = rnd.uniform(.18, .75)
        v = [(r * rnd.uniform(.5, 1.2) * math.cos(2 * PI * j / k), 0, r * rnd.uniform(.5, 1.2) * math.sin(2 * PI * j / k)) for j in range(k)]
        o = maillage(v, [tuple(range(k))], m)
        so = o.modifiers.new('s', 'SOLIDIFY'); so.thickness = .09
        x0, z0, a = rnd.uniform(-4.5, 4.5), rnd.uniform(-2, 8), depart + rnd.uniform(-.3, 1.6)
        vr = (rnd.uniform(-7, 7), rnd.uniform(-7, 7), rnd.uniform(-7, 7)); vy = rnd.uniform(1.5, 7)
        def f(o, t, x0=x0, z0=z0, a=a, vr=vr, vy=vy):
            u = max(0, t - a)
            o.location = (x0 + u * vr[0] * .15, .8 - min(u * vy, 9), z0 - 6 * u * u - u)
            o.rotation_euler = (vr[0] * u, vr[1] * u, vr[2] * u)
            o.scale = (1, 1, 1) if t >= a else (0, 0, 0)
        anime(o, f)

def plan1(d):
    mur_photo()
    lumiere((-9, -12, 10), 4200, 3, (1, .95, .88)); lumiere((10, -15, -4), 900, 9)
    cam_file[1] = False
    cam = camera(); secousse(cam, [0.02, .95], .3, avance=5.5, duree=d)
    blanc, noir, rouge = mat(BLANC, .3, vernis=.6, lumiere=.12), mat(NOIR, .4), mat(ROUGE, .25, vernis=.8, lumiere=.15)
    a = texte('VOS MURS', 1.9, blanc, contour=noir, epais=.3, largeur=7.6)
    def fa(o, t):
        p = sortie(prog(t, 0, .25)); s = mix(1.12, 1, p)
        o.scale = (s, s, s); o.location = (0, -1.5, 3.3 + .08 * math.sin(t * 4)); o.rotation_euler = (amorti(t, 0, .3), -.04 + amorti(t, .95, .05), 0)
    anime(a, fa)
    claque(texte('SONT', 1.3, blanc, contour=noir), .38, 0, 1.35, y=-1.5)
    claque(texte('FATIGUÉS ?', 1.85, rouge, contour=blanc, epais=.35, largeur=7.8), .78, 0, -1.1, de=4, incline=-.07, y=-2)
    eclats(38, 5, .1)

def plan2(d):
    mur_photo()
    lumiere((-9, -12, 10), 4200, 3, (1, .95, .88)); lumiere((10, -15, -4), 1100, 9); lumiere((0, -8, 12), 900, 3)
    cam = camera(); secousse(cam, [1.55], .35, avance=2.5, duree=d)
    peinture = mat('d80b12', .16, vernis=.7, relief=.08, grain=2.5)
    rnd = random.Random(8)
    passes = [(-3.1, .08, -1), (0, .50, 1), (3.1, .92, -1)]   # x, départ, sens
    for k, (x, a, sens) in enumerate(passes):
        n = 24
        bas = [(-1.75 + 3.5 * i / n, rnd.uniform(-.25, .25) + .2 * math.sin(i * 1.3)) for i in range(n + 1)]
        v = [(px, 0, 0) for px, _ in bas] + [(px, 0, -sens * pz - 1 * 0) for px, pz in bas]
        v = [(px, 0, 0) for px, _ in bas] + [(px, 0, 1 + pz / 19) for px, pz in bas]
        f = [(i, i + 1, n + 2 + i, n + 1 + i) for i in range(n)]
        bande = maillage(v, f, peinture, (x, .9 - k * .02, -sens * 9.5))
        def fb(o, t, a=a, sens=sens):
            p = prog(t, a, .5); p = p * p * (3 - 2 * p)
            o.scale = (1, 1, max(0.001, p * 19) * sens)
        anime(bande, fb)
        for j in range(3):   # coulures
            dx, v0, L = rnd.uniform(-1.3, 1.3), rnd.uniform(.5, 1.6), rnd.uniform(.8, 3.2)
            r = rnd.uniform(.09, .17)
            goutte = vide((x + dx, .75 - k * .02, 8.6))
            tige = tube([(0, 0, 0), (0, 0, -1)], r * .7, peinture, parent=goutte)
            bout = boule(r * 1.25, peinture, parent=goutte)
            def fg(o, t, a=a, v0=v0, L=L, tige=tige, bout=bout):
                u = max(0, t - a - .45)
                l = min(L, v0 * u * (1.6 - .3 * u) if u < 2 else L)
                o.scale = (1, 1, 1) if u > 0 else (0, 0, 0)
                tige.scale.z = max(.01, l); tige.keyframe_insert('scale', frame=bpy.context.scene.frame_current)
                bout.location.z = -l; bout.keyframe_insert('location', frame=bpy.context.scene.frame_current)
            anime(goutte, fg)
    r, manchon = rouleau(JAUNE, 1.15)
    def fr(o, t):
        for x, a, sens in passes:
            if t < a + .5: break
        p = prog(t, a, .5); p = p * p * (3 - 2 * p)
        z = -sens * 9.5 + sens * 19 * p
        if t < a:
            z = -sens * 9.5
        sorti = entree(prog(t, 1.45, .3))
        o.location = (x + mix(0, 9, sorti), -.2, z - 8 * sorti)
        o.rotation_euler = (0, .1 * sens * math.sin(p * PI) + sorti * 1.5, 0)
        manchon.rotation_euler.x = z * 2.2; manchon.keyframe_insert('rotation_euler', frame=bpy.context.scene.frame_current)
    anime(r, fr)
    blanc = mat(BLANC, .25, vernis=.6, lumiere=.2); jaune = mat(JAUNE, .2, vernis=.8, lumiere=.25); noir = mat(NOIR, .4)
    claque(texte('ON CHANGE', 1.6, blanc, contour=noir, epais=.3, largeur=7.6), 1.35, 0, 2.2, y=-2)
    claque(texte('TOUT !', 3.2, jaune, contour=noir, epais=.45, largeur=7.4), 1.62, 0, -.7, de=3, incline=-.08, y=-2.4)
    confettis(70, 4, y=(-3, -.5), depart=1.8, centre=(0, -.5), explosion=True)

def plan3(d):
    fond(ROUGE, y=5); rayons(FONCE, 4.9, 18, .5)
    studio(1.0)
    cam = camera(); secousse(cam, [.42, 1.12], .35, avance=3, duree=d)
    for nom, y, x, z, k in [('poudre', 3.5, 0, 0, 1.0), ('poudre2', -5, 0, -2.5, .85)]:
        p = plan_xz(10.6 * k, 18.8 * k, mat_image(T / nom / '0001.png', sequence=72, ajout=True, force=1.5 if y > 0 else .9), (x, y, z))
    blanc = mat(BLANC, .2, vernis=1, lumiere=.18)
    plaque = boite(8.3, .5, 2.2, mat(NOIR, .18, vernis=1), arrondi=.25)
    lg = logo3d(7.4, blanc, epais=.4)
    def fl(o, t, y):
        p = sortie(prog(t, 0, .42))
        o.location = (0, mix(30, y, p), 2.3 + .12 * math.sin(t * 3))
        o.rotation_euler = (0, 0, (1 - p) * 2 * PI + amorti(t, .42, .22, 6, 4) + .06 * math.sin(t * 2))
        s = 1 + amorti(t, .42, .1); o.scale = (s, s, s)
    anime(plaque, lambda o, t: fl(o, t, 0))
    anime(lg, lambda o, t: fl(o, t, -.65))
    ep = epingle(1.35)
    def fe(o, t):
        p = entree(prog(t, .8, .32))
        o.location = (0, -.5, mix(14, -2.9, p) + abs(amorti(t, 1.12, .9, 5, 5)))
        o.rotation_euler = (0, 0, t * 2)
        q = amorti(t, 1.12, .25, 9, 8); o.scale = (1 + q, 1 + q, 1 - q)
    anime(ep, fe)
    claque(texte('SAN-PÉDRO', 1.9, mat(JAUNE, .2, vernis=.8, lumiere=.2), contour=mat(NOIR, .4), epais=.4, largeur=8), 1.35, 0, -4.6, y=-1)

def sol_studio(coul, z, rugosite=.25):
    s = maillage([(-30, -30, 0), (30, -30, 0), (30, 6, 0), (-30, 6, 0)], [(0, 1, 2, 3)], mat(coul, rugosite), (0, 0, z))
    return s

def plan4(d):
    fond('16161d', y=6); sol_studio('141419', -5.2, .12)
    studio(1.15); lumiere((0, 4, 6), 1800, 3, (1, .8, .5), (0, 0, -2))
    cam = camera((0, 0, -.6), (0, -40, 3.6)); secousse(cam, [.45, .78, 1.1], .22, base=(0, -40, 3.6), avance=4, duree=d)
    for et, coul, x, y, s, a, rz in [('rouge', ROUGE, 0, -2.2, 1.35, .12, 0), ('bleu', '1f6fd1', -2.75, .3, 1.15, .45, .35), ('vert', '1a9c4a', 2.75, .3, 1.15, .77, -.35)]:
        g = seau(et, coul)
        def f(o, t, x=x, y=y, s=s, a=a, rz=rz):
            p = entree(prog(t, a, .33))
            z = mix(12, -5.2, p) + abs(amorti(t, a + .33, 1.1, 4.5, 4))
            q = amorti(t, a + .33, .2, 8, 8)
            o.location = (x, y, z); o.scale = (s * (1 + q), s * (1 + q), s * (1 - q))
            o.rotation_euler = (amorti(t, a + .33, .12, 6, 4), (1 - p) * rz * 3, rz + math.sin(t * 1.8 + x) * .28 + (1 - p) * 3)
        anime(g, f)
        rnd = random.Random(int(x * 10) + 40); mm = mat(coul, .12, vernis=1, lumiere=.1)
        for i in range(26):   # éclaboussures à l'impact
            o = boule(rnd.uniform(.05, .17), mm)
            ang, v, vz = rnd.uniform(0, 2 * PI), rnd.uniform(2, 7), rnd.uniform(3, 11)
            def fg(o, t, x=x, y=y, a=a + .33, ang=ang, v=v, vz=vz):
                u = t - a
                z = -5.2 + vz * u - 9 * u * u
                if u < 0 or z < -5.3: o.scale = (0, 0, 0)
                else:
                    o.scale = (1, 1, 1.6)
                    o.location = (x + math.cos(ang) * (1.2 + v * u), y + math.sin(ang) * (1.2 + v * u), z)
            anime(o, fg)
    jaune = mat(JAUNE, .2, vernis=.8, lumiere=.18)
    claque(texte('PEINTURES', 2.1, jaune, epais=.5, largeur=7.2), .2, 0, 4.6, y=-1)

def plaque_relief(w, h, coul, amp, graine, freq):
    nx, nz = 80, 420
    v = []
    for j in range(nz + 1):
        z = -h / 2 + h * j / nz
        for i in range(nx + 1):
            x = -w / 2 + w * i / nx
            n = noise.fractal(Vector((x * freq + graine, z * freq, 0)), 1.0, 2.0, 4)
            v.append((x, -amp * max(-1, n), z))
    f = [(j * (nx + 1) + i, j * (nx + 1) + i + 1, (j + 1) * (nx + 1) + i + 1, (j + 1) * (nx + 1) + i) for j in range(nz) for i in range(nx)]
    return maillage(v, f, mat(coul, .72, relief=.5, grain=14), lisse=False)

def plan5(d):
    fond('141419', y=4)
    lumiere((-16, -7, 9), 7500, 2.5, (1, .92, .82)); lumiere((12, -20, -3), 900, 12)
    cam = camera(); secousse(cam, [.45, 1.05], .2, avance=3.5, duree=d)
    for k, (coul, amp, freq) in enumerate([('b9612f', .28, 1.5), ('e6d6b4', .16, 3.2), ('2a595e', .38, .9)]):
        p = plaque_relief(3.1, 22, coul, amp, k * 13.1, freq)
        sens = 1 if k % 2 == 0 else -1
        def f(o, t, k=k, sens=sens):
            x = sortie(prog(t, k * .09, .45))
            o.location = ((k - 1) * 3.12, 1.0, mix(sens * 24, 0, x) - sens * t * .8)
        anime(p, f)
    bandeau = vide()
    boite(12, .5, 2.6, mat(NOIR, .22, vernis=1), parent=bandeau, arrondi=.18)
    texte('REVÊTEMENTS', 1.45, mat(BLANC, .3, lumiere=.25), (0, -.55, 0), bandeau, largeur=7.7)
    def fb(o, t):
        p = sortie(prog(t, .3, .32))
        o.location = (mix(-14, 0, p), -2.2, .6 + .1 * math.sin(t * 3))
        o.rotation_euler = ((1 - p) * PI, -.09, amorti(t, .62, .18))
    anime(bandeau, fb)
    r, manchon = rouleau('f4f4f4', .62)
    def ft(o, t):
        p = prog(t, .5, 1.6)
        o.location = (mix(-8, 8, p), -1.8, -3.4 + 1.4 * math.sin(p * PI * 2))
        o.rotation_euler = (0, .5 * math.sin(p * PI * 3) - .5, 0)
    anime(r, ft)
    claque(texte('DU RELIEF, DU STYLE', .8, mat(BLANC, .3, lumiere=.3), contour=mat(NOIR, .4), largeur=7.4), 1.05, 0, -6.0, y=-2)

def pinceau():
    g = vide()
    boite(1.5, .38, .75, mat('c9ccd2', .25, metal=1), (0, 0, 0), g, .08)
    revolution([(.001, -2.9), (.24, -2.82), (.3, -2.2), (.2, -1.2), (.36, -.35)], mat('b0703a', .3, vernis=.7), parent=g)
    rnd = random.Random(2); poil = mat('2a1a12', .5); bout = mat(ROUGE, .2, vernis=1)
    for i in range(260):
        x, y = rnd.uniform(-.7, .7), rnd.uniform(-.15, .15); L = rnd.uniform(1.0, 1.25)
        tube([(x, y, .3), (x * 1.06, y * .7, .3 + L * .65)], .022, poil, parent=g)
        tube([(x * 1.06, y * .7, .3 + L * .65), (x * 1.08, y * .5, .3 + L)], .024, bout, parent=g)
    return g

def bac():
    g = vide()
    plast = mat(NOIR, .3, vernis=.5)
    boite(3.4, 2.6, .18, plast, (0, 0, 0), g, .05)
    for sx, sy, x, y in [(3.4, .15, 0, 1.25), (3.4, .15, 0, -1.25), (.15, 2.6, 1.65, 0), (.15, 2.6, -1.65, 0)]:
        boite(sx, sy, .65, plast, (x, y, .3), g, .05)
    boite(3.15, 1.5, .2, mat(ROUGE, .06, vernis=1), (0, -.45, .22), g, .08)
    for i in range(6): boite(3.0, .09, .09, plast, (0, .45 + i * .13, .12), g, .03)
    return g

def plan6(d):
    fond('ffcc00', y=6, rugosite=.6)
    rayons('f5b800', 5.9, 14, -.4)
    studio(.85)
    cam = camera(); secousse(cam, [.55, .75, .95, 1.15], .16, avance=3.5, duree=d)
    r, manchon = rouleau(ROUGE, .9)
    objets = [(r, (-2.3, 0, .4), (0, -.45, 0), (-12, 6), .1),
              (pinceau(), (2.3, -.4, .6), (0, .42, 0), (12, 8), .28),
              (bac(), (.1, -1, -4.3), (.62, .08, 0), (0, -15), .46)]
    sp = vide()
    maillage([(-.45, 0, .2), (.45, 0, .2), (.95, 0, 1.9), (-.95, 0, 1.9)], [(0, 1, 2, 3)], mat('c9ccd2', .18, metal=1), parent=sp).modifiers.new('s', 'SOLIDIFY').thickness = .06
    boite(.8, .35, 1.9, mat(NOIR, .3, vernis=.6), (0, 0, -.75), sp, .15)
    objets.append((sp, (.1, -1.6, -1.0), (0, -.12, 0), (-10, -8), .64))
    for o, pos, rot, depuis, a in objets:
        def f(o, t, pos=pos, rot=rot, depuis=depuis, a=a):
            p = prog(t, a, .45); e = rebond_arriere(p, 1.4) if p > 0 else 0
            u = t - a
            o.location = (mix(depuis[0], pos[0], e), pos[1], mix(depuis[1], pos[2], e) + .25 * math.sin(u * 3))
            o.rotation_euler = (rot[0] + (1 - sortie(p)) * 5 + .12 * math.sin(u * 2.2), rot[1] + (1 - sortie(p)) * 6 + .1 * math.sin(u * 2.7), math.sin(u * 2) * .35)
        anime(o, f)
    noir, rouge = mat(NOIR, .25, vernis=.7), mat(ROUGE, .25, vernis=.7, lumiere=.12)
    claque(texte('MATÉRIELS', 2.0, noir, epais=.45, largeur=7.4), .1, 0, 5.0, y=-1)
    claque(texte('& OUTILLAGES', 1.1, rouge, epais=.35, largeur=7.4), .4, 0, 3.25, y=-1)

def plan7(d):
    plan_xz(17, 30, mat_image(T / 'encre' / '0001.png', sequence=76, lumiere=True, force=.2), (0, 5, 0))
    studio(.95)
    cam = camera(); secousse(cam, [.9, 1.5, 2.2], .14, avance=3, duree=d)
    n = len(NUANCES)
    for i, c in enumerate(NUANCES):
        g = vide((0, -.12 * i, -7.6))
        boite(1.45, .1, 7.4, mat(c, .2, vernis=.8, lumiere=.06), (0, 0, 3.4), g, .045)
        boite(1.15, .04, .5, mat(BLANC, .4), (0, -.08, 6.5), g, .02)
        boule(.17, mat('c9ccd2', .2, metal=1), (0, -.14, 0), g)
        def f(o, t, i=i):
            p = sortie(prog(t, .1 + i * .035, .55))
            ang = mix(-1.45, -1.12 + i * (2.24 / (n - 1)), p) + .035 * math.sin(t * 2.4 + i * .5)
            choisi = sortie(prog(t, 2.15, .3)) if i == 5 else 0
            o.rotation_euler = (0, ang * (1 - choisi), 0)
            o.location = (0, -.12 * i - 3 * choisi, -7.6 + .9 * choisi)
            o.scale = (1 + .12 * choisi,) * 3
        anime(g, f)
    blanc, jaune, noir = mat(BLANC, .3, lumiere=.3), mat(JAUNE, .2, vernis=.8, lumiere=.25), mat(NOIR, .5)
    claque(texte('VOUS HÉSITEZ ?', 1.15, blanc, contour=noir, largeur=7.8), .1, 0, 5.8, y=-2)
    claque(texte('ON VOUS', 1.5, blanc, contour=noir, largeur=7.6), 1.3, 0, 4.0, y=-2)
    claque(texte('CONSEILLE', 2.1, jaune, contour=noir, epais=.45, largeur=7.2), 1.6, 0, 2.1, de=3.5, y=-2.5)

def plan8(d):
    """Plan de ville en 3D : sol horizontal (XY), caméra plongeante."""
    sc = bpy.context.scene
    maillage([(-60, -40, 0), (60, -40, 0), (60, 80, 0), (-60, 80, 0)], [(0, 1, 2, 3)], mat('0f1d3d', .8))
    ang = -.32
    ville = vide(); ville.rotation_euler.z = ang
    rue = mat('56678f', .55, relief=.15, grain=4)
    boite(3.4, 80, .08, rue, (0, 10, .04), ville)
    for yy in range(-28, 50, 3): boite(.14, 1.4, .02, mat(BLANC, .5, lumiere=.2), (0, yy, .1), ville)
    rnd = random.Random(12)
    mats = [mat(c, .5) for c in ('2a4a8f', '35589f', '223c74', '4468ad')]
    toit = mat('8aa2d6', .45)
    for ix in (-4, -3, -2, -1, 1, 2, 3, 4):
        for iy in range(-8, 16):
            x, y = ix * 3.3 + (.3 if ix > 0 else -.3), iy * 3.1
            if (ix == -1 and iy in (2, 3)) or (ix == 1 and iy in (2, 3)): continue
            h = rnd.uniform(.5, 2.4)
            bx, by = rnd.uniform(2.1, 2.8), rnd.uniform(2.0, 2.6)
            b = boite(bx, by, h, mats[rnd.randrange(4)], (x, y, h / 2), ville, .08)
            boite(bx * .5, by * .4, .2, toit, (x, y, h + .1), ville, .04)
    # Centre de transfusion (côté gauche de la rue) et agence en face
    boite(3.0, 4.6, 1.5, mat(BLANC, .35), (-3.75, 7.8, .75), ville, .12)
    for sx, sy in ((1.6, .5), (.5, 1.6)): boite(sx, sy, .1, mat(ROUGE, .3, lumiere=.4), (-3.75, 7.8, 1.55), ville, .03)
    ag = vide((3.75, 7.8, 0), ville)
    boite(3.0, 4.2, 1.9, mat(ROUGE, .2, vernis=.8, lumiere=.15), (0, 0, .95), ag, .14)
    boite(3.15, 4.35, .3, mat(NOIR, .3), (0, 0, 2.05), ag, .08)
    anime(ag, lambda o, t: setattr(o, 'scale', (1, 1, max(.01, rebond_arriere(prog(t, 1.9, .5))) if t > 1.9 else .01)))
    jaune = mat(JAUNE, .3, lumiere=1.3)
    chemin = [(-.3, -19, .35), (.6, -10, .35), (-.6, -3, .35), (.5, 2, .35), (.4, 7.0, .35), (2.0, 7.8, .35)]
    tr = tube(chemin, .26, jaune, parent=ville)
    tete = boule(.55, mat(BLANC, .2, lumiere=1.5), parent=ville)
    def longueur(k):
        tot = [math.dist(chemin[i], chemin[i + 1]) for i in range(len(chemin) - 1)]
        s = k * sum(tot)
        for i, l in enumerate(tot):
            if s <= l:
                q = s / l; return tuple(mix(chemin[i][j], chemin[i + 1][j], q) for j in range(3))
            s -= l
        return chemin[-1]
    def ftr(o, t):
        k = prog(t, .25, 1.9); k = k * k * (3 - 2 * k)
        o.data.bevel_factor_end = k; o.data.keyframe_insert('bevel_factor_end', frame=sc.frame_current)
        tete.location = longueur(k); tete.keyframe_insert('location', frame=sc.frame_current)
    anime(tr, ftr)
    ep = epingle(1.45, parent=ville)
    def fe(o, t):
        p = entree(prog(t, 2.05, .3))
        o.location = (3.75, 7.8, mix(26, 2.3, p) + abs(amorti(t, 2.35, 1.2, 5, 4)))
        o.scale = (1, 1, 1) if t > 2.05 else (0, 0, 0)
        o.rotation_euler = (0, 0, -ang + .4 * math.sin(t * 3))
    anime(ep, fe)
    anneau = tube([(math.cos(a), math.sin(a), 0) for a in [2 * PI * i / 48 for i in range(49)]], .05, jaune, parent=ville)
    def fan(o, t):
        u = ((t - 2.35) % .7) / .7
        s = 0 if t < 2.35 else 1.2 + 4.5 * u
        o.location = (3.75, 7.8, 2.6); o.scale = (s, s, max(0, 1 - u) * s)
    anime(anneau, fan)
    # nom de la rue posé au sol
    nom = texte('RUE DE LA RÉPUBLIQUE', 1.05, mat(BLANC, .4, lumiere=.6), parent=ville, epais=.02, largeur=20)
    nom.location = (-1.0, -5, .2); nom.rotation_euler = (-PI / 2, 0, PI / 2)
    so = lumiere((-20, -10, 30), 26000, 9, (1, .95, .9), (0, 5, 0)); lumiere((20, 20, 18), 9000, 12, (.6, .7, 1), (0, 5, 0))
    cam = camera((0, 3, 0), (0, -30, 42), 62)
    def fc(o, t):
        p = sortie(prog(t, 0, d))
        file = -9 * entree(1 - prog(t, 0, .2)) + 9 * entree(prog(t, d - .17, .17))
        pos = Vector((mix(-5, 2.5, p) + file, mix(-42, -20, p), mix(52, 34, p)))
        cible = Vector((file + mix(-1, 2.3, p), mix(-5, 12.5, p), 1.5))
        o.location = pos; o.rotation_euler = (cible - pos).to_track_quat('-Z', 'Y').to_euler()
        o.location.x += amorti(t, 2.35, .7, 17, 7); o.location.z += amorti(t, 2.35, .9, 23, 7)
    anime(cam, fc)
    # titres solidaires de la caméra (à 10 unités devant elle)
    ech = 10 * 32 / 62 / 16      # unités-image -> unités-caméra
    hud = vide((0, 0, -10), cam); hud.rotation_euler.x = -PI / 2; hud.scale = (ech,) * 3
    def titre(s, taille, m, z, a, largeur):
        g = texte(s, taille, m, parent=hud, contour=mat(NOIR, .6, lumiere=.01), epais=.12, largeur=largeur)
        def f(o, t):
            x = prog(t, a, .25)
            k = 0 if t < a else mix(2.6, 1, entree(x)) + amorti(t, a + .25, .12)
            o.scale = (k, k, k); o.location = (0, 0, z)
        anime(g, f)
    blanc = mat(BLANC, .5, lumiere=.8); j2 = mat(JAUNE, .5, lumiere=.8)
    titre('EN FACE DU', 1.15, blanc, 6.6, .3, 7.4)
    titre('CENTRE DE', 1.3, j2, 5.2, 1.0, 7.6)
    titre('TRANSFUSION', 1.3, j2, 3.9, 1.25, 8.0)
    titre('SANGUINE', 1.3, j2, 2.6, 1.5, 7.6)

def plan9(d):
    fond(ROUGE, y=6); rayons(FONCE, 5.9, 18, -.45, (0, 0))
    studio(1.0)
    cam = camera(); secousse(cam, [.3, .95], .4, avance=4.5, duree=d)
    carte = vide()
    w, h = 8.0, 8.0 * 416 / 570
    boite(w + .5, .28, h + .5, mat(BLANC, .25, vernis=.8), (0, 0, 0), carte, .12)
    plan_xz(w, h, mat_image(T / 'facade.jpg', rugosite=.35), (0, -.16, 0), carte)
    def fc(o, t):
        p = entree(prog(t, 0, .3))
        o.location = (0, mix(-25, 0, p), -.9 + .12 * math.sin(t * 3))
        o.rotation_euler = ((1 - p) * .9 + amorti(t, .3, .12), mix(.9, -.05, p) + .015 * math.sin(t * 2.4), mix(-.5, .1, sortie(prog(t, .3, 2.2))) )
    anime(carte, fc)
    claque(texte("C'EST ICI !", 2.2, mat(JAUNE, .2, vernis=.8, lumiere=.22), contour=mat(NOIR, .4), epais=.45, largeur=7.3), .75, 0, 4.3, de=3.5, incline=-.06, y=-1.5)
    ep = epingle(.9)
    def fe(o, t):
        p = entree(prog(t, .75, .3))
        o.location = (3.0, -1.4, mix(13, 2.0, p) + abs(amorti(t, 1.05, .9, 5, 5)))
        o.rotation_euler.z = t * 3
    anime(ep, fe)
    blanc = mat(BLANC, .3, lumiere=.25)
    claque(texte('RUE DE LA RÉPUBLIQUE', .9, blanc, largeur=8), 1.15, 0, -5.0, y=-.5)
    claque(texte('SAN-PÉDRO', 1.2, mat(JAUNE, .2, vernis=.8, lumiere=.2), largeur=7), 1.35, 0, -6.5, y=-.5)
    confettis(90, 21, y=(-4, -1), depart=.3, centre=(0, -.5), explosion=True)

def plan10(d):
    fond(ROUGE, y=6); rayons(FONCE, 5.9, 18, .16, (0, 3))
    studio(.95)
    cam = camera(); cam_file[0] = False
    secousse(cam, [.35, 1.15, 1.4], .2, avance=2.2, duree=d)
    plaque = boite(8.0, .5, 2.1, mat(NOIR, .18, vernis=1), arrondi=.25)
    lg = logo3d(7.0, mat(BLANC, .2, vernis=1, lumiere=.2), epais=.4)
    def fl(o, t, y):
        p = sortie(prog(t, 0, .35))
        s = mix(3, 1, p) + amorti(t, .35, .12) + max(0, math.sin((t - 2.5) * 2 * PI)) * .03 * (t > 2.5)
        o.scale = (s, s, s); o.location = (0, y - (1 - p) * 8, 6.0)
        o.rotation_euler = (0, 0, .09 * math.sin(t * 1.7))
    anime(plaque, lambda o, t: fl(o, t, 0)); anime(lg, lambda o, t: fl(o, t, -.65))
    blanc = mat(BLANC, .3, lumiere=.25); jaune = mat(JAUNE, .2, vernis=.8, lumiere=.22); noir = mat(NOIR, .4)
    claque(texte('SAN-PÉDRO', 1.35, jaune, contour=noir, largeur=7.4), .45, 0, 3.75, y=-.6)
    claque(texte('PASSEZ NOUS VOIR !', 1.0, blanc, largeur=7.8), .75, 0, 2.15, y=-.6)
    for k, (num, z, a, sens) in enumerate([('07 10 668 844', .15, 1.0, -1), ('07 08 252 300', -1.85, 1.25, 1)]):
        g = vide()
        boite(7.6, .6, 1.65, mat(BLANC, .25, vernis=.8, lumiere=.12), parent=g, arrondi=.3)
        texte(num, 1.05, mat(ROUGE, .3, vernis=.5, lumiere=.1), (0, -.45, 0), g, epais=.14, largeur=6.6)
        def f(o, t, z=z, a=a, sens=sens):
            p = prog(t, a, .35); e = rebond_arriere(p, 1.6) if p > 0 else 0
            s = 1 + .035 * max(0, math.sin((t - 2.2 - (sens > 0) * .25) * 2 * PI)) * (t > 2.2)
            o.location = (mix(13 * sens, 0, e), -1.0, z + .05 * math.sin(t * 2.5 + sens))
            o.rotation_euler = ((1 - p) * 3.5 * sens, 0, amorti(t, a + .35, .2))
            o.scale = (s, s, s)
        anime(g, f)
    claque(texte('Lundi au vendredi : 08h – 17h', .62, blanc, largeur=7.8), 1.6, 0, -3.4, y=-.6)
    claque(texte('Samedi : 08h – 12h', .62, blanc, largeur=7.8), 1.75, 0, -4.3, y=-.6)
    claque(texte('Vos produits préférés,', .82, jaune, contour=noir, largeur=7.8), 2.3, 0, -5.6, y=-.6)
    claque(texte('près de chez vous !', .82, jaune, contour=noir, largeur=7.8), 2.55, 0, -6.65, y=-.6)
    for i, c in enumerate(NUANCES):   # nuancier en bas
        o = boite(.95, .5, 1.0, mat(c, .2, vernis=.8, lumiere=.1), arrondi=.12)
        def f(o, t, i=i):
            o.location = (-4.5 + i, -.2, -7.85 + .22 * math.sin(t * 5 - i * .6) - 3 * (1 - sortie(prog(t, .3 + i * .04, .3))))
        anime(o, f)
    confettis(40, 33, y=(1.5, 4.5))

# ---------- rendu ----------
def rendre(num, images=None, echantillons=16, echelle=1.0, sortie_dir=None):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    global POLICE; POLICE = None; ANIMS.clear(); cam_file[:] = [True, True]
    sc = bpy.context.scene
    d = DUREES[num - 1]; N = round(d * FPS)
    sc.render.engine = 'CYCLES'
    c = sc.cycles
    c.samples = echantillons; c.use_adaptive_sampling = True; c.adaptive_threshold = .03
    c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'
    c.max_bounces = 4; c.diffuse_bounces = 2; c.glossy_bounces = 3; c.transparent_max_bounces = 8
    sc.render.resolution_x, sc.render.resolution_y = int(720 * echelle), int(1280 * echelle)
    sc.render.fps = FPS
    sc.render.use_motion_blur = True; sc.render.motion_blur_shutter = .5
    sc.render.use_persistent_data = True
    sc.view_settings.view_transform = 'Standard'; sc.view_settings.exposure = -.38
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
    bg = w.node_tree.nodes['Background']; bg.inputs['Color'].default_value = (.35, .36, .4, 1); bg.inputs['Strength'].default_value = .8
    globals()[f'plan{num}'](d)
    sc.frame_start, sc.frame_end = 0, N - 1
    for f in range(-1, N + 1):
        sc.frame_set(f)
        for o, fn in ANIMS:
            fn(o, f / FPS)
            for chemin in ('location', 'rotation_euler', 'scale'):
                o.keyframe_insert(chemin, frame=f)
    dossier = pathlib.Path(sortie_dir or T / f'rendu{num:02d}'); dossier.mkdir(parents=True, exist_ok=True)
    sc.render.image_settings.file_format = 'PNG'
    for f in (images if images is not None else range(N)):
        cible = dossier / f'{f:04d}.png'
        if images is None and cible.exists(): continue
        sc.frame_set(f); sc.render.filepath = str(cible)
        bpy.ops.render.render(write_still=True)

if __name__ == '__main__':
    import argparse
    a = argparse.ArgumentParser()
    a.add_argument('plans'); a.add_argument('--images'); a.add_argument('--echantillons', type=int, default=16)
    a.add_argument('--echelle', type=float, default=1.0); a.add_argument('--sortie')
    x = a.parse_args()
    for p in x.plans.split(','):
        rendre(int(p), [int(i) for i in x.images.split(',')] if x.images else None, x.echantillons, x.echelle, x.sortie)
        print('PLAN', p, 'fini', flush=True)
