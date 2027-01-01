// The Orbit speaker, drawn by one fragment shader: a perforated sphere that opens, a metal ring that turns.
window.Orbit3D = function (canvas) {
  var gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" });
  if (!gl) return null;
  var F = `#version 300 es
precision highp float;
uniform vec2 res, off; uniform float yaw, tilt, spin, open, zoom, aa, level; uniform vec3 bg, body, metal; out vec4 color;
mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
float seg(vec2 p, vec2 a, vec2 b) { vec2 q = p - a, d = b - a; return length(q - d * clamp(dot(q, d) / dot(d, d), 0., 1.)); }
float box(vec2 p, vec2 b) { vec2 d = abs(p) - b; return length(max(d, 0.)) + min(max(d.x, d.y), 0.); }
vec3 ringSpace(vec3 p) { p.yz = rot(tilt) * p.yz; p.xz = rot(spin) * p.xz; return p; }
vec2 add(vec2 a, vec2 b) { return a.x < b.x ? a : b; }
vec2 map(vec3 p) {
  p.xz = rot(yaw) * p.xz; p.yz = rot(-.1) * p.yz;
  vec3 u = p - vec3(0, open, 0), l = p + vec3(0, open, 0);
  vec2 r = vec2(min(max(abs(length(u) - .965) - .035, .007 - u.y), max(abs(length(l) - .965) - .035, l.y + .007)), 1.);
  if (open > .01) {
    vec2 c = vec2(length(p.xz), p.y);
    r = add(r, vec2(box(c - vec2(0, -.38), vec2(.44, .13)) - .03, 2.));
    r = add(r, vec2(box(c - vec2(0, -.1), vec2(.25 + .012 * sin(c.y * 130.), .17)), 3.));
    r = add(r, vec2(seg(c, vec2(.26, .04), vec2(.66, .3)) - .016, 4.));
    r = add(r, vec2(length(c - vec2(.72, .3)) - .05, 5.));
    r = add(r, vec2(max(abs(length(c - vec2(0, -.02)) - .27) - .012, .05 - c.y), 2.));
    r = add(r, vec2(box(c - vec2(.84, .285), vec2(.075, .012)) - .008, 2.));
  } else r = add(r, vec2(length(p) - .94, 5.));
  vec3 q = ringSpace(p);
  float ring = box(vec2(length(q.xz) - 1.3, q.y), vec2(.02, .075)) - .022;
  ring = max(ring, .04 - length(q - vec3(0, 0, 1.36)));
  vec3 h = p; h.yz = rot(tilt) * h.yz; h.x = abs(h.x);
  ring = min(ring, max(length(h.yz) - .035, abs(h.x - 1.12) - .17));
  return add(r, vec2(ring, 2.5));
}
vec3 normal(vec3 p) { vec2 e = vec2(.0007, -.0007); return normalize(e.xyy * map(p + e.xyy).x + e.yyx * map(p + e.yyx).x + e.yxy * map(p + e.yxy).x + e.xxx * map(p + e.xxx).x); }
float panel(vec3 d, vec3 c, vec3 x, vec2 s, float soft) { float z = dot(d, c); if (z <= 0.) return 0.; vec3 q = d / z - c; vec3 y = cross(c, x); vec2 a = abs(vec2(dot(q, x), dot(q, y))) - s; return smoothstep(soft, -soft, max(a.x, a.y)); }
vec3 env(vec3 d) { // studio: soft boxes around a coloured room
  vec3 o = bg * (.28 + .5 * smoothstep(-.6, .9, d.y));
  o += 2.9 * panel(d, normalize(vec3(-.55, .85, .35)), normalize(vec3(.85, .55, 0)), vec2(.75, .5), .12);
  o += 1.7 * panel(d, normalize(vec3(.95, .12, .3)), vec3(0, 1, 0), vec2(1.3, .17), .06);
  o += 1.1 * panel(d, normalize(vec3(-.95, -.05, -.1)), vec3(0, 1, 0), vec2(1., .12), .06);
  return o;
}
vec2 march(vec3 o, vec3 d, float t, float far, int n) { for (int i = 0; i < n; i++) { vec2 h = map(o + d * t); if (h.x < .0006 * t) return vec2(t, h.y); t += h.x * .9; if (t > far) break; } return vec2(-1); }
float shadow(vec3 o, vec3 d) { float t = .03, r = 1.; for (int i = 0; i < 26; i++) { float h = map(o + d * t).x; r = min(r, 9. * h / t); t += clamp(h, .03, .25); if (r < .01 || t > 3.2) break; } return clamp(r, 0., 1.); }
vec3 shade(vec2 f) {
  vec2 s = (f - .5 * res) / min(res.y, res.x * 1.15) - off;
  vec3 o = vec3(0, .5, 7.2), d = normalize(vec3(s.x, s.y - .07, -2.15 * zoom));
  vec3 back = bg * (1.14 - .42 * length((f - .5 * res) / res));
  float g = (-1.62 - open - o.y) / d.y; if (g > 0.) { vec3 q = o + d * g; back *= 1. - .5 * exp(-dot(q.xz, q.xz) * .75) * (1. - .5 * open); }
  float R = 1.45 + open, b = dot(o, d), c = dot(o, o) - R * R, k = b * b - c; if (k < 0.) return back;
  vec2 h = march(o, d, -b - sqrt(k), -b + sqrt(k), 110); if (h.x < 0.) return back;
  vec3 p = o + d * h.x, n = normal(p), l = normalize(vec3(-.5, .85, .55)), a = body; float gloss = .05, rough = .35, hole = 0.;
  vec3 w = p; w.xz = rot(yaw) * w.xz; w.yz = rot(-.1) * w.yz;
  if (h.y < 1.5) {
    vec3 u = w - vec3(0, sign(w.y) * open, 0);
    if (length(u) > .985) { // perforated steel: staggered rows of holes
      vec3 m = normalize(u); float st = .062, th = acos(clamp(m.y, -1., 1.)), row = floor(th / st), tc = (row + .5) * st, cnt = max(floor(6.2832 * sin(tc) / (st * 1.08)), 1.);
      float ph = atan(m.z, m.x) / 6.2832 + .5 + mod(row, 2.) * .5 / cnt, e = (fract(ph * cnt) - .5) / cnt * 6.2832 * sin(tc), r = length(vec2(e, th - tc));
      float px = 1.6 * h.x / (2.15 * zoom * min(res.y, res.x * 1.15)) / max(dot(n, -d), .2);
      hole = smoothstep(.0205 + px, .0205 - px, r) * step(abs(w.y) - open, .93) * step(.045, abs(u.y));
    } else a = body * .35;
  } else if (h.y < 2.8) { a = metal; gloss = .85; rough = 0.; if (h.y > 2.2) { vec3 q = ringSpace(w); float e = atan(q.z, q.x); if (length(q.xz) > 1.335) n = normalize(n + .16 * sin(e * 260.) * normalize(vec3(-d.z, 0., d.x))); } }
  else if (h.y < 3.5) { a = vec3(.72, .3, .12); gloss = .4; }
  else if (h.y < 4.5) { a = vec3(.05); gloss = .06; }
  else { a = vec3(.022); gloss = .05; }
  float sh = shadow(p + n * .004, l), ao = clamp(map(p + n * .12).x / .12, 0., 1.) * .6 + .4, fr = pow(1. - max(dot(n, -d), 0.), 5.);
  vec3 dif = a * (1. - gloss) * (max(dot(n, l), 0.) * sh * 1.5 + env(n) * .42 * ao);
  vec3 rf = reflect(d, n), sp = env(rf) * mix(vec3(1), a, step(.3, gloss)) * (gloss + (1. - gloss) * fr * .5) * mix(ao, 1., .3) * mix(1., sh * .5 + .5, .6);
  float hi = pow(max(dot(normalize(l - d), n), 0.), 60.) * sh * (1. - step(.3, gloss)) * .28;
  vec3 col = dif + sp + hi; col *= 1. - .86 * hole;
  if (h.y < 1.5) col += metal * hole * level * .28 * exp(-4. * abs(w.y));
  return col;
}
void main() {
  vec3 c = vec3(0); int n = int(aa);
  for (int i = 0; i < n * n; i++) { vec3 q = shade(gl_FragCoord.xy + (vec2(i % n, i / n) + .5) / aa - .5); c += pow(q / (1. + .14 * q), vec3(1. / 2.2)); }
  color = vec4(c / (aa * aa) + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9, 78.2))) * 43758.5) - .5) / 255., 1.);
}`;
  var p = gl.createProgram();
  [[gl.VERTEX_SHADER, "#version 300 es\nvoid main(){gl_Position=vec4(vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.,0,1);}"], [gl.FRAGMENT_SHADER, F]].forEach(function (x) { var s = gl.createShader(x[0]); gl.shaderSource(s, x[1]); gl.compileShader(s); gl.attachShader(p, s); });
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(p), p); return null; }
  gl.useProgram(p); gl.bindVertexArray(gl.createVertexArray());
  var at = {};
  return function (o) { // o: every uniform by name, number or array
    gl.viewport(0, 0, canvas.width, canvas.height); o.res = [canvas.width, canvas.height];
    Object.keys(o).forEach(function (k) { var l = k in at ? at[k] : (at[k] = gl.getUniformLocation(p, k)), v = o[k]; if (typeof v === "number") gl.uniform1f(l, v); else gl["uniform" + v.length + "fv"](l, v); });
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
};
