"""Render Ferroni chapter illustrations. Pass an output directory after --."""
import sys
import hashlib
import json
from math import radians
from pathlib import Path
import subprocess
import tempfile

import bpy
from mathutils import Vector

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
SCENE = ROOT / "design/ferra/blender/heroes/ferroni.blend"
OUT = Path(sys.argv[sys.argv.index("--") + 1])

PARTS = {
    "patterns": ("Standing pattern", "Deep pattern"),
    "scanner": ("Broad", "Deep scanner", "Heavy angled", "Large scanner", "Deep oxide", "Tool retained"),
    "text": ("Recessed text", "Oxide match"),
}


def pose(scene, view):
    for obj in scene.objects:
        if obj.type == "MESH":
            obj.hide_render = not (obj.parent or obj).name.startswith(PARTS[view])
    bpy.context.view_layer.update()


def frame(scene, direction, width, height):
    camera = scene.camera
    basis = Vector(direction).to_track_quat("Z", "Y")
    points = [basis.inverted() @ (o.matrix_world @ v.co)
              for o in scene.objects if o.type == "MESH" and not o.hide_render
              for v in o.data.vertices]
    low = Vector(min(q[i] for q in points) for i in range(3))
    high = Vector(max(q[i] for q in points) for i in range(3))
    extent = high - low
    camera.rotation_euler = basis.to_euler()
    camera.location = basis @ ((low + high) / 2 + Vector((0, 0, 11)))
    camera.data.ortho_scale = max(extent.x, extent.y * width / height) * 1.07


def satin():
    for material in bpy.data.materials:
        if not material.name.startswith("Hero "):
            continue
        tree = material.node_tree
        shader = tree.nodes["Principled BSDF"]
        for socket in shader.inputs:
            for link in list(socket.links):
                tree.links.remove(link)
        if "oxide" in material.name:
            color, metal, roughness = (.44, .103, .029), .55, .28
        elif "steel" in material.name:
            color, metal, roughness = (.55, .50, .44), .72, .31
        else:
            color, metal, roughness = (.045, .036, .029), .36, .37
        shader.inputs["Base Color"].default_value = (*color, 1)
        shader.inputs["Metallic"].default_value = metal
        shader.inputs["Roughness"].default_value = roughness


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def shot(view, direction, width, height, compose=pose, source="design/ferra/blender/ferroni_details.py"):
    bpy.ops.wm.open_mainfile(filepath=str(SCENE), load_ui=False)
    scene = bpy.context.scene
    scene.view_settings.exposure = -1.05
    satin()
    compose(scene, view)
    frame(scene, direction, width, height)
    scene.render.resolution_x = width
    scene.render.resolution_y = height
    scene.render.resolution_percentage = 100
    scene.render.film_transparent = True
    scene.cycles.samples = 48
    scene.cycles.use_denoising = True
    path = OUT / f"ferroni-{view}.webp"
    with tempfile.TemporaryDirectory() as tmp:
        scene.render.filepath = tmp + "/still.png"
        bpy.ops.render.render(write_still=True)
        subprocess.run(["cwebp", "-quiet", "-q", "95", scene.render.filepath,
                        "-o", str(path)], check=True)
    metadata = dict(scene=SCENE.relative_to(ROOT).as_posix(), sceneSha256=digest(SCENE),
                    source=source, product="ferroni", view=view, direction=direction,
                    geometry=f"{width}x{height}", sha256=digest(path),
                    generator=f"Blender {bpy.app.version_string}, Cycles, {scene.cycles.samples} samples")
    path.with_suffix(".webp.json").write_text(json.dumps(metadata, indent=2) + "\n")


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    shot("patterns", (6, -9, 6), 1250, 1000)
    shot("scanner", (-6, -8, 10), 1400, 1100)
    shot("text", (0, -4, 10), 2200, 360)
