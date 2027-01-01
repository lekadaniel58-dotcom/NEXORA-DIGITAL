> The scroll-driven run was retired from the home page; its stills (`public/images/run`) are still the blog covers. The web player is in the git history (`MarbleRun.tsx`).

# Marble run

Blender Cycles scene behind the home page opening and the page heroes. Run from this folder with
Python and `pip install bpy` (Blender 5.x):

- `python frames.py` renders the scroll sequence to `r2/`: 191 + 136 plates without the marble, a small map for each
  (distance and sunlight), 381 + 377 pictures of the marble alone, plus the camera and marble paths in
  `src/components/premium/run-camera.json`. Resumable; hours without a GPU.
- The site works out the marble's shadow itself (`run-shader.ts`): light, camera angle and envelope positions there
  and in `MarbleRun.tsx` must match `scene.py`.
- `python stills.py` renders the six hero pictures to `st/` (`python stills.py low` for a quick look).

`node pack.mjs r2` turns that into `public/run`; pass the stills to `scripts/optimize-images.mjs` as
`public/images/run/*`. The number of pictures is set in `frames.py`, `pack.mjs` and `MarbleRun.tsx`.
`archivo-wordmark.ttf` is Archivo (SIL Open Font License) at width 118, weight 800.
