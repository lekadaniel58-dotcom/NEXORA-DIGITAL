/**
 * Draws the marble run: two neighbouring pictures of the empty scene, the marble between them, and
 * the marble's shadow. Each picture comes with a map (red: distance from the wall, green: sunlight),
 * so every pixel knows where it is in the room. The shadow is therefore cast on whatever is really
 * there, never on something already in shade, and anything nearer than the marble covers it.
 * Lengths are in Blender units; the light and the camera angle are those of scripts/marble-run/scene.py.
 */
export const RADIUS = 0.24;
export const ENVELOPES = 5;
export const FORWARD = [0.16, 0.965, -0.1]; // where the camera looks, not normalised

const VERTEX = `#version 300 es
in vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }`;

const FRAGMENT = `#version 300 es
precision highp float;
precision highp int;
uniform sampler2D plate[2], map[2], cut[2];
uniform vec3 place[2];      // picture → canvas: x, y, scale
uniform vec4 mapBox[2];     // x, y, width, height inside the picture; width 0 = no map yet
uniform vec3 eye[2];
uniform vec2 size;          // of the pictures
uniform float focal, height, mixPlates, mixCuts;
uniform vec4 cutBox[2];     // on the canvas
uniform vec2 letterShift[2]; // the envelopes to the left of split do not always keep up with the marble
uniform float split;
uniform vec3 marble;
uniform vec4 envelopes[${ENVELOPES}]; // centre, w = how visible
out vec4 color;

const vec3 F = normalize(vec3(${FORWARD.join()}));          // camera axes
const vec3 X = normalize(cross(F, vec3(0., 0., 1.)));
const vec3 Y = cross(X, F);
const vec3 SUN = normalize(vec3(-.62, -.95, .82));
const vec3 SUNLIGHT = vec3(3., 2.73, 2.48);               // against an ambient light of 1, measured on the wall
const float R = ${RADIUS}, SOFT = .0175;                  // half the sun's angle

float shade(vec3 P) {
  vec3 v = marble - P;
  float t = dot(v, SUN);
  float w = max(t, 0.) * SOFT + .008;
  float lit = t > 0. ? smoothstep(R - w, R + w, length(v - SUN * t)) : 1.;
  for (int i = 0; i < ${ENVELOPES}; i++) {
    vec4 e = envelopes[i];
    float s = (e.y - P.y) / SUN.y;
    if (e.w <= 0. || s <= 0.) continue;
    vec2 d = abs((P + SUN * s - e.xyz).xz) - vec2(.34, .23);
    float soft = s * SOFT + .008;
    lit = min(lit, mix(1., smoothstep(-soft, soft, max(d.x, d.y)), e.w));
  }
  return lit;
}

// rgb: how much light is left at this spot; a: how much of the marble can be seen in front of it
vec4 spot(sampler2D m, vec4 box, vec3 cam, vec3 ray, ivec2 at) {
  if (any(lessThan(at, ivec2(0))) || any(greaterThanEqual(at, ivec2(box.zw)))) return vec4(1.);
  vec2 g = texelFetch(m, at, 0).rg;
  vec3 P = cam + ray * ((g.r * 3.6 - 2.8 - cam.y) / ray.y);
  vec3 v = marble - P;
  vec3 sun = SUNLIGHT * g.g;
  float near = clamp(2. * R * R / dot(v, v) - 1., 0., 1.); // ambient light the marble takes away close to it…
  vec3 light = (1. - .65 * near + vec3(.3, 0., 0.) * near * near + sun * shade(P)) / (1. + sun); // …and red it gives back
  vec3 c = marble - cam;
  vec3 r = normalize(ray);
  float mid = dot(c, r);
  float front = mid - sqrt(max(0., R * R - dot(c, c) + mid * mid));
  return vec4(light, step(front - .03, length(P - cam)));
}

vec4 scene(sampler2D pic, sampler2D m, vec3 to, vec4 box, vec3 cam, vec2 canvas, out float inside) {
  vec2 q = (canvas - to.xy) / to.z;
  inside = step(0., q.x) * step(0., q.y) * step(q.x, size.x) * step(q.y, size.y);
  vec3 c = textureLod(pic, q / size, 0.).rgb;
  vec2 f = q - box.xy - .5;
  if (any(lessThan(f, vec2(-1.))) || any(greaterThan(f, box.zw))) return vec4(c, 1.); // most of the picture: nothing to work out
  vec3 ray = F + (X * (q.x - size.x * .5) - Y * (q.y - size.y * .5)) / focal;
  ivec2 i = ivec2(floor(f));
  f -= vec2(i);
  // Four map pixels, blended after the maths: blending distances would invent surfaces at every edge.
  vec4 s = mix(
    mix(spot(m, box, cam, ray, i), spot(m, box, cam, ray, i + ivec2(1, 0)), f.x),
    mix(spot(m, box, cam, ray, i + ivec2(0, 1)), spot(m, box, cam, ray, i + ivec2(1, 1)), f.x), f.y);
  return vec4(c * pow(s.rgb, vec3(1. / 2.2)), s.a);
}

vec4 cutOut(sampler2D t, vec4 box, vec2 canvas) {
  vec2 q = (canvas - box.xy) / box.zw;
  return q == clamp(q, 0., 1.) ? textureLod(t, q, 0.) : vec4(0.);
}

void main() {
  vec2 canvas = vec2(gl_FragCoord.x, height - gl_FragCoord.y);
  float in0, in1;
  vec4 s = scene(plate[0], map[0], place[0], mapBox[0], eye[0], canvas, in0);
  if (mixPlates > 0. || in0 < 1.) {
    vec4 b = scene(plate[1], map[1], place[1], mapBox[1], eye[1], canvas, in1);
    // Where one picture has already moved out of the frame the other one fills in.
    s = mix(s, b, in0 * in1 > 0. ? mixPlates : in1);
  }
  float letters = step(canvas.x, split);
  vec4 ball = s.a * mix(
    cutOut(cut[0], cutBox[0], canvas - letterShift[0] * letters),
    cutOut(cut[1], cutBox[1], canvas - letterShift[1] * letters), mixCuts);
  color = vec4(s.rgb * (1. - ball.a) + ball.rgb, 1.);
}`;

export type Uniforms = Record<string, number | number[]>;
const VEC3 = new Set(["place", "eye", "marble"]);
const VEC2 = new Set(["size", "letterShift"]);

/** Compiles the shader; `draw` takes the six textures (plates, maps, cut-outs) and the uniforms by name. */
export function createRenderer(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const s = gl.createShader(type) as WebGLShader;
    gl.shaderSource(s, source);
    gl.compileShader(s);
    gl.attachShader(program, s);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null; // the first picture stays
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  const at = new Map<string, WebGLUniformLocation | null>();
  const where = (name: string) => {
    if (!at.has(name)) at.set(name, gl.getUniformLocation(program, name));
    return at.get(name) as WebGLUniformLocation | null;
  };
  ["plate", "map", "cut"].forEach((name, i) => gl.uniform1iv(where(name), [i * 2, i * 2 + 1]));

  return {
    texture(bmp: ImageBitmap) {
      const t = gl.createTexture();
      gl.activeTexture(gl.TEXTURE7); // not one of the six used for drawing
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bmp);
      return t;
    },
    draw(textures: (WebGLTexture | null)[], uniforms: Uniforms) {
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      textures.forEach((t, i) => {
        gl.activeTexture(gl.TEXTURE0 + i);
        gl.bindTexture(gl.TEXTURE_2D, t);
      });
      for (const [name, v] of Object.entries(uniforms)) {
        if (typeof v === "number") gl.uniform1f(where(name), v);
        else if (VEC3.has(name)) gl.uniform3fv(where(name), v);
        else if (VEC2.has(name)) gl.uniform2fv(where(name), v);
        else gl.uniform4fv(where(name), v);
      }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
export type Renderer = NonNullable<ReturnType<typeof createRenderer>>;
