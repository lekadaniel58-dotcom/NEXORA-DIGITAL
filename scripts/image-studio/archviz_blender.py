"""
Path-traced (Cycles) placeholder renders for the Architecture & 3D gallery.
Usage:  python archviz_blender.py <out_dir> <scene> [<scene> ...]   (needs `pip install bpy`)
Scenes: exterior-villa interior-living interior-kitchen exterior-residential exterior-pavilion concept-massing concept-section
Then: node scripts/optimize-images.mjs <mapping.json>  (see the header of that script).
"""
import math
import sys

import bpy
from mathutils import Vector

import os

SCALE = float(os.environ.get("SCALE", "1"))
W, H = int(1600 * SCALE), int(1000 * SCALE)
SAMPLES = int(os.environ.get("SAMPLES", "160"))


# ---------------------------------------------------------------- setup
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.render.engine = "CYCLES"
    s.cycles.device = "CPU"
    s.cycles.samples = SAMPLES
    s.cycles.use_adaptive_sampling = True
    s.cycles.use_denoising = True
    s.cycles.denoiser = "OPENIMAGEDENOISE"
    s.cycles.max_bounces = 8
    s.cycles.glossy_bounces = 4
    s.cycles.transmission_bounces = 8
    s.cycles.sample_clamp_indirect = 8
    s.render.resolution_x, s.render.resolution_y = W, H
    s.render.image_settings.file_format = "PNG"
    s.view_settings.view_transform = "AgX"
    s.view_settings.look = "AgX - Medium High Contrast"
    s.world = bpy.data.worlds.new("World")
    s.world.use_nodes = True
    return s


def node_mat(name, color, rough=0.5, metal=0.0, **kw):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    for k, v in kw.items():
        b.inputs[k].default_value = v
    return m


def textured(name, c1, c2, scale=4.0, rough=0.6, bump=0.15, kind="noise", detail=8.0, stretch=(1, 1, 1)):
    """Principled material whose colour mixes two tones through a procedural texture, plus bump."""
    m = node_mat(name, c1, rough)
    nt, b = m.node_tree, m.node_tree.nodes["Principled BSDF"]
    coord = nt.nodes.new("ShaderNodeTexCoord")
    mapping = nt.nodes.new("ShaderNodeMapping")
    mapping.inputs["Scale"].default_value = stretch
    nt.links.new(coord.outputs["Object"], mapping.inputs["Vector"])
    if kind == "wave":
        tex = nt.nodes.new("ShaderNodeTexWave")
        tex.inputs["Distortion"].default_value = 6
        tex.inputs["Detail"].default_value = 4
        out = tex.outputs["Fac"]
    elif kind == "brick":
        tex = nt.nodes.new("ShaderNodeTexBrick")
        tex.inputs["Color1"].default_value = (*c1, 1)
        tex.inputs["Color2"].default_value = (*c2, 1)
        tex.inputs["Mortar"].default_value = (0.75, 0.73, 0.70, 1)
        tex.inputs["Mortar Size"].default_value = 0.01
        out = tex.outputs["Fac"]
    else:
        tex = nt.nodes.new("ShaderNodeTexNoise")
        tex.inputs["Detail"].default_value = detail
        out = tex.outputs["Fac"]
    tex.inputs["Scale"].default_value = scale
    nt.links.new(mapping.outputs["Vector"], tex.inputs["Vector"])
    if kind == "brick":
        nt.links.new(tex.outputs["Color"], b.inputs["Base Color"])
    else:
        ramp = nt.nodes.new("ShaderNodeValToRGB")
        ramp.color_ramp.elements[0].color = (*c1, 1)
        ramp.color_ramp.elements[1].color = (*c2, 1)
        nt.links.new(out, ramp.inputs["Fac"])
        nt.links.new(ramp.outputs["Color"], b.inputs["Base Color"])
    bm = nt.nodes.new("ShaderNodeBump")
    bm.inputs["Strength"].default_value = bump
    nt.links.new(out, bm.inputs["Height"])
    nt.links.new(bm.outputs["Normal"], b.inputs["Normal"])
    return m


def planks(name, c1, c2, rough=0.35):
    """Wood floor: brick texture as planks, wave texture as grain."""
    m = node_mat(name, c1, rough)
    nt, b = m.node_tree, m.node_tree.nodes["Principled BSDF"]
    coord = nt.nodes.new("ShaderNodeTexCoord")
    brick = nt.nodes.new("ShaderNodeTexBrick")
    brick.inputs["Scale"].default_value = 1.2
    brick.inputs["Mortar Size"].default_value = 0.004
    brick.inputs["Brick Width"].default_value = 1.6
    brick.inputs["Row Height"].default_value = 0.18
    brick.inputs["Color1"].default_value = (*c1, 1)
    brick.inputs["Color2"].default_value = (*c2, 1)
    brick.inputs["Mortar"].default_value = (0.08, 0.05, 0.03, 1)
    grain = nt.nodes.new("ShaderNodeTexWave")
    grain.inputs["Scale"].default_value = 2.5
    grain.inputs["Distortion"].default_value = 8
    grain.inputs["Detail"].default_value = 6
    mapping = nt.nodes.new("ShaderNodeMapping")
    mapping.inputs["Scale"].default_value = (0.3, 6, 1)
    nt.links.new(coord.outputs["Object"], brick.inputs["Vector"])
    nt.links.new(coord.outputs["Object"], mapping.inputs["Vector"])
    nt.links.new(mapping.outputs["Vector"], grain.inputs["Vector"])
    mix = nt.nodes.new("ShaderNodeMix")
    mix.data_type = "RGBA"
    mix.blend_type = "MULTIPLY"
    mix.inputs["Factor"].default_value = 0.25
    nt.links.new(brick.outputs["Color"], mix.inputs[6])
    nt.links.new(grain.outputs["Color"], mix.inputs[7])
    nt.links.new(mix.outputs[2], b.inputs["Base Color"])
    bm = nt.nodes.new("ShaderNodeBump")
    bm.inputs["Strength"].default_value = 0.08
    nt.links.new(brick.outputs["Fac"], bm.inputs["Height"])
    nt.links.new(bm.outputs["Normal"], b.inputs["Normal"])
    return m


def emission(name, color, strength):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.remove(nt.nodes["Principled BSDF"])
    e = nt.nodes.new("ShaderNodeEmission")
    e.inputs["Color"].default_value = (*color, 1)
    e.inputs["Strength"].default_value = strength
    nt.links.new(e.outputs[0], nt.nodes["Material Output"].inputs["Surface"])
    return m


def materials():
    return {
        "plaster": textured("plaster", (0.86, 0.85, 0.82), (0.80, 0.79, 0.76), scale=40, rough=0.85, bump=0.03),
        "white": node_mat("white", (0.82, 0.82, 0.80), 0.6),
        "clay": node_mat("clay", (0.80, 0.79, 0.77), 0.75),
        "concrete": textured("concrete", (0.55, 0.54, 0.51), (0.45, 0.44, 0.42), scale=12, rough=0.9, bump=0.08),
        "travertine": textured("travertine", (0.78, 0.72, 0.62), (0.68, 0.62, 0.52), scale=6, rough=0.55, bump=0.05, kind="wave", stretch=(1, 4, 1)),
        "oak": planks("oak", (0.55, 0.38, 0.22), (0.48, 0.32, 0.18)),
        "timber": textured("timber", (0.42, 0.25, 0.13), (0.30, 0.17, 0.08), scale=3, rough=0.55, bump=0.1, kind="wave", stretch=(0.2, 0.2, 4)),
        "walnut": textured("walnut", (0.22, 0.13, 0.07), (0.15, 0.09, 0.05), scale=3, rough=0.4, bump=0.05, kind="wave", stretch=(4, 0.3, 0.3)),
        "linen": textured("linen", (0.47, 0.45, 0.42), (0.40, 0.38, 0.36), scale=120, rough=0.95, bump=0.2),
        "wool": textured("wool", (0.70, 0.66, 0.60), (0.60, 0.56, 0.50), scale=200, rough=1.0, bump=0.4),
        "marble": textured("marble", (0.88, 0.87, 0.85), (0.55, 0.55, 0.56), scale=2.5, rough=0.15, bump=0.0, kind="wave", stretch=(1, 0.4, 1)),
        "charcoal": node_mat("charcoal", (0.05, 0.05, 0.055), 0.45),
        "steel": node_mat("steel", (0.6, 0.6, 0.62), 0.25, 1.0),
        "black_metal": node_mat("black_metal", (0.02, 0.02, 0.02), 0.35, 1.0),
        "brass": node_mat("brass", (0.80, 0.58, 0.30), 0.2, 1.0),
        "glass": node_mat("glass", (0.95, 0.97, 0.98), 0.0, 0.0, **{"Transmission Weight": 1.0, "IOR": 1.45}),
        "water": node_mat("water", (0.55, 0.78, 0.82), 0.02, 0.0, **{"Transmission Weight": 1.0, "IOR": 1.33}),
        "grass": textured("grass", (0.13, 0.22, 0.06), (0.22, 0.30, 0.09), scale=30, rough=0.9, bump=0.6, detail=12),
        "leaf": textured("leaf", (0.10, 0.20, 0.05), (0.22, 0.32, 0.10), scale=18, rough=0.7, bump=0.8, detail=6),
        "olive": textured("olive", (0.25, 0.30, 0.18), (0.38, 0.42, 0.28), scale=18, rough=0.7, bump=0.8, detail=6),
        "bark": textured("bark", (0.20, 0.15, 0.10), (0.12, 0.09, 0.06), scale=20, rough=0.9, bump=0.5),
        "brick": textured("brick", (0.70, 0.55, 0.42), (0.62, 0.46, 0.34), scale=8, rough=0.85, bump=0.2, kind="brick"),
        "accent": node_mat("accent", (0.05, 0.14, 0.9), 0.4),
        "asphalt": textured("asphalt", (0.10, 0.10, 0.10), (0.16, 0.16, 0.16), scale=60, rough=0.85, bump=0.2),
    }


# ---------------------------------------------------------------- geometry
def box(size, loc, mat, bevel=0.012):
    """size and loc in metres; loc is the centre of the bottom face."""
    sx, sy, sz = size
    bpy.ops.mesh.primitive_cube_add(size=1, location=(loc[0], loc[1], loc[2] + sz / 2))
    o = bpy.context.object
    o.scale = (sx, sy, sz)
    bpy.ops.object.transform_apply(scale=True)
    if bevel:
        mod = o.modifiers.new("bevel", "BEVEL")
        mod.width = min(bevel, min(size) / 3)
        mod.segments = 2
    o.data.materials.append(mat)
    return o


def cushion(size, loc, mat):
    o = box(size, loc, mat, bevel=0.06)
    o.modifiers["bevel"].segments = 4
    bpy.ops.object.shade_smooth()
    return o


def cyl(r, h, loc, mat, verts=32, r2=None):
    bpy.ops.mesh.primitive_cone_add(vertices=verts, radius1=r, radius2=r if r2 is None else r2, depth=h, location=(loc[0], loc[1], loc[2] + h / 2))
    o = bpy.context.object
    bpy.ops.object.shade_smooth()
    o.data.materials.append(mat)
    return o


def blob(r, loc, mat, seed=0):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=5, radius=r, location=loc)
    o = bpy.context.object
    tex = bpy.data.textures.new(f"n{seed}{loc}", "CLOUDS")
    tex.noise_scale = r * 0.25
    d = o.modifiers.new("disp", "DISPLACE")
    d.texture = tex
    d.strength = r * 0.6
    d.texture_coords = "GLOBAL"
    bpy.ops.object.shade_smooth()
    o.data.materials.append(mat)
    return o


def tree(x, y, h, M, kind="leaf", seed=0):
    import random
    rnd = random.Random(seed)
    cyl(h * 0.03, h * 0.6, (x, y, 0), M["bark"], 12, r2=h * 0.018)
    for i in range(3):
        a = rnd.random() * math.tau
        bpy.ops.mesh.primitive_cylinder_add(vertices=8, radius=h * 0.012, depth=h * 0.3, location=(x + math.cos(a) * h * 0.06, y + math.sin(a) * h * 0.06, h * 0.62), rotation=(math.cos(a) * 0.6, math.sin(a) * 0.6, 0))
        bpy.context.object.data.materials.append(M["bark"])
    for i in range(34):
        u, v, w = (rnd.uniform(-1, 1) for _ in range(3))
        if u * u + v * v + w * w > 1:
            continue
        r = h * rnd.uniform(0.07, 0.12)
        blob(r, (x + u * h * 0.26, y + v * h * 0.26, h * (0.72 + w * 0.2)), M[kind], seed * 100 + i)


def shrub(x, y, r, M, kind="leaf"):
    blob(r, (x, y, r * 0.6), M[kind])


def window_wall(width, height, y, M, x0=0.0, mullions=4, frame=None):
    """Glazed wall along X at depth y (glass + thin frames)."""
    frame = frame or M["black_metal"]
    box((width, 0.02, height), (x0, y, 0), M["glass"], bevel=0)
    for i in range(mullions + 1):
        box((0.05, 0.08, height), (x0 - width / 2 + i * width / mullions, y, 0), frame, bevel=0)
    box((width, 0.08, 0.06), (x0, y, height - 0.06), frame, bevel=0)
    box((width, 0.08, 0.04), (x0, y, 0), frame, bevel=0)


# ---------------------------------------------------------------- light & camera
def sky(s, sun_elev, sun_rot, strength=1.0, air=1.0, sun_size=0.6):
    nt = s.world.node_tree
    bg = nt.nodes["Background"]
    sk = nt.nodes.new("ShaderNodeTexSky")
    for t in ("MULTIPLE_SCATTERING", "SINGLE_SCATTERING", "NISHITA"):
        try:
            sk.sky_type = t
            break
        except TypeError:
            continue
    sk.sun_elevation = math.radians(sun_elev)
    sk.sun_rotation = math.radians(sun_rot)
    sk.sun_size = math.radians(sun_size)
    if hasattr(sk, "air_density"):
        sk.air_density = air
    nt.links.new(sk.outputs["Color"], bg.inputs["Color"])
    bg.inputs["Strength"].default_value = strength


def plain_world(s, color, strength):
    bg = s.world.node_tree.nodes["Background"]
    bg.inputs["Color"].default_value = (*color, 1)
    bg.inputs["Strength"].default_value = strength


def sun_lamp(elev, rot, energy=4.0, color=(1, 0.95, 0.88), angle=0.8):
    bpy.ops.object.light_add(type="SUN")
    l = bpy.context.object
    l.data.energy = energy
    l.data.color = color
    l.data.angle = math.radians(angle)
    l.rotation_euler = (math.radians(90 - elev), 0, math.radians(rot))
    return l


def area(loc, size, energy, color=(1, 1, 1), rot=(0, 0, 0)):
    bpy.ops.object.light_add(type="AREA", location=loc, rotation=rot)
    l = bpy.context.object
    l.data.size = size
    l.data.energy = energy
    l.data.color = color
    return l


def camera(loc, target, lens=24, dof=None, ortho=None, shift=(0, 0)):
    bpy.ops.object.camera_add(location=loc)
    c = bpy.context.object
    d = Vector(target) - Vector(loc)
    c.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()
    c.data.lens = lens
    c.data.sensor_width = 36
    c.data.shift_x, c.data.shift_y = shift
    if ortho:
        c.data.type = "ORTHO"
        c.data.ortho_scale = ortho
    if dof:
        c.data.dof.use_dof = True
        c.data.dof.focus_distance = d.length
        c.data.dof.aperture_fstop = dof
    bpy.context.scene.camera = c
    return c


def upright(c):
    """Two-point perspective: level the camera, keep the framing with a vertical lens shift."""
    pitch = c.rotation_euler.x - math.pi / 2
    c.rotation_euler.x = math.pi / 2
    c.data.shift_y = c.data.lens * math.tan(pitch) / c.data.sensor_width


# ---------------------------------------------------------------- scenes
def exterior_villa(s, M):
    sky(s, 9, 215, 1.0)
    sun_lamp(9, 215, 4.5, (1, 0.82, 0.62), 0.6)
    box((120, 120, 0.02), (0, 0, -0.02), M["grass"], 0)
    box((22, 9, 0.12), (1, 6, 0), M["travertine"], 0.005)
    box((12, 4.5, 0.004), (3, 6.6, 0.121), node_mat("pooltile", (0.12, 0.42, 0.5), 0.3), 0)
    box((12, 4.5, 0.03), (3, 6.6, 0.125), M["water"], 0)
    # ground floor volume
    box((16, 9, 0.35), (0, 0, 0.1), M["plaster"])
    box((16, 9, 0.35), (0, 0, 3.3), M["plaster"])
    box((0.4, 9, 3.0), (-7.8, 0, 0.35), M["plaster"])
    box((0.4, 9, 3.0), (7.8, 0, 0.35), M["plaster"])
    box((15.2, 0.3, 3.0), (0, -4.3, 0.35), M["plaster"])
    window_wall(15.2, 2.95, 4.4, M, mullions=6)
    # warm interior hints
    box((14, 7, 0.05), (0, -0.2, 0.36), M["oak"], 0)
    cushion((3, 1, 0.45), (-3, -1.5, 0.4), M["linen"])
    area((0, 0, 3.2), 6, 600, (1, 0.8, 0.6), (math.pi, 0, 0))
    # upper cantilever clad in timber slats
    box((11, 8, 3.2), (3.5, -1.0, 3.65), M["plaster"])
    window_wall(10, 2.6, 3.05, M, x0=3.5, mullions=4)
    for i in range(60):
        box((0.06, 0.12, 3.2), (-1.95 + i * 0.09, 3.1, 3.65), M["timber"], 0.004)
    # garden
    for x, y, h in [(-12, 2, 6), (-14, -4, 7.5), (13, -6, 8), (14, 3, 5.5)]:
        tree(x, y, h, M, "olive", int(x * 10 + y))
    c = camera((-11, 17, 1.6), (2.5, 0, 3.2), lens=24)
    upright(c)


def interior_living(s, M):
    sky(s, 14, 160, 1.0)
    sun_lamp(14, 160, 5, (1, 0.9, 0.78), 0.6)
    Wd, D, Hh = 9, 7, 3.0
    box((Wd, D, 0.1), (0, 0, -0.1), M["oak"], 0)
    box((Wd, D, 0.2), (0, 0, Hh), M["plaster"], 0)
    box((0.2, D, Hh), (-Wd / 2, 0, 0), M["plaster"], 0)
    box((0.2, D, Hh), (Wd / 2, 0, 0), M["plaster"], 0)
    box((Wd, 0.2, Hh), (0, D / 2, 0), M["plaster"], 0)
    window_wall(Wd - 0.2, Hh, -D / 2, M, mullions=3)
    # garden outside
    box((60, 40, 0.02), (0, -24, -0.3), M["grass"], 0)
    for x, y, h in [(-6, -10, 6), (3, -14, 7), (9, -9, 5), (-1, -20, 8)]:
        tree(x, y, h, M, "leaf", int(x + y))
    # rug, sofa, table
    box((4.2, 3, 0.015), (0.3, 0.2, 0), M["wool"], 0.003)
    cushion((3.2, 1.0, 0.42), (0.3, 1.6, 0.02), M["linen"])
    cushion((3.2, 0.25, 0.42), (0.3, 2.0, 0.42), M["linen"])
    cushion((0.25, 1.0, 0.25), (-1.3, 1.6, 0.42), M["linen"])
    cushion((0.25, 1.0, 0.25), (1.9, 1.6, 0.42), M["linen"])
    for i in range(3):
        cushion((0.95, 0.85, 0.16), (-0.75 + i * 1.05, 1.55, 0.42), M["linen"])
    cyl(0.55, 0.36, (0.3, 0.0, 0.0), M["travertine"], 48)
    cyl(0.25, 0.1, (0.25, 0.05, 0.36), M["walnut"], 32)
    # shelving
    box((0.4, 4.5, 2.6), (-4.2, 0.6, 0), M["walnut"], 0.01)
    for i in range(1, 6):
        box((0.36, 4.4, 0.03), (-4.18, 0.6, i * 0.45), M["white"], 0.003)
    for i in range(8):
        box((0.22, 0.04 + 0.02 * (i % 3), 0.25 + 0.04 * (i % 2)), (-4.1, -1.2 + i * 0.35, 0.48), M["linen" if i % 2 else "charcoal"], 0.003)
    # floor lamp and plant
    cyl(0.15, 0.02, (-1.9, 2.4, 0), M["black_metal"])
    cyl(0.012, 1.6, (-1.9, 2.4, 0), M["black_metal"], 8)
    cyl(0.25, 0.25, (-1.9, 2.4, 1.6), node_mat("shade", (0.9, 0.86, 0.78), 0.8), 32, r2=0.15)
    area((-1.9, 2.4, 1.62), 0.2, 15, (1, 0.75, 0.5), (math.pi, 0, 0))
    cyl(0.22, 0.45, (3.4, -2.6, 0), M["concrete"], 32, r2=0.26)
    for i, (dx, dy, dz) in enumerate([(0, 0, 1.3), (0.2, 0.1, 1.0), (-0.15, -0.1, 1.1)]):
        blob(0.4, (3.4 + dx, -2.6 + dy, dz), M["olive"], i)
    cyl(0.03, 1.0, (3.4, -2.6, 0.4), M["bark"], 8)
    c = camera((3.6, 3.2, 1.45), (-1.0, -2.2, 1.1), lens=20)
    upright(c)


def interior_kitchen(s, M):
    sky(s, 18, 230, 1.0)
    sun_lamp(18, 230, 4.5, (1, 0.92, 0.82), 0.6)
    Wd, D, Hh = 10, 7, 3.0
    box((Wd, D, 0.1), (0, 0, -0.1), M["concrete"], 0)
    box((Wd, D, 0.2), (0, 0, Hh), M["plaster"], 0)
    box((0.2, D, Hh), (-Wd / 2, 0, 0), M["plaster"], 0)
    box((Wd, 0.2, Hh), (0, D / 2, 0), M["plaster"], 0)
    box((0.2, D, Hh), (Wd / 2, 0, 0), M["plaster"], 0)
    window_wall(6, 2.4, -D / 2, M, x0=1.5, mullions=3)
    box((Wd, 0.2, 0.6), (0, -D / 2, 2.4), M["plaster"], 0)
    box((3.5, 0.2, 2.4), (-3.25, -D / 2, 0), M["plaster"], 0)
    box((40, 30, 0.02), (0, -20, -0.3), M["grass"], 0)
    for x, y, h in [(-2, -9, 6), (5, -12, 7)]:
        tree(x, y, h, M, "leaf", int(x + y))
    # back run of tall cabinets
    box((7, 0.65, 2.5), (-0.5, 3.1, 0), M["charcoal"], 0.006)
    for i in range(10):
        box((0.004, 0.66, 2.48), (-4 + i * 0.7, 3.1, 0.01), M["black_metal"], 0)
    # island with waterfall marble
    box((3.6, 1.1, 0.88), (0, 0.4, 0), M["charcoal"], 0.006)
    box((3.8, 1.2, 0.05), (0, 0.4, 0.88), M["marble"], 0.004)
    box((0.05, 1.2, 0.88), (-1.9, 0.4, 0), M["marble"], 0.004)
    box((0.05, 1.2, 0.88), (1.9, 0.4, 0), M["marble"], 0.004)
    for i in range(3):
        x = -1.1 + i * 1.1
        cyl(0.2, 0.05, (x, -0.55, 0.72), M["walnut"], 32)
        cyl(0.012, 0.72, (x, -0.55, 0), M["black_metal"], 8)
        cyl(0.17, 0.012, (x, -0.55, 0.3), M["black_metal"], 32, r2=0.17)
        cyl(0.005, 0.95, (x, 0.4, 2.05), M["black_metal"], 6)
        cyl(0.16, 0.22, (x, 0.4, 1.85), M["brass"], 32, r2=0.04)
        area((x, 0.4, 1.84), 0.14, 18, (1, 0.72, 0.45), (math.pi, 0, 0))
    cyl(0.12, 0.25, (1.2, 0.5, 0.93), M["white"], 24, r2=0.09)
    blob(0.18, (1.2, 0.5, 1.28), M["leaf"], 3)
    c = camera((4.2, -2.4, 1.6), (-0.8, 1.6, 1.0), lens=22)
    upright(c)


def exterior_residential(s, M):
    sky(s, 38, 140, 1.0)
    sun_lamp(38, 140, 4.2, (1, 0.96, 0.9), 0.6)
    box((140, 140, 0.02), (0, 0, -0.02), M["asphalt"], 0)
    box((60, 6, 0.15), (0, 9, 0), M["concrete"], 0.01)
    floors, fh = 6, 3.1
    for f in range(floors):
        z = f * fh
        box((24, 12, 0.3), (0, 0, z), M["white"], 0.01)
        for x in range(-11, 12, 3):
            box((0.9, 11.6, fh - 0.3), (x - 0.6, 0, z + 0.3), M["brick"], 0.005)
        box((23.6, 0.05, fh - 0.3), (0, 5.7, z + 0.3), M["glass"], 0)
        if f > 0:
            box((24, 1.8, 0.22), (0, 6.9, z), M["white"], 0.01)
            box((24, 0.03, 1.0), (0, 7.75, z + 0.22), M["glass"], 0)
            for x in range(-10, 12, 4):
                box((0.6, 0.4, 0.4), (x, 7.4, z + 0.22), M["concrete"], 0.02)
                blob(0.32, (x, 7.4, z + 0.8), M["leaf"], f * 10 + x)
    box((24, 12, 0.4), (0, 0, floors * fh), M["white"], 0.01)
    # cafe awnings at street level
    box((23.6, 0.05, 2.8), (0, 5.75, 0.3), M["glass"], 0)
    area((0, 3, 2.8), 10, 400, (1, 0.8, 0.6), (math.pi, 0, 0))
    for i in range(7):
        tree(-15 + i * 5, 10.5, 6 + (i % 3), M, "leaf", i)
    c = camera((-17, 25, 1.7), (2, 2, 8), lens=22)
    upright(c)


def exterior_pavilion(s, M):
    sky(s, 1.5, 250, 0.35, air=1.4)
    sun_lamp(1.5, 250, 1.2, (1, 0.6, 0.35), 2)
    box((120, 120, 0.02), (0, 0, -0.02), M["grass"], 0)
    box((22, 14, 0.5), (0, 0, 0), M["concrete"], 0.01)
    box((26, 17, 0.35), (0, 0, 3.8), M["white"], 0.01)
    for x in (-10, -3.4, 3.4, 10):
        for y in (-6.5, 6.5):
            cyl(0.1, 3.3, (x, y, 0.5), M["steel"], 16)
    window_wall(16, 3.3, 4, M, mullions=8, frame=M["steel"])
    window_wall(16, 3.3, -4, M, mullions=8, frame=M["steel"])
    box((5, 4, 3.3), (-4, 0, 0.5), M["timber"], 0.01)
    box((15, 7.6, 0.02), (1, 0, 0.5), M["oak"], 0)
    for i in range(4):
        area((-6 + i * 4, 0, 3.75), 2.5, 260, (1, 0.72, 0.45), (math.pi, 0, 0))
    cushion((2.4, 0.9, 0.4), (3, 1.5, 0.52), M["linen"])
    box((18, 9, 0.02), (0, 13, 0.08), M["water"], 0)
    box((18.4, 9.4, 0.1), (0, 13, -0.02), M["concrete"], 0)
    box((18, 9, 0.02), (0, 13, -0.5), node_mat("pooldark", (0.02, 0.03, 0.04), 0.4), 0)
    for x, y, h in [(-18, -6, 9), (-15, 4, 7), (17, -8, 10), (20, 2, 8), (-22, 12, 7)]:
        tree(x, y, h, M, "leaf", int(x + y))
    c = camera((20, 30, 1.4), (-1, 0, 2.6), lens=28)
    upright(c)


def concept_massing(s, M):
    plain_world(s, (0.9, 0.9, 0.92), 0.8)
    sun_lamp(48, 120, 3.0, (1, 0.98, 0.95), 3)
    box((90, 90, 0.02), (0, 0, -0.02), M["clay"], 0)
    box((22, 16, 0.6), (0, 0, 0), M["clay"], 0.03)
    for x, y, w, d, h, z in [(-5, -2, 7, 7, 10, 0.6), (4, -3, 6, 6, 18, 0.6), (5, 4.5, 8, 4, 6, 0.6), (-6, -2, 5, 5, 3, 10.6)]:
        box((w, d, h), (x, y, z), M["white"], 0.04)
    box((6.02, 0.05, 18), (4, 0.01, 0.6), M["accent"], 0.01)
    import random
    random.seed(4)
    for i in range(26):
        a = i / 26 * math.tau
        rr = 22 + random.random() * 10
        box((4 + random.random() * 3, 4 + random.random() * 3, 1.5 + random.random() * 5), (math.cos(a) * rr, math.sin(a) * rr, 0), M["clay"], 0.04)
    for i in range(10):
        tree(-12 + i * 2.6, -12, 3, M, "leaf", i)
    camera((48, -48, 46), (0, 0, 4), ortho=66).data.clip_end = 500


def concept_section(s, M):
    plain_world(s, (0.9, 0.9, 0.92), 0.7)
    sun_lamp(40, 210, 3.0, (1, 0.97, 0.92), 3)
    box((70, 70, 0.02), (0, 0, -0.02), M["clay"], 0)
    fh, Wd, D = 3.2, 14, 9
    for f in range(4):
        z = f * fh
        box((Wd, D, 0.3), (0, 0, z), M["white"], 0.005)
        box((Wd - 0.4, D - 0.4, 0.02), (0, 0, z + 0.3), M["oak"], 0)
        box((0.3, D, fh - 0.3), (-Wd / 2, 0, z + 0.3), M["white"], 0.005)
        box((Wd, 0.3, fh - 0.3), (0, D / 2 - 0.15, z + 0.3), M["white"], 0.005)
        box((0.15, D * 0.6, fh - 0.3), (1.0, 1.8, z + 0.3), M["white"], 0.005)
        cushion((2.2, 0.8, 0.4), (-3.5, 2.6, z + 0.32), M["linen"])
        box((1.4, 0.8, 0.72), (-3.5, 0.4, z + 0.32), M["walnut"], 0.01)
        box((1.6, 2.0, 0.45), (4.0, 2.5, z + 0.32), M["wool"], 0.05)
        area((0, 0, z + fh - 0.05), 3, 120, (1, 0.8, 0.6), (math.pi, 0, 0))
    box((Wd, D, 0.35), (0, 0, 4 * fh), M["white"], 0.005)
    for i in range(18):
        box((1.1, 0.28, 0.18), (5.8, -3.6 + i * 0.28, i * 0.178), M["oak"], 0.004)
    tree(-11, 2, 5, M, "leaf", 1)
    tree(10, 6, 4, M, "leaf", 2)
    camera((24, -36, 18), (0, 0, 5.5), ortho=26).data.clip_end = 500


EXPOSURE = {"exterior-villa": -2.2, "exterior-residential": -2.4, "interior-living": -0.8, "interior-kitchen": -0.4, "exterior-pavilion": 0.6, "concept-massing": -0.6, "concept-section": -0.4}

SCENES = {
    "exterior-villa": exterior_villa,
    "interior-living": interior_living,
    "interior-kitchen": interior_kitchen,
    "exterior-residential": exterior_residential,
    "exterior-pavilion": exterior_pavilion,
    "concept-massing": concept_massing,
    "concept-section": concept_section,
}

if __name__ == "__main__":
    out = sys.argv[1]
    for name in sys.argv[2:]:
        s = reset()
        SCENES[name](s, materials())
        s.view_settings.exposure = EXPOSURE.get(name, 0.0)
        s.render.filepath = f"{out}/{name}.png"
        bpy.ops.render.render(write_still=True)
        print("rendered", name, flush=True)
