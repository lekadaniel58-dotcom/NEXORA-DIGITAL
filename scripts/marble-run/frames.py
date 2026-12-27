"""Renders the scroll sequence to r2/: plates without the marble, maps for its shadow, the marble alone.

{d,m}pNNN.png  whole pictures without marble and envelopes; {d,m}start.png is the first one with them
{d,m}gNNN.png  sunlight on every spot the marble or its shadow can reach around that plate, 0-1
{d,m}yNNN.png  how far that spot is from the camera's side of the room: y from -2.8 to 0.8
{d,m}sNNN.png  marble and envelopes alone, lit and shaded by the scene, on transparent
g, y and s come with a JSON [x0, y0, x1, y1] in pixels, null when out of the picture.
Also writes the camera and marble paths the site needs. Resumable.
"""
exec(open('scene.py').read())
import json, os
from pathlib import Path
from bpy_extras.object_utils import world_to_camera_view as wc

OUT = os.getcwd() + '/r2/'
os.makedirs(OUT, exist_ok=True)
SETS = {'d': (False, 191, 381), 'm': (True, 189, 377)}  # portrait, plates, marbles; also in pack.mjs and MarbleRun.tsx
SUN = V((.62, .95, -.82))
r.image_settings.color_mode = 'RGB'
layer = S.view_layers[0]
sky = w.node_tree.nodes['Background'].inputs[1]
sun = next(o for o in S.objects if o.type == 'LIGHT' and o.data.type == 'SUN')

WHITE = mat('white', 'FFFFFF', 1); WHITE.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value = 0
DEPTH = bpy.data.materials.new('depth'); DEPTH.use_nodes = True
N, L = DEPTH.node_tree.nodes, DEPTH.node_tree.links; N.clear()
geo, xyz, fit01, emit, end = (N.new('ShaderNode' + k) for k in ('NewGeometry', 'SeparateXYZ', 'MapRange', 'Emission', 'OutputMaterial'))
fit01.inputs['From Min'].default_value, fit01.inputs['From Max'].default_value = -2.8, .8
L.new(geo.outputs['Position'], xyz.inputs[0]); L.new(xyz.outputs['Y'], fit01.inputs['Value'])
L.new(fit01.outputs['Result'], emit.inputs['Color']); L.new(emit.outputs[0], end.inputs['Surface'])

def mode(k):
    """p: pictures, g: sunlight, y: distance, s: marble alone"""
    data = k in 'gy'
    layer.material_override = {'g': WHITE, 'y': DEPTH}.get(k)
    sky.default_value = 0 if data else .42; ao.hide_render = data
    sun.data.energy = math.pi if data else 3.1; sun.data.color = (1, 1, 1) if data else (1, .965, .92)
    cam.dof.use_dof = not data; r.dither_intensity = 0 if data else 1
    r.film_transparent = k == 's'; r.image_settings.color_mode = 'RGBA' if k == 's' else 'BW' if data else 'RGB'
    S.view_settings.view_transform = 'Raw' if data else 'Standard'
    S.cycles.max_bounces = 0 if data else 4
    S.cycles.use_denoising = S.cycles.use_adaptive_sampling = k != 'y'
    S.cycles.pixel_filter_type = 'BOX' if k == 'y' else 'BLACKMAN_HARRIS'; S.cycles.filter_width = .01 if k == 'y' else 1.5
    S.cycles.samples = {'p': 20, 'g': 8, 'y': 1, 's': 24}[k]
    for o in S.objects:
        if o.type in ('MESH', 'CURVE', 'FONT') and o is not B and o not in ENV and o.parent not in ENV: o.visible_camera = k != 's'

def pixels(pts, T, mob, g):
    pose(T, mob); bpy.context.view_layer.update(); W, H = r.resolution_x, r.resolution_y
    u = [wc(S, co, p) for p in pts]; fit = lambda v, m: int(min(max(v, 0), m))
    return (fit(min(k.x for k in u) * W - g, W), fit((1 - max(k.y for k in u)) * H - g, H),
            fit(max(k.x for k in u) * W + g, W), fit((1 - min(k.y for k in u)) * H + g, H))

def around(p, by): return [p + V((a * R * by, 0, z * R * by)) for a in (-1, 1) for z in (-1, 1)]

def map_box(T, mob, step):
    """Marble, shadows and envelopes for as long as this plate is in use, in this plate's picture."""
    pts = []
    for k in np.linspace(-1.25, 1.25, 11):
        pose(min(5, max(0, T + k * step)), mob); p = B.location.copy()
        pts += around(p, 1.4) + around(p + SUN * ((WY - p.y) / SUN.y), 1.4)
        for e in ENV:
            if not e.hide_render:
                pts += [V((e.location.x + a, y, e.location.z + z)) for a, z, y in ((-.45, -.35, .05), (-.45, .35, .05), (1, -1.1, WY), (.45, .35, .05))]
    return pixels(pts, T, mob, 8)

def marble_box(T, mob):
    pose(T, mob); pts = around(B.location.copy(), 1.3)
    for e in ENV:
        if not e.hide_render: pts += [V((e.location.x + a, .05, e.location.z + z)) for a in (-.42, .42) for z in (-.3, .3)]
    return pixels(pts, T, mob, 5)

def render(path, T, mob, marble, box=None):
    pose(T, mob); W, H = r.resolution_x, r.resolution_y
    r.use_border = r.use_crop_to_border = box is not None
    if box:
        x0, y0, x1, y1 = box
        if x1 - x0 < 4 or y1 - y0 < 4: return False
        r.border_min_x, r.border_max_x, r.border_min_y, r.border_max_y = x0 / W, x1 / W, 1 - y1 / H, 1 - y0 / H
    B.hide_render = not marble
    if not marble:
        for e in ENV: e.hide_render = e.children[0].hide_render = True
    r.filepath = path; bpy.ops.render.render(write_still=True); return True

def camera_path(mob, n, balls):
    """[where the camera looks at y = 0 (x, z), distance] per step, and the marble's place in the room."""
    at, ball = [], []
    for i in range(n):
        pose(5 * i / (n - 1), mob); dist = -co.location.y / .965
        at += [round(v, 3) for v in (co.location.x + dist * .16, co.location.z - dist * .10, dist)]
    for i in range(balls):
        pose(5 * i / (balls - 1), mob); ball += [round(v, 3) for v in B.location]
    return {'at': at, 'ball': ball}

Path('../../src/components/premium/run-camera.json').write_text(
    json.dumps({'d': camera_path(False, 761, SETS['d'][2]), 'm': camera_path(True, 753, SETS['m'][2])}, separators=(',', ':')))
for k in 'pgys':
    mode(k)
    for n, (mob, plates, balls) in SETS.items():
        if k == 'p' and not os.path.exists(f'{OUT}{n}start.png'): render(f'{OUT}{n}start.png', 0, mob, True)
        count = balls if k == 's' else plates
        for i in range(count):
            if mob and k != 's' and i % 2 and not 96 < i < 178: continue  # as in MarbleRun.tsx
            png, note = (Path(f'{OUT}{n}{k}{i:03d}.{e}') for e in ('png', 'json'))
            if (png if k == 'p' else note).exists(): continue
            T = 5 * i / (count - 1)
            if k == 'p': render(str(png), T, mob, False); continue
            box = marble_box(T, mob) if k == 's' else map_box(T, mob, 5 / (count - 1))
            note.write_text(json.dumps(box if render(str(png), T, mob, k == 's', box) else None))
