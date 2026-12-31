"""Mascotte = sigle Digital Passion redessiné en volume (Blender Cycles).
usage : python perso.py <poses.json (anim.py)> <dossier_sortie> <reste> <modulo> [taille] [echantillons] [liste d'images]"""
import bpy,sys,math,json,os
from mathutils import Vector
PJ,OUT,RE,MO=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]);SZ=int(sys.argv[5])if len(sys.argv)>5 else 760;SP=int(sys.argv[6])if len(sys.argv)>6 else 16
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;R=S.render
R.engine='CYCLES';S.cycles.samples=SP;S.cycles.use_denoising=True;S.cycles.max_bounces=4;R.use_persistent_data=True;R.threads_mode='FIXED';R.threads=2;R.film_transparent=True;R.resolution_x=R.resolution_y=SZ;R.image_settings.file_format='PNG';R.image_settings.color_mode='RGBA';S.view_settings.view_transform='Standard'
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;b=w.node_tree.nodes['Background'];b.inputs[0].default_value=(.85,.75,.75,1);b.inputs[1].default_value=.45
def mat(n,c,r=.3,coat=.5,sub=0):
    M=bpy.data.materials.new(n);M.use_nodes=True;b=M.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=r;b.inputs['Coat Weight'].default_value=coat;b.inputs['Subsurface Weight'].default_value=sub;b.inputs['Subsurface Radius'].default_value=(.1,.1,.1);return M
BLEU=mat('b',(.005,.10,.62));NUIT=mat('n',(.004,.03,.30));ORANGE=mat('o',(1,.17,.004));BLANC=mat('w',(.9,.9,.92),.35,.3,.05);NOIR=mat('k',(.004,.004,.008),.08,1);ROUGE=mat('r',(.45,.01,.02),.4)
root=bpy.data.objects.new('root',None);S.collection.objects.link(root)
def add(o,par=root):
    if o.name not in S.collection.objects:S.collection.objects.link(o)
    o.parent=par;return o
X=lambda p:((p[0]-425)/300,(450-p[1])/300)
def bez(a,b,c,d,n=18):return[tuple((1-t)**3*a[i]+3*(1-t)**2*t*b[i]+3*(1-t)*t*t*c[i]+t**3*d[i]for i in(0,1))for t in[k/n for k in range(n+1)]]
def plaque(pts,m,ep=.17,y=0,off=0,bev=.035):
    c=bpy.data.curves.new('p','CURVE');c.dimensions='2D';c.fill_mode='BOTH';s=c.splines.new('POLY');s.points.add(len(pts)-1)
    for q,p in zip(s.points,pts):q.co=(*X(p),0,1)
    s.use_cyclic_u=True;c.extrude=ep;c.bevel_depth=bev;c.bevel_resolution=5;c.offset=off-bev*.55;c.materials.append(m)
    o=bpy.data.objects.new('p',c);o.rotation_euler=(math.pi/2,0,0);o.location.y=y;return add(o)
haut=[(85,20),(430,20)]+bez((430,20),(620,20),(765,150),(765,325))+[(632,300)]+bez((632,300),(590,185),(490,122),(400,122))+[(85,122)]
tige=[(85,150),(395,150)]+bez((395,150),(490,150),(560,200),(596,285))+bez((520,268),(470,250),(420,250),(390,250))+[(210,250),(210,735),(85,735)]
o1=[(430,288)]+bez((430,288),(500,280),(560,295),(602,325))+bez((602,325),(610,480),(500,590),(358,600))+[(352,700)]+bez((352,700),(350,770),(310,810),(255,828))+[(250,512),(365,512)]+bez((365,512),(470,500),(500,390),(430,288))
o2=[(640,328),(766,352)]+bez((766,352),(775,570),(610,735),(385,737))+[(385,648)]+bez((385,648),(540,640),(650,500),(640,328))
for p,m in((haut,BLEU),(tige,NUIT),(o1,ORANGE),(o2,ORANGE)):plaque(p,m)
sil=[(85,20),(430,20)]+bez((430,20),(620,20),(766,150),(766,352))+bez((766,352),(775,570),(610,735),(385,737))+[(352,745)]+bez((352,745),(330,790),(300,815),(255,828))+[(240,735),(85,735)]
plaque(sil,BLANC,.09,.12,.11,.05)                                  # contour blanc : le sigle se lit sur tout fond
def boule(c,r,m,par=root,ech=(1,1,1)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=40,ring_count=24,radius=r,location=c);o=bpy.context.object;o.scale=ech;o.data.materials.append(m);bpy.ops.object.shade_smooth();o.parent=par;return o
def tube(pts,r,m):
    c=bpy.data.curves.new('t','CURVE');c.dimensions='3D';s=c.splines.new('NURBS');s.points.add(len(pts)-1)
    for q,p in zip(s.points,pts):q.co=(*p,1)
    s.order_u=3;s.use_endpoint_u=True;c.bevel_depth=r;c.bevel_resolution=8;c.resolution_u=16;c.use_fill_caps=True;c.materials.append(m);return add(bpy.data.objects.new('t',c))
def image(d):
    avant=set(S.collection.all_objects);q,e,y=d['q'],d['e'],d['y']
    if y>.02:
        for x in(-.44,.12):
            boule((x,-.2+.1*(1-y),.36),.285*y,BLANC,ech=(1,.62,1.12*d['cl']));k=y*d['cl']
            if d['cl']>.3:boule((x+.03+d['lx'],-.345,.37+d['ly']),.15*y,NOIR,ech=(1,.45,1.15*d['cl']));boule((x+.08+d['lx'],-.415,.44+d['ly']),.045*y,BLANC)
        m=d['m']
        if m>.15:boule((-.15,-.17,-.06),.15*y,NOIR,ech=(1,.5,.25+.55*m));boule((-.15,-.225,-.075-.045*m),.085*y,ROUGE,ech=(1,.4,.15+.4*m))
        else:tube([(-.32,-.22,-.02),(-.15,-.25,-.15),(.02,-.22,-.02)],.032*y,NOIR)
    if e>.03:
        mix=lambda a,b:tuple(u+(v-u)*e for u,v in zip(a,b))
        for a,b1,c,sg in((( -.96,.05,0),q[0],q[1],-1),((.96,.05,.1),q[2],q[3],1)):
            b1,c=mix(a,b1),mix(a,c);v=min(1,e);tube([a,b1,c],.075*v,NUIT);boule(c,.175*v,BLANC);n=(Vector(c)-Vector(b1)).normalized();boule(Vector(c)+Vector((-sg*.14,-.05,.06))*v,.075*v,BLANC)
            for k in(-1,0,1):boule(Vector(c)+(n*.15+Vector((n.z*k*.095,-.02,-n.x*k*.095)))*v,.072*v,BLANC)
        for a,b1,c,m in(((-.93,.02,-.85),q[4],q[5],ORANGE),((.17,.02,-.85),q[6],q[7],BLEU)):
            b1,c=mix(a,b1),mix(a,c);v=min(1,e);tube([a,b1,c],.085*v,NUIT);x,y_,z=c;boule((x,y_-.1,z-.06),.2*v,m,ech=(.95,1.5,.75));boule((x,y_-.1,z-.155*v),.2*v,BLANC,ech=(1.02,1.58,.3))
    root.rotation_euler=(0,0,math.radians(d['yaw']));return[o for o in S.collection.all_objects if o not in avant]
def lamp(p,s,e,c=(1,1,1)):
    l=bpy.data.lights.new('l','AREA');l.size=s;l.energy=e;l.color=c;o=bpy.data.objects.new('l',l);o.location=p;o.rotation_euler=(-Vector(p)).to_track_quat('-Z','Y').to_euler();S.collection.objects.link(o)
lamp((-4,-4,4),2.5,420,(1,.96,.9));lamp((4,-4,1),3,140,(.9,.95,1));lamp((1,4,4),2,350)
c=bpy.data.cameras.new('c');c.lens=104;o=bpy.data.objects.new('c',c);p=Vector((0,-13,1.7));o.location=p;o.rotation_euler=(Vector((0,0,-.1))-p).to_track_quat('-Z','Y').to_euler();S.collection.objects.link(o);S.camera=o
os.makedirs(OUT,exist_ok=True);D=json.load(open(PJ));L=sys.argv[7].split(',')if len(sys.argv)>7 else sorted(D,key=int)
for n,k in enumerate(L):
    f=f'{OUT}/{int(k):05d}.png'
    if n%MO!=RE or os.path.exists(f):continue
    X_=image(D[k]);R.filepath=f;bpy.ops.render.render(write_still=True)
    for o in X_:
        d=o.data;bpy.data.objects.remove(o)
        (bpy.data.curves if isinstance(d,bpy.types.Curve)else bpy.data.meshes).remove(d)
