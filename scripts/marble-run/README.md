# Marble run

Blender Cycles scene behind the home page opening and the page heroes. Run from this folder with
Python and `pip install bpy` (Blender 5.x):

- `python frames.py` renders the scroll sequence to `r2/`: 191 + 95 plates without the marble and 381 + 377 small
  cut-outs of it, plus the camera path in `src/components/premium/run-camera.json`. Resumable; hours without a GPU.
- `python stills.py` renders the six hero pictures to `st/` (`python stills.py low` for a quick look).

`node pack.mjs r2` turns that into `public/run`; pass the stills to `scripts/optimize-images.mjs` as
`public/images/run/*`. The number of pictures is set in `frames.py`, `pack.mjs` and `MarbleRun.tsx`.
`archivo-wordmark.ttf` is Archivo (SIL Open Font License) at width 118, weight 800.
