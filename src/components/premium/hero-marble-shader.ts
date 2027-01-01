/**
 * The hero marble, ray traced in one fragment shader (no 3D library).
 * Units: the marble has radius 1 and stands on the floor y = -1; the camera is far away, slightly above.
 * Output is premultiplied: the marble is opaque, its light on the floor is added over the page.
 */
export const VERTEX = `#version 300 es
in vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }`;

export const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uCenter;   // centre of the marble, px from the bottom left
uniform float uRadius;  // px
uniform mat3 uSpin;     // rotation of the glass
uniform vec2 uLight;    // pointer, -1..1
uniform float uLift;    // height above the floor
uniform sampler2D uA, uB; uniform float uMix;
uniform float uScreen;  // 0 until the pictures are ready
uniform float uDay;     // 0 on a black page, 1 on a coloured one
out vec4 color;

const float PITCH = 0.13;
const vec3 RED = vec3(.74, .006, .022);

float box(vec2 q, vec2 half_, float soft) {
  vec2 d = abs(q) - half_;
  return (1. - smoothstep(-soft, soft, d.x)) * (1. - smoothstep(-soft, soft, d.y));
}

/* The studio: a big window of light up left, a cold strip on the right, and a screen in front with the published site. */
vec3 studio(vec3 r, float sharp) {
  vec3 c = vec3(.012, .016, .02) + vec3(.03, .05, .06) * smoothstep(-.1, 1., r.y);
  vec3 key = normalize(vec3(.5 + uLight.x * .22, .86 + uLight.y * .1, .3));
  vec3 kx = normalize(cross(vec3(0, 1, 0), key)), ky = cross(key, kx);
  float kd = dot(r, key);
  if (kd > 0.) c += vec3(1., .985, .96) * 3.4 * box(vec2(dot(r, kx), dot(r, ky)) / kd, vec2(.46, .24), .03 / sharp);
  // strip light, powder blue
  float az = atan(r.x, r.z);
  c += vec3(.69, .87, .945) * 1.3 * box(vec2(az - 2.05 - uLight.x * .12, r.y - .12), vec2(.1, .55), .05 / sharp);
  c += vec3(.69, .87, .945) * .5 * box(vec2(az + 2.2, r.y - .1), vec2(.1, .5), .06 / sharp);
  return c;
}

/* The screen: colour and how much of the glass it hides. Half-angle mapping keeps the page readable on the curve. */
vec4 site(vec3 r) {
  if (r.z < -.6) return vec4(0.);
  vec2 q = r.xy / (1. + r.z) - vec2(-uLight.x * .04, -.1 - uLight.y * .03);
  vec2 s = vec2(.7, .4375);
  vec2 uv = q / s * .5 + .5;
  vec3 t = mix(texture(uA, vec2(uv.x, 1. - uv.y)).rgb, texture(uB, vec2(uv.x, 1. - uv.y)).rgb, uMix);
  return vec4(pow(t, vec3(2.2)) * .8, box(q, s, .006) * uScreen);
}

/* Ribbons of denser and lighter glass twisted around the axis, as in a real marble. */
float ribbon(vec3 p) {
  p = uSpin * p;
  float a = atan(p.z, p.x) + p.y * 2.3 + .5 * sin(p.y * 4. + p.x * 2.);
  float rr = length(p.xz);
  float w = sin(a * 3.) * .5 + .5;
  return smoothstep(.6, 1., w) * smoothstep(.05, .35, rr) * smoothstep(.98, .6, length(p));
}

vec3 glass(vec3 p, vec3 rd, vec3 n) {
  vec3 L = normalize(vec3(.5 + uLight.x * .3, .85, .2));
  vec3 d = refract(rd, n, 1. / 1.45);
  float len = -2. * dot(p, d);
  vec3 sum = vec3(0.); float through = 1.;
  const int N = 16;
  for (int i = 0; i < N; i++) {
    vec3 q = p + d * len * (float(i) + .5) / float(N);
    float k = ribbon(q);
    // light reaches a point after crossing the glass between it and the window
    float b = dot(q, L), path = -b + sqrt(max(b * b - dot(q, q) + 1., 0.));
    vec3 lit = exp(-path * vec3(.75, 3., 2.6));
    vec3 tint = mix(RED, vec3(1., .2, .16), k);
    sum += through * lit * tint * (.035 + .22 * k);
    through *= 1. - (.055 + .2 * k);
  }
  // light focused on the far side, the glow that makes glass read as glass
  vec3 e = p + d * len;
  float focus = pow(max(dot(e, -L), 0.), 5.);
  sum += through * vec3(1., .07, .05) * focus * 2.2;
  return sum * 1.05 + RED * .01;
}

vec3 marble(vec3 p, vec3 rd, float detail) {
  vec3 n = p, r = reflect(rd, n);
  float f = .045 + .955 * pow(1. - max(dot(n, -rd), 0.), 5.);
  vec3 c = glass(p, rd, n) + studio(r, 1.) * (f * .9 + .12);
  if (r.y < -.02) c += vec3(.25, .004, .01) * f * smoothstep(0., -.6, r.y);
  vec4 s = site(r);
  return mix(c, s.rgb + c * .1, s.a * .94 * detail);
}

float hit(vec3 ro, vec3 rd) {
  float b = dot(ro, rd), h = b * b - dot(ro, ro) + 1.;
  return h < 0. ? -1. : -b - sqrt(h);
}

vec3 film(vec3 c) { c = c * (2.51 * c + .03) / (c * (2.43 * c + .59) + .14); return pow(clamp(c, 0., 1.), vec3(1. / 2.2)); }

void main() {
  vec2 uv = (gl_FragCoord.xy - uCenter) / uRadius;
  // parallel rays: the marble stays a perfect circle wherever it stands on the screen
  vec3 fw = vec3(0., -sin(PITCH), -cos(PITCH)), up = vec3(0., cos(PITCH), -sin(PITCH));
  vec3 ro = vec3(uv.x, 0., 0.) + up * uv.y - fw * 6.;
  float d = length(uv), px = 1.5 / uRadius;
  float cover = 1. - smoothstep(1. - px, 1., d);

  vec3 floorC = vec3(0.);
  float shade = 0.;
  if (cover < 1.) {
    float t = (-1. - uLift - ro.y) / fw.y;
    vec3 q = ro + fw * t;
    vec3 rel = vec3(q.x, -1. - uLift, q.z);
    float dist = length(rel.xz);
    // polished black floor: it mirrors the marble, less and less away from the contact point
    vec3 rd = vec3(fw.x, -fw.y, fw.z);
    float h = hit(rel, rd);
    float b = dot(rel, rd), miss = sqrt(max(dot(rel, rel) - b * b, 0.));
    if (h > 0.) floorC += marble(rel + rd * h, rd, .0) * .3 * smoothstep(1., .93, miss) * exp(-max(-uv.y - .9, 0.) * 2.3);
    // red light that crossed the glass, thrown away from the window
    vec2 c = rel.xz - vec2(-.95 - uLight.x * .3, -.25);
    float pool = exp(-dot(c, c) * 1.3) * .2 + exp(-dot(c, c) * 7.) * .45;
    floorC += vec3(.55, .012, .016) * pool / (1. + uLift * 2.5) * step(0., t);
    floorC *= smoothstep(4., 1.2, dist);
    // on a coloured page there is nothing to light up: the marble throws a soft red shadow instead
    vec2 k = rel.xz - vec2(-.3 - uLight.x * .2, -.1);
    shade = (exp(-dot(rel.xz, rel.xz) * 5.) * .5 + exp(-dot(k, k) * 1.5) * .34) / (1. + uLift * 2.) * step(0., t) * uDay;
    floorC = mix(floorC, vec3(.1, .002, .004) * shade, uDay);
  }
  vec3 c = vec3(0.);
  if (cover > 0.) {
    vec2 e = d > .999 ? uv / d * .999 : uv;
    vec3 o = vec3(e.x, 0., 0.) + up * e.y - fw * 6.;
    c = marble(o + fw * hit(o, fw), fw, 1.);
  }
  color = vec4(film(c) * cover + min(film(floorC), vec3(mix(1., shade, uDay))) * (1. - cover), cover + shade * (1. - cover));
}`;

/** Seconds from the fall to standing still. */
export const DROP = 1.7;

/** Height of the marble over the floor t seconds after the start, in radii: one fall, two bounces. */
export function lift(t: number) {
  const g = 14, fall = Math.sqrt((2 * 3.4) / g);
  if (t < fall) return 3.4 - (g * t * t) / 2;
  let at = fall, v = g * fall * 0.36;
  for (let i = 0; i < 2; i++, v *= 0.36) {
    const dur = (2 * v) / g;
    if (t < at + dur) return v * (t - at) - (g * (t - at) ** 2) / 2;
    at += dur;
  }
  return 0;
}
