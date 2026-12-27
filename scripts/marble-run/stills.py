import sys,os
exec(open('scene.py').read().split("if __name__")[0])
L=dict(wordmark=(0,36,-.15),web=(1,39,-.13),automation=(2,40,-.15),ai=(3,42,-.12),architecture=(4,38,-.16),clients=(5,44,-.10))
def clear_left(peg):
    # leave the wall behind the title empty: hide whatever belongs to the previous station
    from bpy_extras.object_utils import world_to_camera_view as wc
    bpy.context.view_layer.update()
    for o in list(S.objects):
        if o.type not in('MESH','CURVE','FONT') or max(o.dimensions)>40:continue
        u=[wc(S,cam_ob,o.matrix_world@V(c)).x for c in o.bound_box]
        if (min(u)+max(u))/2<.45 and max(u)<.72 or max(u)<peg:o.hide_render=True;hidden.append(o)
hidden=[];low=sys.argv[-1]=='low'
_pose=pose
cam_ob=co
for n,(T,lens,sh) in L.items():
    while hidden:hidden.pop().hide_render=False
    _pose(T);cam.lens=lens;cam.shift_x=sh
    if n not in('wordmark','web'):clear_left(.58 if n=='clients' else .47)
    S.cycles.samples=8 if low else 40;r.resolution_x,r.resolution_y=1600,900;r.resolution_percentage=25 if low else 100
    r.filepath=os.getcwd()+f'/st/{n}{"_l" if low else ""}.png';bpy.ops.render.render(write_still=True);print('##',n,flush=True)
