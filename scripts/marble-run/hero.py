# Home page opening: published sites on the marble's shelf.
# python hero.py [phone] [low]  → hero.png or hero-phone.png here; then convert to public/images/home/*.{avif,webp}.
# Both pictures are wider than the screens they are for, so that their height sets the scale.
import sys,os
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'scene.py')).read()
exec(src.split('# 0 parola')[0]); P.clear()
D=os.path.dirname(os.path.abspath(__file__));SHOTS=D+'/../../public/images/portfolio';mob='phone' in sys.argv;low='low' in sys.argv
def screen(img,cx,z0,w,h,yaw,y,bar=.0,rad=.05):
    e=bpy.data.objects.new('e',None);C.objects.link(e)
    a=box(-w/2-.09,w/2+.09,-.06,.06,0,h+.18,BLK,rad);a.parent=e
    m=bpy.data.materials.new('s');m.use_nodes=True;n=m.node_tree.nodes;L=m.node_tree.links;n.clear()
    t=n.new('ShaderNodeTexImage');t.image=bpy.data.images.load(SHOTS+'/'+img);t.interpolation='Cubic';em=n.new('ShaderNodeEmission');o=n.new('ShaderNodeOutputMaterial');L.new(t.outputs[0],em.inputs[0]);L.new(em.outputs[0],o.inputs[0])
    me=bpy.data.meshes.new('q');me.from_pydata([(-w/2,-.064,.09),(w/2,-.064,.09),(w/2,-.064,.09+h),(-w/2,-.064,.09+h)],[],[(0,1,2,3)]);u=me.uv_layers.new()
    for i,c in enumerate(((0,0),(1,0),(1,1),(0,1))):u.data[i].uv=c
    q=add(me,m);q.parent=e
    e.location=(cx,y,z0);e.rotation_euler=(-.05,0,yaw);return e
if not mob:
    box(-16,17,-1.75,WY,-.34,0,WHT,.03)
    screen('digihouse-cover.webp',-3.55,0,5.0,3.125,.10,.1);screen('digihouse-mobile.webp',-.62,0,.86,1.861,.16,-.75)
    screen('digihouse-colors.webp',2.85,0,5.0,3.125,-.08,.1);screen('digihouse-rooms.webp',5.75,0,.86,1.861,-.10,-.75)
    bp=(6.95,-.7,R);0
    cx,cz,H=.85,2.95,9.2;asp=2.4;res=(2688,1120)
else:
    box(-9,9,-1.75,WY,-.34,0,WHT,.03)
    screen('digihouse-cover.webp',-.05,0,4.3,2.69,.06,.1);screen('digihouse-mobile.webp',1.55,0,.86,1.861,-.12,-.85)
    bp=(-1.75,-1.0,R);cx,cz,H=0,3.2,9.4;asp=.9;res=(1368,1520)
b=ball(bp,R,RED,96)
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.86,.95,1,1);w.node_tree.nodes['Background'].inputs[1].default_value=.42
l=bpy.data.lights.new('sun','SUN');l.energy=3.1;l.angle=.035;l.color=(1,.965,.92);o=bpy.data.objects.new('sun',l);C.objects.link(o);o.rotation_euler=V((.62,.95,-.82)).to_track_quat('-Z','Y').to_euler()
AR=bpy.data.lights.new('soft','AREA');AR.energy=110;AR.size=7;ao=bpy.data.objects.new('soft',AR);C.objects.link(ao);ao.location=(cx-5,-7,cz+6);ao.rotation_euler=(V((cx,0,cz))-ao.location).to_track_quat('-Z','Y').to_euler()
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);C.objects.link(co);S.camera=co;cam.sensor_width=36;cam.lens=60;dist=H/2/(18/asp/60) if asp>1 else H/2/(18/60)
co.location=(cx-dist*.03,-dist,cz+dist*.07);co.rotation_euler=(V((cx,0,cz))-co.location).to_track_quat('-Z','Y').to_euler()
r=S.render;r.engine='CYCLES';S.cycles.device='CPU';S.cycles.use_denoising=True;S.cycles.max_bounces=4;S.cycles.use_adaptive_sampling=True;S.cycles.adaptive_threshold=.05;S.view_settings.view_transform='Standard';S.view_settings.look='None';r.image_settings.file_format='PNG'
r.resolution_x,r.resolution_y=res;r.resolution_percentage=35 if low else 100;S.cycles.samples=8 if low else 48;r.filepath=D+f'/hero{"-phone" if mob else ""}{"-l" if low else ""}.png';bpy.ops.render.render(write_still=True);print('## ok')
