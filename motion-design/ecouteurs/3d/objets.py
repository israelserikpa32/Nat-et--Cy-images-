"""Objets photorealistes (Blender Cycles). usage : python objets.py <objet> <sortie> <dossier_textures> <debut> <fin> [taille] [echantillons]
objets : boitier (0-29 ouverture, 30-45 balancement ouvert, demi-cycle) noeud(0-35) tuile:<logo> croix coche batterie anneau(0-19)"""
import bpy,sys,math,random
from mathutils import Vector
OB,OUT,TEX,F0,F1=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]),int(sys.argv[5]);SZ=int(sys.argv[6])if len(sys.argv)>6 else 720;SP=int(sys.argv[7])if len(sys.argv)>7 else 40
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene
S.render.engine='CYCLES';S.cycles.samples=SP;S.cycles.use_denoising=True;S.cycles.max_bounces=4;S.render.film_transparent=True;S.render.resolution_x=S.render.resolution_y=SZ;S.render.image_settings.file_format='PNG';S.render.image_settings.color_mode='RGBA';S.render.use_persistent_data=True
S.view_settings.view_transform='AgX' if OB=='boitier' else 'Standard'
if OB=='boitier':S.view_settings.view_transform='Standard'
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.55,.6,.7,1);w.node_tree.nodes['Background'].inputs[1].default_value=.24
def mat(n,c,r=.25,m=0,coat=0,em=None,tex=None,es=1,sub=0):
    M=bpy.data.materials.new(n);M.use_nodes=True;b=M.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=r;b.inputs['Metallic'].default_value=m;b.inputs['Coat Weight'].default_value=coat;b.inputs['Coat Roughness'].default_value=.04
    if sub:b.inputs['Subsurface Weight'].default_value=sub;b.inputs['Subsurface Radius'].default_value=(.1,.1,.1)
    if em:b.inputs['Emission Color'].default_value=(*em,1);b.inputs['Emission Strength'].default_value=es
    if tex:
        t=M.node_tree.nodes.new('ShaderNodeTexImage');t.image=bpy.data.images.load(tex);M.node_tree.links.new(t.outputs[0],b.inputs['Base Color'])
        if OB=='boitier':
            for l in list(b.inputs['Base Color'].links):M.node_tree.links.remove(l)
        if es:M.node_tree.links.new(t.outputs[0],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=es
    return M
def lamp(p,s,e,c=(1,1,1),to=(0,0,0)):
    l=bpy.data.lights.new('l','AREA');l.size=s;l.energy=e;l.color=c;o=bpy.data.objects.new('l',l);o.location=p;o.rotation_euler=(Vector(to)-Vector(p)).to_track_quat('-Z','Y').to_euler();S.collection.objects.link(o)
def cam(p,to,f=85):
    c=bpy.data.cameras.new('c');c.lens=f;o=bpy.data.objects.new('c',c);o.location=p;o.rotation_euler=(Vector(to)-Vector(p)).to_track_quat('-Z','Y').to_euler();S.collection.objects.link(o);S.camera=o
def mesh(n,v,f,m,smooth=True):
    d=bpy.data.meshes.new(n);d.from_pydata(v,[],f);d.update();o=bpy.data.objects.new(n,d);S.collection.objects.link(o);d.materials.append(m)
    if smooth:
        for p in d.polygons:p.use_smooth=True
    return o
def galet(n,w,h,d,r,e,m,N=20,K=12):
    """boite arrondie : w (x) h (z) profondeur d (y), rayon r des coins, e = arrondi avant/arriere"""
    prof=[(-d/2+e*(1-math.cos(a)),e*(1-math.sin(a)))for a in[math.pi/2*i/K for i in range(K+1)]];prof=prof+[(-y,i)for y,i in reversed(prof)]
    v=[];
    for y,ins in prof:
        W2,H2,R=w/2-ins,h/2-ins,max(r-ins,.01)
        for cx,cz,a0 in((W2-R,H2-R,0),(-W2+R,H2-R,90),(-W2+R,-H2+R,180),(W2-R,-H2+R,270)):
            for i in range(N+1):a=math.radians(a0+90*i/N);v.append((cx+R*math.cos(a),y,cz+R*math.sin(a)))
    n_=4*(N+1);f=[]
    for k in range(len(prof)-1):
        for i in range(n_):j=(i+1)%n_;f.append((k*n_+i,k*n_+j,(k+1)*n_+j,(k+1)*n_+i))
    f.append(tuple(reversed(range(n_))));f.append(tuple(range((len(prof)-1)*n_,len(prof)*n_)));o=mesh(n,v,f,m)
    import bmesh;b=bmesh.new();b.from_mesh(o.data);bmesh.ops.recalc_face_normals(b,faces=b.faces);b.to_mesh(o.data);b.free();return o
def boolean(o,c,op,rm=True):
    m=o.modifiers.new('b','BOOLEAN');m.object=c;m.operation=op;m.solver='EXACT';bpy.context.view_layer.objects.active=o;o.select_set(True);bpy.ops.object.modifier_apply(modifier='b')
    if rm:bpy.data.objects.remove(c)
def cube(x0,x1,y0,y1,z0,z1,m):return mesh('q',[(x,y,z)for x in(x0,x1)for y in(y0,y1)for z in(z0,z1)],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)],m,False)
def doux(o,a=35):
    bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o;bpy.ops.object.shade_smooth_by_angle(angle=math.radians(a))
def plan(n,w,h,r,y,z,m,N=16):
    v=[];
    for cx,cz,a0 in((w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)):
        for i in range(N+1):a=math.radians(a0+90*i/N);v.append((cx+r*math.cos(a),y,cz+r*math.sin(a)+z))
    o=mesh(n,v,[tuple(reversed(range(len(v))))],m,False);u=o.data.uv_layers.new()
    for l in o.data.loops:c=v[l.vertex_index];u.data[l.index].uv=(c[0]/w+.5,(c[2]-z)/h+.5)
    return o
blanc=mat('blanc',(.86,.87,.89),.16,coat=.6,sub=.05);noir=mat('noir',(.004,.004,.006),.22);gris=mat('gris',(.18,.18,.2),.35,m=.8)
def tube(pts,r,m,cyc=False):
    c=bpy.data.curves.new('t','CURVE');c.dimensions='3D';s=c.splines.new('NURBS');s.points.add(len(pts)-1)
    for q,p in zip(s.points,pts):q.co=(*p,1)
    s.order_u=4;s.use_endpoint_u=not cyc;s.use_cyclic_u=cyc;c.bevel_depth=r;c.bevel_resolution=6;c.resolution_u=6;c.use_fill_caps=True;c.materials.append(m);o=bpy.data.objects.new('t',c);S.collection.objects.link(o);return o
def boule(p,s,m,rot=(0,0,0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=32,location=p,rotation=rot);o=bpy.context.object;o.scale=s;o.data.materials.append(m);bpy.ops.object.shade_smooth();return o
an=None
if OB=='boitier':
    # cotes en cm relevees sur le produit filme : 6 x 4,6 x 2,5 ; ecran 4,3 x 2,3 en bas de facade
    c=.75;corps=galet('corps',6,4.6,2.5,1.75,.55,blanc);couv=galet('couv',6,4.6,2.5,1.75,.55,blanc)
    boolean(corps,cube(-9,9,-9,9,c,9,blanc),'DIFFERENCE');boolean(couv,cube(-9,9,-9,9,-9,c+.025,blanc),'DIFFERENCE');boolean(couv,galet('i',5.6,4.2,2.1,1.55,.45,blanc),'DIFFERENCE')
    for s in(-1,1):
        bpy.ops.mesh.primitive_cylinder_add(radius=.82,depth=1.6,location=(s*1.25,0,c),vertices=64);q=bpy.context.object;q.data.materials.append(blanc);boolean(corps,q,'DIFFERENCE')
    doux(corps);doux(couv)
    plan('verre',4.3,2.24,.5,-1.262,-.55,noir);plan('ecran',3.92,1.9,.32,-1.268,-.55,mat('ecr',(0,0,0),.12,tex=TEX+'/ecran.png',es=.95))
    bpy.ops.mesh.primitive_uv_sphere_add(location=(0,-1.245,-1.86),radius=.035);bpy.context.object.data.materials.append(mat('led',(0,.3,.05),em=(.1,1,.3),es=4))
    piv=bpy.data.objects.new('piv',None);piv.location=(0,1.05,c);S.collection.objects.link(piv);couv.parent=piv;couv.location=(0,-1.05,-c)
    # ecouteurs poses dans le boitier
    for s in(-1,1):
        x=s*1.25;boule((x,-.05,1.12),(.70,.60,.60),blanc,(0,s*.25,0));boule((x-s*.12,-.62,1.2),(.15,.05,.27),noir,(.15,s*.55,0));tube([(x+s*.1,.1,1.1),(x+s*.1,.1,.6),(x+s*.1,.1,0),(x+s*.1,.1,-.4)],.3,blanc)
    tout=bpy.data.objects.new('tout',None);S.collection.objects.link(tout)
    for o in list(S.objects):
        if o.parent is None and o is not tout:o.parent=tout
    lamp((-6,-7,8),5,900);lamp((8,-4,4),3,330,(1,.78,.55));lamp((-7,3,2),3,380,(.55,.7,1));lamp((0,-9,-3),6,45);lamp((0,5,8),4,500)
    cam((0,-21,5.2),(0,0,.85),95)
    def an(f):
        p=min(1,f/22);p=1-(1-p)**3;ov=1+.09*math.sin(min(1,max(0,(f-14)/15))*math.pi)*(1 if f<30 else 0);piv.rotation_euler=(-math.radians(98)*p*ov,0,0)
        a=math.radians(-26+26*(1-(1-min(1,f/29))**3)) if f<30 else math.radians(17*math.sin((-15+2*(f-30))/60*2*math.pi));tout.rotation_euler=(0,0,a)
elif OB=='noeud':
    random.seed(11);cab=mat('cable',(.85,.85,.87),.38,coat=.2,sub=.05);pts=[]
    N=150
    for i in range(N):
        a=i/N*2*math.pi*9.3;r=2.55+.75*math.sin(a*1.37)+.5*math.sin(a*2.71+1);pts.append((r*math.cos(a+.5*math.sin(a*.63)),1.0*math.sin(a*1.9)+.35*math.cos(a*3.3),r*math.sin(a+.35*math.cos(a*.81))*.95))
    grp=bpy.data.objects.new('g',None);S.collection.objects.link(grp)
    fin=[(4.0,-1.2,-1.2),(4.1,-1.3,-2.6)];deb=[(-3.7,-1.2,-1.6),(-3.9,-1.3,-2.9)]
    tube(list(reversed(deb))+pts+fin,.105,cab)
    for(x,y,z),s in((fin[-1],1),(deb[-1],-1)):
        tube([(x,y,z+.25),(x,y,z-.2)],.15,gris);tube([(x,y,z),(x,y,z-.5),(x-s*.05,y,z-1),(x-s*.1,y,z-1.3)],.21,blanc);boule((x-s*.28,y-.05,z-1.45),(.56,.52,.5),blanc,(0,s*.35,0));boule((x-s*.5,y-.5,z-1.38),(.2,.08,.13),noir,(0,s*.4,-s*.35));boule((x+s*.12,y-.46,z-1.6),(.05,.05,.12),noir)
    for o in list(S.objects):
        if o.parent is None and o is not grp:o.parent=grp
    lamp((-6,-8,8),4,1300);lamp((8,-5,3),3,600,(1,.62,.5));lamp((-8,4,0),4,600,(.6,.72,1));lamp((0,5,8),4,500);cam((0,-27,0),(0,0,-.35),85)
    def an(f):grp.rotation_euler=(.12*math.sin(f/36*2*math.pi),0,math.radians(20*math.sin(f/36*2*math.pi)))
elif OB.startswith('tuile'):
    n=OB.split(':')[1];im=TEX+f'/{n}.png';col={'wa':(.02,.65,.13),'bt':(.9,.9,.92),'sp':(.012,.012,.012),'yt':(.9,.9,.92),'tk':(.012,.012,.012),'fb':(.01,.18,.88),'ig':(.7,.06,.3)}[n]
    grp=bpy.data.objects.new('g',None);S.collection.objects.link(grp);a=galet('t',4,4,.9,.95,.2,mat('c',col,.18,coat=1));b=plan('l',3.62,3.62,.77,-.4515,0,mat('l',(1,1,1),.16,coat=1,tex=im,es=.25));a.parent=b.parent=grp;grp.rotation_euler=(math.radians(-7),0,math.radians(-17))
    lamp((-5,-7,8),4,900);lamp((7,-5,2),3,300);lamp((0,4,8),4,500);cam((0,-20,0),(0,0,0),85)
elif OB in('croix','coche'):
    M=mat('m',(.80,.008,.02)if OB=='croix' else(.01,.55,.07),.14,coat=1);grp=bpy.data.objects.new('g',None);S.collection.objects.link(grp)
    def barre(L,x,z,a):o=galet('b',L,.95,.95,.46,.3,M);o.location=(x,0,z);o.rotation_euler=(0,math.radians(a),0);o.parent=grp;return o
    if OB=='croix':a=barre(4.9,0,0,45);boolean(a,barre(4.9,0,0,-45),'UNION');doux(a,40)
    else:a=barre(2.4,-1.2,-.55,45);boolean(a,barre(4.4,.92,.12,-52),'UNION');doux(a,40)
    grp.rotation_euler=(math.radians(-8),0,math.radians(-18));lamp((-5,-7,8),3,900);lamp((7,-5,2),3,350);lamp((0,4,8),4,600);cam((0,-20,0),(0,0,0),85)
elif OB=='batterie':
    grp=bpy.data.objects.new('g',None);S.collection.objects.link(grp);chrome=mat('ch',(.75,.77,.8),.16,m=1);V=mat('v',(.02,.7,.1),.2,coat=1,em=(.05,1,.2),es=.7)
    def cyl(r,h,z,m,b=.08):
        bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=h,location=(0,0,z),vertices=96);o=bpy.context.object;k=o.modifiers.new('b','BEVEL');k.width=b;k.segments=5;o.data.materials.append(m);bpy.ops.object.shade_smooth_by_angle();o.parent=grp;return o
    cyl(1.12,.35,-2.15,chrome);cyl(1.12,.35,1.85,chrome);cyl(.45,.4,2.15,chrome);cyl(.98,3.8,-.15,mat('in',(.02,.025,.03),.4))
    for i in range(4):cyl(1.06,.78,-1.52+i*.92,V if F0>=i+1 or F0==0 else noir,.12)
    grp.rotation_euler=(math.radians(14),math.radians(12),0);lamp((-5,-7,6),3,900);lamp((7,-5,2),3,500);lamp((0,4,8),4,600);cam((0,-20,0),(0,0,0),85)
elif OB=='anneau':
    pts=[(3.1*math.sin(i/64*2*math.pi),0,3.1*math.cos(i/64*2*math.pi))for i in range(65)];tube(pts,.27,mat('tu',(.05,.06,.07),.1,coat=1));n=tube(pts,.30,mat('ne',(.1,.8,.2),em=(.03,.9,.12),es=1.1))
    for i in range(24):
        a=i/24*2*math.pi;o=boule((3.75*math.sin(a),0,3.75*math.cos(a)),(.07,.07,.2 if i%6==0 else .12),mat('d',(.7,.7,.72),.2,m=1),(0,a,0))
    lamp((-5,-7,8),4,700);lamp((7,-5,2),3,300);cam((0,-22,0),(0,0,0),85)
    def an(f):n.data.bevel_factor_end=max(.004,f/19)
for f in range(F0,F1+1):
    if an:an(f)
    S.render.filepath=f'{OUT}_{f:03d}.png';bpy.ops.render.render(write_still=True)
