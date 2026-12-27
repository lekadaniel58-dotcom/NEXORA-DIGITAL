# Marble run

Blender Cycles scene behind the home page opening and the page heroes. Run from this folder with
Python and `pip install bpy` (Blender 5.x):

- `python frames.py` renders the scroll sequence to `r2/` (96 wide, 48 portrait; resumable, coarse to fine).
- `python stills.py` renders the six hero pictures to `st/` (`python stills.py low` for a quick look).

Convert the frames to WebP (quality 82) as `public/run/{d,m}/NNN.webp`; pass the stills to
`scripts/optimize-images.mjs` as `public/images/run/*`. The number of frames is also in `MarbleRun.tsx`.
`archivo-wordmark.ttf` is Archivo (SIL Open Font License) at width 118, weight 800.
