import bpy,math,sys,json,random,numpy as np
from mathutils import Vector as V, Matrix
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene;C=S.collection;R=.24;WY=.75
lin=lambda h:[((c/12.92) if c<=.04045 else ((c+.055)/1.055)**2.4) for c in (int(h[i:i+2],16)/255 for i in(0,2,4))]+[1]
def mat(n,h,rough=.4,bump=0,coat=0,metal=0,trans=0):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=lin(h);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal;b.inputs['Coat Weight'].default_value=coat;b.inputs['Coat Roughness'].default_value=.06;b.inputs['Transmission Weight'].default_value=trans
    if bump:
        N=m.node_tree.nodes;L=m.node_tree.links;t=N.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=9;t.inputs['Detail'].default_value=9;t.inputs['Roughness'].default_value=.62
        g=N.new('ShaderNodeTexCoord');L.new(g.outputs['Object'],t.inputs['Vector']);u=N.new('ShaderNodeBump');u.inputs['Strength'].default_value=bump;u.inputs['Distance'].default_value=.03;L.new(t.outputs['Fac'],u.inputs['Height']);L.new(u.outputs['Normal'],b.inputs['Normal'])
    return m
BLUE=mat('blue','B1DEF1',.8,.4);BLK=mat('blk','060302',.42,.05,.12);BLK.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=.35;RED=mat('red','DF0A21',.28,0,1);WHT=mat('wht','F3F8FA',.55,.06);STEEL=mat('steel','D5DEE2',.22,0,0,1);GLASS=mat('glass','EAF6FC',.02,0,0,0,1);DGL=mat('dgl','10161A',.08,0,1)
def add(me,m,loc=(0,0,0),rot=(0,0,0),bev=0,smooth=False,name='o'):
    o=bpy.data.objects.new(name,me);C.objects.link(o);o.location=loc;o.rotation_euler=rot
    if m:me.materials.clear();me.materials.append(m)
    if bev:b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=4;b.limit_method='ANGLE'
    if smooth or bev:
        for p in me.polygons:p.use_smooth=True
        if bev or smooth=='a':
            w=o.modifiers.new('w','WEIGHTED_NORMAL');w.keep_sharp=True
    return o
import bmesh
def prim(f,**k):
    b=bmesh.new();f(b,**k);me=bpy.data.meshes.new('m');b.to_mesh(me);b.free();return me
def box(x0,x1,y0,y1,z0,z1,m,bev=.03,rot=0,**k):
    me=prim(bmesh.ops.create_cube,size=1);me.transform(Matrix.Diagonal((x1-x0,y1-y0,z1-z0,1)));return add(me,m,((x0+x1)/2,(y0+y1)/2,(z0+z1)/2),(0,-rot,0),bev,**k)
def cyl(p,q,r,m,seg=32,bev=0,r2=None):
    p,q=V(p),V(q);d=q-p;me=prim(bmesh.ops.create_cone,cap_ends=True,segments=seg,radius1=r,radius2=r if r2 is None else r2,depth=d.length)
    o=add(me,m,(p+q)/2,bev=bev,smooth=True)
    if not bev:
        for pl in me.polygons:pl.use_smooth=len(pl.vertices)==4
    o.rotation_euler=d.to_track_quat('Z','Y').to_euler();return o
def ball(p,r,m,seg=48):return add(prim(bmesh.ops.create_uvsphere,u_segments=seg,v_segments=seg//2,radius=r),m,p,smooth=True)
def wire(ps,r,m,cyc=False):
    c=bpy.data.curves.new('c','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=4;c.use_fill_caps=True;s=c.splines.new('POLY');s.points.add(len(ps)-1);s.use_cyclic_u=cyc
    for a,p in zip(s.points,ps):a.co=(*p,1)
    s.use_smooth=True;o=bpy.data.objects.new('c',c);C.objects.link(o);c.materials.append(m);return o
def prism(pts,y0,y1,m,bev=.02):
    b=bmesh.new();f=b.faces.new([b.verts.new((x,y0,z)) for x,z in pts]);e=bmesh.ops.extrude_face_region(b,geom=[f]);bmesh.ops.translate(b,verts=[v for v in e['geom'] if isinstance(v,bmesh.types.BMVert)],vec=(0,y1-y0,0));bmesh.ops.recalc_face_normals(b,faces=b.faces);me=bpy.data.meshes.new('p');b.to_mesh(me);b.free();return add(me,m,bev=bev)
# parete
box(-40,90,WY,WY+.4,-60,30,BLUE,0)
# percorso della biglia
P=[]
def to(*a):P.extend([V((p[0],p[2] if len(p)>2 else 0,p[1])) for p in a])
def fall(x0,z0,x1,z1,n=9):
    for i in range(1,n+1):u=i/n;to((x0+(x1-x0)*u,z0+(z1-z0)*u*u))
rails=[]
def rail(ps,sup=1.5,off=.13,close=False):
    n=len(ps);A=[];B=[]
    for i,p in enumerate(ps):
        t=(ps[min(i+1,n-1)]-ps[max(i-1,0)]).normalized();s=t.cross(V((0,0,1))).normalized();u=s.cross(t);q=p-u*(R*.86+.03);A.append(q+s*off);B.append(q-s*off)
    wire(A,.035,BLK);wire(B,.035,BLK);d=0
    for i in range(1,n):
        d+=(ps[i]-ps[i-1]).length
        if d>sup/2 and (i==1 or True):
            if d>=sup:
                d=0;a,b=(A[i],B[i]);cyl(a,b,.026,BLK,12);w=max(a,b,key=lambda v:v.y)
                if ps[i].y>-.3:cyl(w,(w.x,WY,w.z-.0),.03,BLK,12);cyl((w.x,WY-.04,w.z),(w.x,WY,w.z),.09,BLK,24)
def bez(p0,p1,p2,p3,n=24):
    return [ (V(p0)*(1-u)**3+V(p1)*3*u*(1-u)**2+V(p2)*3*u*u*(1-u)+V(p3)*u**3) for u in (i/n for i in range(n+1))]
xz=lambda x,z,y=0:V((x,y,z))
# 0 parola
box(-7.4,.75,-.55,WY,-.34,0,WHT,.03)
f=bpy.data.curves.new('t','FONT');f.font=bpy.data.fonts.load(__import__('os').getcwd()+'/archivo-wordmark.ttf');f.body='danton';f.size=2.25;f.extrude=.26;f.bevel_depth=.025;f.bevel_resolution=3;f.space_character=.97;f.align_x='RIGHT';o=bpy.data.objects.new('t',f);C.objects.link(o);f.materials.append(BLK);o.rotation_euler=(math.pi/2,0,0);o.location=(-.36,.05,.03)
to((0,R),(.75,R));MARK={}
a=bez(xz(.95,R-.02),xz(2.2,.1),xz(2.4,-1.5),xz(4.9,-1.55),40);P+=a;rail(a[1:])
# 1 pagina web
wx0,wx1,wz0,wz1=5.0,11.6,-6.75,-1.95
def bar(x0,z0,x1,z1,h,m,d0=-.42,d1=.3):
    L=math.hypot(x1-x0,z1-z0);a=math.atan2(z1-z0,x1-x0);cx,cz=(x0+x1)/2,(z0+z1)/2;nx,nz=-math.sin(a),math.cos(a);cx-=nx*h/2;cz-=nz*h/2
    return box(cx-L/2,cx+L/2,d0,d1,cz-h/2,cz+h/2,m,.045,a)
box(wx0,wx1,.28,WY-.02,wz0,wz1,WHT,.09)
box(wx0-.0,wx1,.2,.3,wz1-.5,wz1,BLK,.04)
for i in range(3):ball((wx0+.3+i*.27,.18,wz1-.25),.08,WHT,24)
box(8.9,11.2,.2,.3,-6.35,-4.95,BLUE,.04)     # riquadro immagine
prism([(9.05,-6.25),(9.8,-5.4),(10.25,-5.85),(10.55,-5.55),(11.05,-6.25)],.1,.2,BLK)
for i,w in enumerate((1.9,2.3,1.5)):box(5.4,5.4+w,.24,.3,-5.55-i*.2,-5.47-i*.2,BLK,.01)
fall(4.9,-1.55,5.55,-2.62)
def roll(x0,z0,x1,z1,h,m,n=14):
    a=math.atan2(z1-z0,abs(x1-x0));bar(min(x0,x1),z0 if x0<x1 else z1,max(x0,x1),z1 if x0<x1 else z0,h,m)
    for i in range(n+1):u=i/n;to((x0+(x1-x0)*u,z0+(z1-z0)*u+R))
box(4.55,5.05,-.4,.3,-1.98,-1.83,BLK,.04) if 0 else None
roll(5.4,-2.88,10.5,-3.12,.3,BLK);fall(10.5,-2.88,10.85,-3.66,6)
roll(11.0,-3.92,6.3,-4.16,.3,BLK);fall(6.3,-3.92,5.9,-4.66,6)
roll(5.5,-4.9,8.6,-5.04,.3,BLK);fall(8.6,-4.8,9.0,-5.3,1) if 0 else None
fall(8.6,-4.8,9.3,-7.3,14)
a=bez(xz(9.3,-7.3),xz(9.6,-7.75),xz(10.6,-7.85),xz(12.7,-8.0),24);P+=a;rail(a[2:])
# 2 automazione
bx0,bx1,bz=13.6,20.4,-9.1;hr=.36
box(12.5,14.5,-.62,WY,-9.0-.2,-7.85+.3-.75,BLK,.08) if 0 else None
fall(12.7,-8.0,13.7,bz+R,10)
for i in range(1,31):to((bx0+.1+(bx1-bx0-.1)*i/30,bz+R))
def loop(n=160):
    L=bx1-bx0;H=math.pi*hr;T=2*L+2*H;out=[]
    for i in range(n):
        s=T*i/n
        if s<L:out.append((bx0+s,bz))
        elif s<L+H:a=(s-L)/hr;out.append((bx1+hr*math.sin(a),bz-hr+hr*math.cos(a)))
        elif s<2*L+H:out.append((bx1-(s-L-H),bz-2*hr))
        else:a=(s-2*L-H)/hr;out.append((bx0-hr*math.sin(a),bz-hr-hr*math.cos(a)))
    return out,T
lp,LT=loop();b=bmesh.new()
rv=[[b.verts.new((x,y,z)) for x,z in lp] for y in(-.5,.42)]
for i in range(len(lp)):j=(i+1)%len(lp);b.faces.new((rv[0][i],rv[0][j],rv[1][j],rv[1][i]))
me=bpy.data.meshes.new('belt');b.to_mesh(me);b.free();o=add(me,BLK,smooth=True);k=o.modifiers.new('s','SOLIDIFY');k.thickness=.06;k.offset=-1
ROLL=[]
for i in range(9):
    x=bx0+(bx1-bx0)*i/8;r=hr-.07;ROLL.append(cyl((x,-.44,bz-hr),(x,.4,bz-hr),r if i in(0,8) else .24,STEEL,40))
    cyl((x,-.56,bz-hr),(x,-.43,bz-hr),.07,BLK,20)
box(bx0-.1,bx1+.1,-.56,-.51,bz-hr-.1,bz-hr+.1,WHT,.02)
for x in(bx0+.9,bx1-.9):box(x-.09,x+.09,.4,WY,bz-hr-.09,bz-hr+.09,BLK,.02)
def gear(x,z,r,n,y0,y1,m):
    pt=[]
    for i in range(n):
        for da,rr in((-.30,r-.1),(-.17,r+.1),(.17,r+.1),(.30,r-.1)):a=2*math.pi*(i+da)/n;pt.append((rr*math.cos(a),rr*math.sin(a)))
    b=bmesh.new();out=[b.verts.new((p[0],0,p[1])) for p in pt];ri=r*.42;inn=[b.verts.new((ri*math.cos(2*math.pi*i/len(pt)-.3*2*math.pi/n),0,ri*math.sin(2*math.pi*i/len(pt)-.3*2*math.pi/n))) for i in range(len(pt))]
    for i in range(len(pt)):j=(i+1)%len(pt);b.faces.new((out[i],out[j],inn[j],inn[i]))
    e=bmesh.ops.extrude_face_region(b,geom=list(b.faces));bmesh.ops.translate(b,verts=[v for v in e['geom'] if isinstance(v,bmesh.types.BMVert)],vec=(0,y1-y0,0));bmesh.ops.recalc_face_normals(b,faces=b.faces)
    me=bpy.data.meshes.new('g');b.to_mesh(me);b.free();o=add(me,m,(x,y0,z),bev=.018);cyl((x,y0-.08,z),(x,WY,z),ri*.45,STEEL,40)
    for q in range(3):
        a=q*2*math.pi/3;c=box(-ri,ri,.06,.16,-.09,.09,m,.02);c.parent=o;c.location=(0,(y1-y0)/2,0);c.rotation_euler=(0,a,0)
    return o
g1=(15.9,-7.15,1.05,18);g2=(18.0,-6.75,.98+.1,18);G=[]
import itertools
d=1.05+.72;G.append((gear(15.6,-6.75,1.05,21,.12,.42,BLK),1));G.append((gear(15.6+d*math.cos(-.35),-6.75+d*math.sin(-.35),.72,14.4 and 14,.12,.42,WHT),-21/14));x2=15.6+d*math.cos(-.35);z2=-6.75+d*math.sin(-.35);d2=.72+1.3;G.append((gear(x2+d2*math.cos(.42),z2+d2*math.sin(.42),1.3,26,.12,.42,BLK),21/26))
def env():
    e=box(-.34,.34,-.03,.03,0,.46,WHT,.012);w=wire([V((-.33,-.036,.45)),V((0,-.036,.2)),V((.33,-.036,.45))],.009,BLK);w.parent=e;w.location=(0,0,-.23);return e
ENV=[env() for _ in range(5)]
fall(bx1,bz+R,21.3,-9.55,7)
# 3 AI: spirale
hx,hy,hzt,hzb,hR,NT=24.6,-.95,-10.4,-14.0,1.3,3
a=bez(xz(21.3,-9.55),xz(21.9,-9.95),xz(23.2,hzt+.12,hy-hR),xz(hx,hzt,hy-hR),26)
hel=[xz(hx+hR*math.sin(u),hzt+(hzb-hzt)*u/(2*math.pi*NT),hy-hR*math.cos(u)) for u in (2*math.pi*NT*i/200 for i in range(1,201))]
e=hel[-1];z=bez(e,e+V((1.6,0,-.3)),xz(27.4,-14.55),xz(29.0,-14.75),30)[1:]
P+=a+hel+z;rail(a[1:]+hel+z,1.6)
rng=np.random.default_rng(4);nd=[]
for i in range(34):
    ph=math.acos(1-2*(i+.5)/34);th=i*2.39996;nd.append(V((hx+.78*math.sin(ph)*math.cos(th),hy+.78*math.sin(ph)*math.sin(th),(hzt+hzb)/2-.1+1.85*math.cos(ph))))
nd+=[V((hx,hy,(hzt+hzb)/2-.1+q)) for q in(-1,0,1)]
for i,p in enumerate(nd):
    ball(p,.2 if i>33 else .085+.05*rng.random(),[BLK,WHT,WHT,STEEL][i%4] if i<34 else BLK,28)
    for j in sorted(range(len(nd)),key=lambda j:(nd[j]-p).length)[1:4]:
        if j>i or i>33:cyl(p,nd[j],.012,BLK,8)
cyl((hx,hy,hzb-.9),(hx,hy,hzb+.35),.05,BLK);cyl((hx,hy,hzb-.85),(hx,WY,hzb-.85),.06,BLK);cyl((hx,WY-.05,hzb-.85),(hx,WY,hzb-.85),.2,BLK)
for q in range(NT*2):
    u=2*math.pi*(q/2+.5)+math.pi*0;p=xz(hx+hR*math.sin(u+math.pi/2),hzt+(hzb-hzt)*(u+math.pi/2)/(2*math.pi*NT)-R*.9,hy-hR*math.cos(u+math.pi/2))
    if p.z>hzb-.6:cyl(p,(p.x,WY,p.z),.028,BLK,12)
# 4 plastico
def vol(x0,x1,z0,z1,y0=-1.25,wins=()):
    box(x0,x1,y0,.72,z0,z1,WHT,.02);box(x0-.12,x1+.12,y0-.14,.72,z1-.1,z1,WHT,.015)
    for a,b,c,d in wins:
        box(a,b,y0-.01,y0+.05,c,d,DGL,0)
        n=max(1,round((b-a)/.45))
        for i in range(n+1):x=a+(b-a)*i/n;box(x-.016,x+.016,y0-.045,y0+.01,c,d,BLK,0)
base=-19.1
box(28.3,37.2,-1.9,WY,base-.28,base,WHT,.03)
vol(29.2,31.9,-16.35,-15.1,wins=[(29.5,31.6,-16.2,-15.4)])
vol(29.2,33.7,-17.7,-16.35,wins=[(29.5,30.4,-17.55,-16.65),(30.9,33.4,-17.55,-16.65)])
vol(29.2,35.6,base,-17.7,wins=[(29.6,31.4,base+.05,-18.0),(33.2,35.3,base+.05,-18.0)])
box(31.8,32.5,-1.3,-1.2,base,base+.95,BLK,.01)
for i in range(7):box(35.6+i*.17,35.77+i*.17,-.7,.5,base,base+1.2-i*.17,WHT,.008)
def tree(x,y,h,r):
    cyl((x,y,base),(x,y,base+h),.022,BLK,10);ball((x,y,base+h+r*.6),r,WHT,28)
for t in((28.75,-1.4,.55,.3),(32.9,-1.7,.4,.24),(36.75,-1.45,.62,.33),(30.4,-1.68,.35,.2)):tree(*t)
box(33.9,34.9,-1.05,-.3,-17.7,-17.62,DGL,.01)
fall(29.0,-14.75,29.5,-15.1+R,5)
for i in range(1,10):to((29.5+2.5*i/9,-15.1+R))
fall(32.0,-15.1+R,32.6,-16.35+R,8)
to((32.75,-16.35+R+.14),(32.95,-16.35+R+.12),(33.15,-16.35+R),(33.8,-16.35+R))
fall(33.8,-16.35+R,34.4,-17.7+R,8);to((34.58,-17.7+R+.14),(34.78,-17.7+R+.11),(35.0,-17.7+R),(35.6,-17.7+R))
for i in range(7):x=35.7+i*.17;zz=base+1.2-i*.17+R;to((x,zz+.03),(x+.09,zz-.04))
to((37.1,base+R),(37.3,base+R));fall(37.3,base+R,37.9,-19.75,7)
a=bez(xz(37.9,-19.75),xz(38.4,-20.3),xz(39.6,-20.25),xz(41.0,-20.45),24);P+=a;rail(a[1:])
# 5 ciotola
cx,cy,cz,BR=42.9,-.95,-22.0,1.62   # cz = bordo
pr=[(0,-1.18)]+[(BR*math.sin(a),-1.18*math.cos(a)) for a in np.linspace(.12,math.pi/2,26)]
b=bmesh.new();n=96;rg=[[b.verts.new((r*math.cos(2*math.pi*k/n),r*math.sin(2*math.pi*k/n),z)) for k in range(n)] for r,z in pr[1:]];c0=b.verts.new((0,0,-1.18))
for k in range(n):
    j=(k+1)%n;b.faces.new((c0,rg[0][j],rg[0][k]))
    for u,w in zip(rg,rg[1:]):b.faces.new((u[k],u[j],w[j],w[k]))
bmesh.ops.recalc_face_normals(b,faces=b.faces);me=bpy.data.meshes.new('bowl');b.to_mesh(me);b.free();o=add(me,BLK,(cx,cy,cz),smooth=True);k=o.modifiers.new('s','SOLIDIFY');k.thickness=.09;k.offset=1;k=o.modifiers.new('b','BEVEL');k.width=.03;k.segments=3
box(39.6,49.5,-2.7,WY,cz-1.62,cz-1.25,WHT,.03);cyl((cx,cy,cz-1.26),(cx,cy,cz-1.12),.62,BLK,64,.02)
# biglie: impacchettamento per rilassamento
q=rng.normal(0,.5,(62,3));q[:,2]=np.abs(q[:,2])*1.2
for it in range(2600):
    q[:,2]-=.012*(1-it/3200)
    for _ in range(2):
        D=q[:,None]-q[None];L=np.linalg.norm(D,axis=2)+np.eye(62);ov=np.clip(2*R*1.002-L,0,None);np.fill_diagonal(ov,0);q+=(D/L[...,None]*(ov/2)[...,None]).sum(1)*.7
        e=q/np.array([BR,BR,1.18]);l=np.linalg.norm(e,axis=1);lim=1-R/1.3;m=(l>lim)&(q[:,2]<.0);q[m]*=(lim/l[m])[:,None]
        m2=q[:,2]>=0;rr=np.linalg.norm(q[:,:2],axis=1);m2&=rr>BR-R;q[m2,:2]*=((BR-R)/rr[m2])[:,None]
top=max(q.tolist(),key=lambda p:p[2]-.6*math.hypot(p[0]-.1,p[1]+.3));q=[p for p in q.tolist() if p!=top]
for p in q:ball((cx+p[0],cy+p[1],cz+p[2]),R,RED)
E=V((cx+top[0],cy+top[1],cz+top[2]));s=P[-1]
for i in range(1,15):u=i/14;P.append(V((s.x+(E.x-s.x)*u,s.y+(E.y-s.y)*u,s.z+(E.z-s.z)*u*u)))
# ascissa curvilinea
P=[p for i,p in enumerate(P) if i==0 or (p-P[i-1]).length>1e-5];cum=np.concatenate([[0],np.cumsum([(b-a).length for a,b in zip(P,P[1:])])]);PA=np.array([p[:] for p in P])
at=lambda s:V([float(np.interp(s,cum,PA[:,i])) for i in range(3)])
def sx(x,after=0):  # ascissa della prima volta che la biglia supera x
    i=next(i for i in range(after,len(P)) if P[i].x>=x);return float(cum[i]),i
hi=next(i for i,p in enumerate(P) if p==hel[0]);he=next(i for i,p in enumerate(P) if p==hel[-1])
KT=[0,.12,.55,1.0,1.45,1.62,2.0,2.38,2.62,3.0,3.38,3.6,4.0,4.4,4.6,4.88,5];mid=cum[-1]
iw=next(i for i,p in enumerate(P) if p.x>5.3);ie=next(i for i,p in enumerate(P) if p.z<-7)
KS=[0,.03,cum[iw],(cum[iw]+cum[ie])/2,cum[ie],sx(13.9)[0],sx(17.3)[0],sx(20.6)[0],cum[hi],cum[hi]+(cum[he]-cum[hi])*.68,cum[he],sx(29.4)[0],sx(33.0)[0],sx(36.8)[0],sx(40.8)[0],cum[-1],cum[-1]]
def pchip(xs,ys,x):
    xs=np.array(xs,float);ys=np.array(ys,float);h=np.diff(xs);d=np.diff(ys)/h;m=np.zeros(len(xs))
    for i in range(1,len(xs)-1):
        if d[i-1]*d[i]>0:w1=2*h[i]+h[i-1];w2=h[i]+2*h[i-1];m[i]=(w1+w2)/(w1/d[i-1]+w2/d[i])
    i=int(np.clip(np.searchsorted(xs,x,'right')-1,0,len(h)-1));t=(x-xs[i])/h[i]
    return float((1+2*t)*(1-t)**2*ys[i]+t*(1-t)**2*h[i]*m[i]+t*t*(3-2*t)*ys[i+1]+t*t*(t-1)*h[i]*m[i+1])
B=ball((0,0,0),R,RED,96)
# luce
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.86,.95,1,1);w.node_tree.nodes['Background'].inputs[1].default_value=.42
l=bpy.data.lights.new('sun','SUN');l.energy=3.1;l.angle=.035;l.color=(1,.965,.92);o=bpy.data.objects.new('sun',l);C.objects.link(o);o.rotation_euler=V((.62,.95,-.82)).to_track_quat('-Z','Y').to_euler()
AR=bpy.data.lights.new('soft','AREA');AR.energy=110;AR.size=7;ao=bpy.data.objects.new('soft',AR);C.objects.link(ao)
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);C.objects.link(co);S.camera=co;cam.sensor_width=36;cam.dof.use_dof=True;cam.dof.aperture_fstop=1.6
# inquadrature: T -> centro x,z, altezza inquadrata
CD=dict(T=[0,1,2,3,4,5],x=[-4.1,6.6,15.2,23.0,31.0,41.4],z=[1.45,-4.35,-8.2,-12.2,-17.2,-21.7],h=[6.6,6.3,5.9,6.0,6.4,5.4])
CM=dict(T=[0,1,2,3,4,5],x=[-3.55,8.3,17.0,24.6,32.7,42.9],z=[.6,-4.4,-8.1,-12.3,-17.2,-21.6],h=[11,9.4,8.6,7.2,11.0,6.6])
def pose(T,mob=False):
    p=at(pchip(KT,KS,T));B.location=p;K=CM if mob else CD
    x,z,h=(pchip(K['T'],K[k],T) for k in 'xzh')
    r=S.render;r.resolution_x,r.resolution_y=(720,960) if mob else (1440,810);asp=r.resolution_x/r.resolution_y
    # tra una stazione e l'altra l'inquadratura segue la biglia
    f=math.sin(math.pi*(T-math.floor(T)))**2;x+=(p.x-(0 if mob else 1.2)-x)*f*.75;z+=(p.z-z)*f*.75
    cam.lens=50;dist=h/2/(18/asp/50) if asp>1 else h/2/(18/50);cam.sensor_fit='AUTO'
    co.location=(x-dist*.16,-dist*.965,z+dist*.10);tgt=V((x,0,z));co.rotation_euler=(tgt-co.location).to_track_quat('-Z','Y').to_euler();cam.dof.focus_distance=(p-co.location).length
    ao.location=(x-5,-7,z+6);ao.rotation_euler=(tgt-ao.location).to_track_quat('-Z','Y').to_euler()
    for g,k in G:g.rotation_euler=(0,k*T*4,0)
    for i,e in enumerate(ENV):
        X=p.x-.85*(i+1);on=(1.62<T<2.75) and bx0+.1<X<bx1-.1
        if T>2.3:X=min(X,bx1-.6-.85*i)
        e.hide_render=not(on);e.children[0].hide_render=not(on);e.location=(X,.05,bz+.23);e.rotation_euler=(-.12,0,.12)
    from bpy_extras.object_utils import world_to_camera_view as wc
    bpy.context.view_layer.update();u=wc(S,co,p);return round(u.x,3),round(1-u.y,3)
r=S.render;r.engine='CYCLES';S.cycles.device='CPU';S.cycles.use_denoising=True;S.cycles.max_bounces=4;S.cycles.caustics_reflective=False;S.cycles.caustics_refractive=False;S.cycles.use_adaptive_sampling=True;S.cycles.adaptive_threshold=.06
S.view_settings.view_transform='Standard';S.view_settings.look='None';r.use_persistent_data=True;r.image_settings.file_format='PNG'
def shot(path,T,mob=False,spp=20,pct=100):
    u=pose(T,mob);S.cycles.samples=spp;r.resolution_percentage=pct;r.filepath=path;bpy.ops.render.render(write_still=True);return u
