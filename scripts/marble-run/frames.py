"""Renders the scroll sequence to r2/: plates without the marble, dense cut-outs of the marble.

{d,m}pNNN.png  whole pictures without marble and envelopes; {d,m}start.png is the first one with them
{d,m}bNNN.*    the area around the marble and its shadow: PNG, and JSON [x0, y0, x1, y1] in pixels
Also writes the camera path the site needs to line them up. Resumable.
"""
exec(open('scene.py').read())
import json, os
from pathlib import Path
from bpy_extras.object_utils import world_to_camera_view as wc

OUT = os.getcwd() + '/r2/'
os.makedirs(OUT, exist_ok=True)
SETS = {'d': (False, 191, 381), 'm': (True, 95, 377)}  # portrait, plates, cut-outs; also in pack.mjs and MarbleRun.tsx
SUN = V((.62, .95, -.82))
r.image_settings.color_mode = 'RGB'

def box_of(T, mob):
    """Pixels covered by the marble, its shadow on the wall and the envelopes."""
    pose(T, mob); W, H = r.resolution_x, r.resolution_y
    p = B.location.copy(); q = p + SUN * ((WY - p.y) / SUN.y)
    pts = [c + V((a * R * 1.25, 0, z * R * 1.25)) for c in (p, q) for a in (-1, 1) for z in (-1, 1)]
    for e in ENV:
        if not e.hide_render:
            pts += [V((e.location.x + a, .05, e.location.z + z)) for a in (-.45, .75) for z in (-.35, .35)]
    u = [wc(S, co, k) for k in pts]; g = 22
    fit = lambda v, m: int(min(max(v, 0), m))
    return (fit(min(k.x for k in u) * W - g, W), fit((1 - max(k.y for k in u)) * H - g, H),
            fit(max(k.x for k in u) * W + g + 1, W), fit((1 - min(k.y for k in u)) * H + g + 1, H))

def render(path, T, mob, marble, box=None):
    pose(T, mob); W, H = r.resolution_x, r.resolution_y
    r.use_border = r.use_crop_to_border = box is not None
    if box:
        x0, y0, x1, y1 = box
        r.border_min_x, r.border_max_x, r.border_min_y, r.border_max_y = x0 / W, x1 / W, 1 - y1 / H, 1 - y0 / H
    B.hide_render = not marble
    if not marble:
        for e in ENV: e.hide_render = e.children[0].hide_render = True
    r.filepath = path; S.cycles.samples = 20; bpy.ops.render.render(write_still=True)

def camera_path(mob, n, balls):
    """[where the camera looks on the wall (x, z), distance] per step, the wall-to-picture scale,
    and the marble's position in each cut-out's picture, in pixels."""
    at, m, ball = [], [], []
    for i in range(n):
        pose(5 * i / (n - 1), mob); bpy.context.view_layer.update()
        dist = -co.location.y / .965; x, z = co.location.x + dist * .16, co.location.z - dist * .10
        f = lambda dx, dz: (lambda u: (u.x, 1 - u.y))(wc(S, co, V((x + dx, 0, z + dz))))
        c, a, b = f(0, 0), f(.5, 0), f(0, .5)
        m.append([(a[0] - c[0]) * 2 * dist, (b[1] - c[1]) * 2 * dist, (a[1] - c[1]) * 2 * dist, (b[0] - c[0]) * 2 * dist])
        at += [round(v, 3) for v in (x, z, dist)]
    for i in range(balls):
        pose(5 * i / (balls - 1), mob); bpy.context.view_layer.update(); u = wc(S, co, B.location)
        ball += [round(u.x * r.resolution_x, 1), round((1 - u.y) * r.resolution_y, 1)]
    return {'m': [round(float(v), 4) for v in np.mean(m, axis=0)], 'at': at, 'ball': ball}

Path('../../src/components/premium/run-camera.json').write_text(
    json.dumps({'d': camera_path(False, 381, SETS['d'][2]), 'm': camera_path(True, 189, SETS['m'][2])}, separators=(',', ':')))
for n, (mob, plates, balls) in SETS.items():
    if not os.path.exists(f'{OUT}{n}start.png'): render(f'{OUT}{n}start.png', 0, mob, True)
    for i in range(balls):
        f = Path(f'{OUT}{n}b{i:03d}.json')
        if f.exists(): continue
        T = 5 * i / (balls - 1); box = box_of(T, mob)
        render(str(f.with_suffix('.png')), T, mob, True, box); f.write_text(json.dumps(box))
    for i in range(plates):
        f = f'{OUT}{n}p{i:03d}.png'
        if not os.path.exists(f): render(f, 5 * i / (plates - 1), mob, False)
