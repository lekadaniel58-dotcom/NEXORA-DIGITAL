// The silk scarves of Vela: prints drawn on a canvas, cloth bent and lit in WebGL. No libraries.
(function () {
  var N = 150, VERT = `#version 300 es
precision highp float;
in vec2 uv; uniform float time, hang, aspect, scale; uniform vec2 tilt, shift; out vec2 vUv; out vec3 vN, vP;
vec3 cloth(vec2 q) {
  // flying: a square of silk in the wind
  float t = time;
  vec3 a = vec3(q.x, q.y, 0.);
  a.z = .24 * sin(q.x * 2.6 + q.y * 1.7 - t * 1.5) + .13 * sin(q.x * 1.2 - q.y * 4.3 - t * 1.1 + 1.3) + .055 * sin(q.x * 7.5 + q.y * 3.2 - t * 2.3) + .03 * sin(q.y * 11. - q.x * 4. - t * 2.);
  a.x += .16 * sin(q.y * 2.4 - t * .9) - .05 * sin(q.x * 5.2 + q.y * 3. - t * 1.5); a.y += .13 * sin(q.x * 2.3 + t * .8) * (q.x + 1.2) * .6;
  // hanging from a knot: narrow and deeply folded at the top, open at the bottom
  float d = (1. - q.y) * .5, w = mix(.13, .8, smoothstep(0., 1., pow(d, .75)));
  float fold = mix(.13, .085, d);
  vec3 b = vec3(q.x * w + .035 * sin(q.y * 3. + t * .7) * d, q.y * 1.08 - .14 * q.x * q.x * d + .05 * sin(q.x * 9.) * d, fold * sin(q.x * 11. + d * 2.2 + .25 * sin(t * .8)) + fold * .5 * sin(q.x * 19. - d * 3.));
  return mix(a, b, hang);
}
void main() {
  vec2 q = uv * 2. - 1.; float e = .004;
  vec3 p = cloth(q), n = normalize(cross(cloth(q + vec2(e, 0.)) - p, cloth(q + vec2(0., e)) - p));
  float a = tilt.x, b = tilt.y, r = mix(-.34, 0., hang);
  mat3 R = mat3(cos(a), 0., -sin(a), 0., 1., 0., sin(a), 0., cos(a)) * mat3(1., 0., 0., 0., cos(b), sin(b), 0., -sin(b), cos(b)) * mat3(cos(r), sin(r), 0., -sin(r), cos(r), 0., 0., 0., 1.);
  p = R * p; vN = R * n; vP = p; vUv = uv;
  float z = 4.2 - p.z, f = 3.4 * scale;
  gl_Position = vec4((p.x + shift.x) * f / aspect, (p.y + shift.y) * f, (z - 3.) * .5 * z, z);
}`, FRAG = `#version 300 es
precision highp float;
in vec2 vUv; in vec3 vN, vP; uniform sampler2D print; out vec4 color;
void main() {
  vec3 n = normalize(vN); float back = gl_FrontFacing ? 0. : 1.; if (n.z < 0.) n = -n;
  vec3 v = normalize(vec3(0., 0., 4.2) - vP), l = normalize(vec3(-.55, .75, .75)), h = normalize(l + v);
  vec3 c = pow(texture(print, vUv).rgb, vec3(2.2)); c = mix(c, mix(c, vec3(1.), .12), back);
  float wrap = max(dot(n, l) * .72 + .28, 0.), through = pow(max(dot(-n, l), 0.), 1.) * .3;
  vec3 o = c * (wrap * 1.25 + through + .16);
  o += (c * .6 + .4) * (pow(max(dot(n, h), 0.), 26.) * .34 + pow(max(dot(n, h), 0.), 140.) * .22); // silk: a broad sheen and a thin one
  o += c * pow(1. - max(dot(n, v), 0.), 3.) * .35;
  color = vec4(pow(o / (1. + .18 * o), vec3(1. / 2.2)), 1.);
}`;

  // Prints: [name, draw(context, size, colours)]; c[0] is the ground colour.
  function each(n, f) { for (var i = 0; i < n; i++) f(i); }
  var PRINTS = {
    sole: function (g, s, c) { g.translate(s / 2, s / 2); each(28, function (i) { g.fillStyle = c[1 + (i % 3)]; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, s, (i * Math.PI) / 14, ((i + 0.55) * Math.PI) / 14); g.fill(); }); g.fillStyle = c[0]; disc(g, 0, 0, s * 0.2); g.fillStyle = c[3]; disc(g, 0, 0, s * 0.14); },
    onda: function (g, s, c) { g.lineWidth = s / 17; each(20, function (i) { g.strokeStyle = c[i % 4]; g.beginPath(); for (var x = -20; x <= s + 20; x += 8) g.lineTo(x, (i - 1) * (s / 17.5) + Math.sin((x / s) * 9.4 + i * 0.22) * s * 0.055); g.stroke(); }); },
    scacchi: function (g, s, c) { var n = 9; each(n * n, function (k) { var i = k % n, j = (k / n) | 0; g.fillStyle = (i + j) % 2 ? c[1 + ((i * 2 + j) % 3)] : c[0]; g.fillRect((i * s) / n, (j * s) / n, s / n + 1, s / n + 1); if ((i + j) % 2 === 0 && (i * j) % 3 === 1) { g.fillStyle = c[3]; disc(g, ((i + 0.5) * s) / n, ((j + 0.5) * s) / n, s / 34); } }); },
    regata: function (g, s, c) { var n = 5; each(n * n, function (k) { var x = ((k % n) * s) / n, y = (((k / n) | 0) * s) / n, u = s / n; g.fillStyle = c[1 + (k % 3)]; g.beginPath(); g.moveTo(x + u * 0.46, y + u * 0.08); g.lineTo(x + u * 0.46, y + u * 0.78); g.lineTo(x + u * 0.06, y + u * 0.78); g.fill(); g.fillStyle = c[1 + ((k + 1) % 3)]; g.beginPath(); g.moveTo(x + u * 0.54, y + u * 0.22); g.quadraticCurveTo(x + u, y + u * 0.45, x + u * 0.94, y + u * 0.78); g.lineTo(x + u * 0.54, y + u * 0.78); g.fill(); }); },
    lune: function (g, s, c) { var n = 4; each(n * n, function (k) { var x = ((k % n) + 0.5) * (s / n), y = (((k / n) | 0) + 0.5) * (s / n), r = s / n / 2.25; g.fillStyle = c[1 + (k % 3)]; disc(g, x, y, r); g.fillStyle = k % 2 ? c[0] : c[1 + ((k + 1) % 3)]; disc(g, x + r * 0.36 * (k % 3 ? 1 : -1), y - r * 0.2, r * 0.66); }); },
    scogli: function (g, s, c) { each(64, function (i) { var x = ((i * 0.7549) % 1) * s, y = ((i * 0.5698 + 0.1) % 1) * s, r = s * (0.05 + ((i * 0.27) % 1) * 0.07); g.fillStyle = c[1 + (i % 3)]; g.beginPath(); each(40, function (k) { var a = (k / 40) * 6.283, q = r * (1 + 0.26 * Math.sin(a * 3 + i) + 0.12 * Math.sin(a * 5 - i)); g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }); g.fill(); }); },
    faro: function (g, s, c) { g.translate(s / 2, s / 2); g.rotate(Math.PI / 4); each(15, function (i) { g.fillStyle = c[i % 4]; g.fillRect(-s, (i - 7.5) * s * 0.1, s * 2, s * 0.1 + 1); }); },
    rete: function (g, s, c) { var n = 11; each(n * n, function (k) { var i = k % n, j = (k / n) | 0; g.fillStyle = c[1 + ((i + j) % 3)]; disc(g, (i + 0.5) * (s / n), (j + 0.5) * (s / n), (s / n) * (0.2 + 0.24 * Math.abs(Math.sin(i * 0.6 + j * 0.4)))); }); }
  };
  function disc(g, x, y, r) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  function paint(name, c) {
    var k = document.createElement("canvas"), s = (k.width = k.height = 1024), g = k.getContext("2d");
    g.fillStyle = c[0]; g.fillRect(0, 0, s, s); g.save(); PRINTS[name](g, s, c); g.restore();
    g.lineWidth = s * 0.07; g.strokeStyle = c[1]; g.strokeRect(0, 0, s, s); // hem
    return k;
  }

  /** A cloth renderer on its own canvas, or null without WebGL 2. */
  window.Silk = function (canvas, keep) {
    var gl = canvas.getContext("webgl2", { alpha: true, antialias: true, preserveDrawingBuffer: !!keep });
    if (!gl) return null;
    var p = gl.createProgram();
    [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].forEach(function (x) { var s = gl.createShader(x[0]); gl.shaderSource(s, x[1]); gl.compileShader(s); gl.attachShader(p, s); });
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(p)); return null; }
    gl.useProgram(p);
    var v = [], ix = [];
    for (var j = 0; j <= N; j++) for (var i = 0; i <= N; i++) { v.push(i / N, j / N); if (i < N && j < N) { var a = j * (N + 1) + i; ix.push(a, a + 1, a + N + 1, a + 1, a + N + 2, a + N + 1); } }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW);
    var l = gl.getAttribLocation(p, "uv"); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.DEPTH_TEST); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    var at = {}; ["time", "hang", "aspect", "scale", "tilt", "shift"].forEach(function (n) { at[n] = gl.getUniformLocation(p, n); });
    var cache = {};
    return {
      print: function (name, colours) {
        if (!cache[name]) {
          gl.bindTexture(gl.TEXTURE_2D, (cache[name] = gl.createTexture()));
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, paint(name, colours)); gl.generateMipmap(gl.TEXTURE_2D);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        }
        gl.bindTexture(gl.TEXTURE_2D, cache[name]);
      },
      draw: function (o) {
        var w = canvas.width, h = canvas.height;
        gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.uniform1f(at.time, o.time); gl.uniform1f(at.hang, o.hang || 0); gl.uniform1f(at.aspect, w / h); gl.uniform1f(at.scale, o.scale || 1);
        gl.uniform2f(at.tilt, o.x || 0, o.y || 0); gl.uniform2f(at.shift, o.sx || 0, o.sy || 0);
        gl.drawElements(gl.TRIANGLES, ix.length, gl.UNSIGNED_SHORT, 0);
      }
    };
  };
  window.Silk.paint = paint;
})();
