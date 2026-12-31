"""Mascotte = sigle Digital Passion redessiné en volume (Blender Cycles).
usage : python perso.py <pose> <sortie.png> [taille] [echantillons] [lacet_degres]   poses : salut debout saut atterrit flotte"""
import bpy,sys,math
from mathutils import Vector
P,OUT=sys.argv[1:3];SZ=int(sys.argv[3])if len(sys.argv)>3 else 700;SP=int(sys.argv[4])if len(sys.argv)>4 else 48;YAW=float(sys.argv[5])if len(sys.argv)>5 else -14
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;R=S.render
R.engine='CYCLES';S.cycles.samples=SP;S.cycles.use_denoising=True;S.cycles.max_bounces=5;R.film_transparent=True;R.resolution_x=R.resolution_y=SZ;R.image_settings.file_format='PNG';R.image_settings.color_mode='RGBA';S.view_settings.view_transform='Standard'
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
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=32,radius=r,location=c);o=bpy.context.object;o.scale=ech;o.data.materials.append(m);bpy.ops.object.shade_smooth();o.parent=par;return o
def tube(pts,r,m):
    c=bpy.data.curves.new('t','CURVE');c.dimensions='3D';s=c.splines.new('NURBS');s.points.add(len(pts)-1)
    for q,p in zip(s.points,pts):q.co=(*p,1)
    s.order_u=3;s.use_endpoint_u=True;c.bevel_depth=r;c.bevel_resolution=8;c.resolution_u=16;c.use_fill_caps=True;c.materials.append(m);return add(bpy.data.objects.new('t',c))
reg={'saut':(0,-.05),'atterrit':(0,-.06),'flotte':(.03,.05)}.get(P,(.0,.02))
for x in(-.44,.12):
    boule((x,-.2,.36),.285,BLANC,ech=(1,.62,1.12));boule((x+.04+reg[0],-.345,.37+reg[1]),.15,NOIR,ech=(1,.45,1.15));boule((x+.09+reg[0],-.415,.44+reg[1]),.045,BLANC)
if P in('salut','saut','flotte'):
    boule((-.15,-.17,-.06),.15,NOIR,ech=(1,.5,.8));boule((-.15,-.225,-.115),.085,ROUGE,ech=(1,.4,.55))
else:tube([(-.32,-.22,-.02),(-.15,-.25,-.15),(.02,-.22,-.02)],.032,NOIR)
G,D=(-1.12,.05,0),(1.12,.05,.1)
bras={'salut':(((-1.45,-.05,-.1),(-1.5,-.1,-.5)),((1.6,-.05,.25),(1.68,-.1,.95))),'debout':(((-1.5,0,-.15),(-1.25,-.2,-.5)),((1.5,0,-.05),(1.28,-.2,-.4))),
 'saut':(((-1.55,0,.3),(-1.75,-.1,.95)),((1.55,0,.4),(1.75,-.1,1.05))),'atterrit':(((-1.6,0,.0),(-1.95,-.1,.1)),((1.6,0,.1),(1.95,-.1,.2))),'flotte':(((-1.5,0,.0),(-1.9,-.1,.35)),((1.5,0,.1),(1.9,-.1,.45)))}[P]
jambes={'saut':(((-.95,-.05,-1.3),(-1.15,.15,-1.5)),((.5,-.1,-1.2),(.75,-.15,-1.6))),'atterrit':(((-1.0,-.25,-1.15),(-.85,-.05,-1.4)),((.55,-.25,-1.15),(.45,-.05,-1.4))),'flotte':(((-.85,-.1,-1.35),(-.95,.1,-1.6)),((.25,-.15,-1.3),(.42,.05,-1.65)))}.get(P,(((-.93,0,-1.3),(-.93,0,-1.62)),((.25,0,-1.3),(.27,0,-1.62))))
for(a,(b1,c)),sg in zip(zip((G,D),bras),(-1,1)):
    s=(a[0]*.86,a[1],a[2]);tube([s,b1,c],.075,NUIT);boule(c,.175,BLANC);d=(Vector(c)-Vector(b1)).normalized()
    boule(Vector(c)+Vector((-sg*.14,-.05,.06)),.075,BLANC)
    for k in(-1,0,1):boule(Vector(c)+d*.15+Vector((d.z*k*.095,-.02,-d.x*k*.095)),.072,BLANC)
for(a,(b1,c)),m,m2 in zip(zip(((-.93,.02,-.85),(.17,.02,-.85)),jambes),(ORANGE,BLEU),(BLANC,BLANC)):
    tube([a,b1,c],.085,NUIT);x,y,z=c
    boule((x,y-.1,z-.06),.2,m,ech=(.95,1.5,.75));boule((x,y-.1,z-.155),.2,m2,ech=(1.02,1.58,.3))
if P=='atterrit':root.scale=(1.06,1,.92)
root.rotation_euler=(math.radians({'saut':-6,'flotte':-8}.get(P,0)),math.radians({'saut':10,'flotte':-7,'salut':3}.get(P,0)),math.radians(YAW))
def lamp(p,s,e,c=(1,1,1)):
    l=bpy.data.lights.new('l','AREA');l.size=s;l.energy=e;l.color=c;o=bpy.data.objects.new('l',l);o.location=p;o.rotation_euler=(-Vector(p)).to_track_quat('-Z','Y').to_euler();S.collection.objects.link(o)
lamp((-4,-4,4),2.5,420,(1,.96,.9));lamp((4,-4,1),3,140,(.9,.95,1));lamp((1,4,4),2,350)
c=bpy.data.cameras.new('c');c.lens=85;o=bpy.data.objects.new('c',c);p=Vector((0,-13,1.7));o.location=p;o.rotation_euler=(Vector((0,0,-.1))-p).to_track_quat('-Z','Y').to_euler();S.collection.objects.link(o);S.camera=o
R.filepath=OUT;bpy.ops.render.render(write_still=True)
