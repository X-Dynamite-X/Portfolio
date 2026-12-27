/* =====================================================================
 *  The film. One cloud of lights takes six shapes as the page scrolls:
 *  city > two databases > security wall > floor > shop > 48-hour clock.
 *  Colour carries meaning: amber = people, blue = data, red = threats.
 * ===================================================================== */
(() => {
  "use strict";

  const film = document.getElementById("film");
  const stage = document.getElementById("stage");
  const canvas = document.getElementById("canvas");
  const screen = document.getElementById("screen");
  const scenes = [...document.querySelectorAll("[data-scene]")];
  const LAST = scenes.length - 1 + 0.55; // story length, in scenes
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const ramp = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const mix = (a, b, t) => a + (b - a) * t;

  /* ---------------------------- Shapes ---------------------------- */
  // Each light is x, y, z, code. code = behaviour * 10 + colour.
  const STILL = 0, RUN_X = 1, RUN_Z = 2, PASS = 3, BLOCK = 4, SPIN = 5, ARC = 6, TICK = 7, WAVE = 8;
  const AMBER = 0, BONE = 1, BLUE = 2, RED = 3;
  const COUNT = innerWidth < 800 ? 13000 : 26000;

  let seedState = 7;
  const rnd = () => { // small seeded generator, so the city is the same on every visit
    seedState = (seedState + 0x6d2b79f5) | 0;
    let t = Math.imul(seedState ^ (seedState >>> 15), 1 | seedState);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const span = (a, b) => a + rnd() * (b - a);
  const snap = (x, step) => Math.round(x / step) * step;
  const cellNoise = (x, z) => { const n = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return n - Math.floor(n); };

  const city = () => {
    const pitch = 3, half = 1.05;
    const bx = Math.round(span(-8.5, 8.5)), bz = Math.round(span(-9.5, 2.5));
    if (rnd() < 0.16) {
      const lane = (rnd() < 0.5 ? -1 : 1) * 0.16;
      return rnd() < 0.4
        ? [span(-39, 39), 0.05, (bz + 0.5) * pitch + lane, RUN_X * 10 + (lane > 0 ? AMBER : BONE)]
        : [(bx + 0.5) * pitch + lane, 0.05, span(-45, 15), RUN_Z * 10 + (lane > 0 ? AMBER : BONE)];
    }
    const h = 1 + cellNoise(bx, bz) ** 2 * 9 * Math.exp(-((bx * bx) / 45 + ((bz + 5) ** 2) / 30)) + cellNoise(bz, bx) * 1.4;
    const y = snap(span(0.2, h), 0.3), e = snap(span(-half, half), 0.3), face = rnd();
    const x = face < 0.6 ? e : (bx > 0 ? -half : half), z = face < 0.6 ? half : e;
    return [bx * pitch + x, y, bz * pitch + z, STILL * 10 + (cellNoise(bx + y, bz + e) > 0.8 ? BONE : AMBER)];
  };

  const databases = () => {
    const pick = rnd();
    if (pick < 0.12) return [0, span(-1.6, 1.6), 0, ARC * 10 + BLUE];
    const side = pick < 0.56 ? -1 : 1, r = 1.55, a = rnd() * Math.PI * 2;
    const tier = Math.floor(rnd() * 4) * 1.05 - 1.95, where = rnd();
    const rad = where < 0.72 ? r : r * Math.sqrt(rnd());
    const y = where < 0.72 ? tier + snap(span(0, 0.72), 0.12) : tier + 0.72;
    return [side * 2.35 + Math.cos(a) * rad, y, Math.sin(a) * rad, SPIN * 10 + (side < 0 ? AMBER : BLUE)];
  };

  const wall = () => {
    const pick = rnd();
    if (pick < 0.4) return [span(-0.06, 0.06), snap(span(-2.7, 2.7), 0.18), snap(span(-3.6, 3.6), 0.18), STILL * 10 + BONE];
    const y = span(-2.4, 2.4), z = span(-3.3, 3.3);
    return pick < 0.8 ? [0, y, z, PASS * 10 + AMBER] : [0, y, z, BLOCK * 10 + RED];
  };

  const floor = () => [snap(span(-16, 16), 0.32), -2.7, snap(span(-22, 7), 0.32), WAVE * 10 + (rnd() < 0.12 ? AMBER : BLUE)];

  const box = (cx, cy, w, h, color) => {
    const t = rnd() * 2 * (w + h);
    const j = span(-0.018, 0.018);
    if (t < w) return [cx - w / 2 + t, cy - h / 2 + j, j, color];
    if (t < 2 * w) return [cx - w / 2 + t - w, cy + h / 2 + j, j, color];
    if (t < 2 * w + h) return [cx - w / 2 + j, cy - h / 2 + t - 2 * w, j, color];
    return [cx + w / 2 + j, cy - h / 2 + t - 2 * w - h, j, color];
  };
  const fill = (cx, cy, w, h, color) => [snap(cx + span(-w / 2, w / 2), 0.075), snap(cy + span(-h / 2, h / 2), 0.075), 0, color];

  const shop = () => {
    const pick = rnd();
    if (pick < 0.17) return box(-1.3, 1.05, 4.7, 3.1, BONE);
    if (pick < 0.2) return [span(-3.65, 1.05), 2.15, 0, BONE];
    if (pick < 0.5) {
      const i = Math.floor(rnd() * 8);
      return fill(-2.98 + (i % 4) * 1.12, 1.35 - Math.floor(i / 4) * 1.18, 0.8, 0.8, i % 3 === 1 ? AMBER : BLUE);
    }
    if (pick < 0.62) return box(2.75, 0.75, 1.5, 3, BONE);
    if (pick < 0.75) {
      const i = Math.floor(rnd() * 6);
      return fill(2.45 + (i % 2) * 0.6, 1.6 - Math.floor(i / 2) * 0.82, 0.44, 0.56, i % 3 === 1 ? AMBER : BLUE);
    }
    if (pick < 0.86) return [rnd() < 0.5 ? 1 : 2, span(-0.12, 0.12), span(-0.1, 0.1), ARC * 10 + AMBER];
    const tier = Math.floor(rnd() * 3);
    return box(0.6, -2.1 - tier * 0.36, 2.3, 0.24, BLUE);
  };

  const clock = () => {
    if (rnd() < 0.7) {
      const i = Math.floor(rnd() * 48), a = (i / 48) * Math.PI * 2, long = i % 12 === 0;
      const r = span(long ? 2.1 : 2.35, 2.95), off = span(-0.035, 0.035);
      return [Math.sin(a) * r + Math.cos(a) * off, Math.cos(a) * r - Math.sin(a) * off, 0, TICK * 10 + AMBER];
    }
    const a = rnd() * Math.PI * 2, r = 3.2 + rnd() ** 3 * 1.6;
    return [Math.sin(a) * r, Math.cos(a) * r, span(-0.5, 0.5), STILL * 10 + BLUE];
  };

  const SHAPES = [city, databases, wall, floor, shop, clock];

  // Camera per scene: [start eye, end eye, target], and how far the picture sits from centre.
  const SHOTS = [
    { from: [-5, 5.6, 17], to: [1, 8, 12], look: [0, 2.4, -10], side: 0, up: 0.26 },
    { from: [-2, 3, 15], to: [2, 1.8, 13.6], look: [0, -0.1, 0], side: 0.42, up: 0 },
    { from: [-7, 2.4, 12], to: [-4, 1.6, 12], look: [0, 0, 0], side: -0.42, up: 0 },
    { from: [0, 1.4, 12], to: [0, 0.9, 10], look: [0, -0.6, 0], side: 0, up: 0 },
    { from: [2.4, 0.6, 15.5], to: [-1.6, 0.2, 14.8], look: [-0.1, -0.1, 0], side: -0.45, up: 0 },
    { from: [0, 0, 15.4], to: [0, 0, 14.4], look: [0, 0, 0], side: 0.45, up: 0 },
  ];

  /* ---------------------------- WebGL ----------------------------- */
  const VERT = `
    attribute vec4 a, b, seed;
    uniform mat4 view; uniform vec2 proj, shift; uniform float t, m, px, focus, sweep, alpha, far, gain, dir;
    varying vec4 col;
    vec3 tint(float c){
      return c < .5 ? vec3(1.,.62,.24) : c < 1.5 ? vec3(.95,.90,.80) : c < 2.5 ? vec3(.36,.66,.95) : vec3(1.,.20,.12);
    }
    vec3 bez(vec3 p, vec3 q, vec3 r, float k){ return mix(mix(p,q,k), mix(q,r,k), k); }
    // position in xyz, light in glow, colour in c
    vec3 place(vec4 s, out float glow, out vec3 c){
      float kind = floor(s.w/10. + .001); c = tint(s.w - kind*10.); vec3 p = s.xyz; glow = 1.;
      if (kind < .5) glow = .65 + .35*sin(t*(.3+seed.x) + seed.y*40.);
      else if (kind < 1.5) p.x = mod(p.x + 39. + t*(1.6+seed.x*1.6)*(s.w > 10.5 ? 1. : -1.), 78.) - 39.;
      else if (kind < 2.5) p.z = mod(p.z + 45. + t*(1.6+seed.x*1.6)*(s.w > 20.5 ? 1. : -1.), 60.) - 45.;
      else if (kind < 3.5) { float k = fract(seed.x + t*(.05+.05*seed.y)); p.x = -9. + 18.*k;
        c = mix(c, tint(2.), step(0., p.x)); glow = smoothstep(0.,.12,k)*smoothstep(.76,.6,k) * (1. + 1.6*exp(-abs(p.x)*5.)); }
      else if (kind < 4.5) { float k = fract(seed.x + t*(.07+.05*seed.y)); float hit = smoothstep(.62,.66,k);
        p.x = mix(-9. + 8.85*k/.64, -.15 - (k-.64)*2.2*seed.z, hit); p.y -= hit*(k-.64)*(k-.64)*14.;
        glow = smoothstep(0.,.12,k)*smoothstep(1.,.8,k)*(1. + 2.5*exp(-abs(k-.64)*30.)); }
      else if (kind < 5.5) { float o = p.x < 0. ? -2.35 : 2.35; float w = t*.18; float x = p.x-o;
        p.x = o + x*cos(w) - p.z*sin(w); p.z = x*sin(w) + p.z*cos(w); glow = .7 + .5*pow(.5+.5*sin(t*1.6 - s.y*2.4), 6.); }
      else if (kind < 6.5) { float k = fract(seed.x + t*.16); float off = s.y;
        p = s.x < .5 ? bez(vec3(-1.,off,0.), vec3(0.,off,1.9), vec3(1.,off,0.), k)
          : s.x < 1.5 ? bez(vec3(-1.3,-.5,0.), vec3(-1.2,-1.6,.6), vec3(.1,-1.95,0.), k) + vec3(s.y,0.,s.z)
          : bez(vec3(2.75,-.75,0.), vec3(2.6,-1.7,.6), vec3(1.1,-1.95,0.), k) + vec3(s.y,0.,s.z);
        glow = 1.5*smoothstep(0.,.1,k)*smoothstep(1.,.9,k); }
      else if (kind < 7.5) { float an = atan(p.x*dir,p.y)/6.2832; an = an < -.001 ? an + 1. : an;
        float on = step(an, sweep); glow = mix(.35, 1.25, on); c = mix(tint(2.), c, on); }
      else { p.y += .32*sin(p.x*.7 + t*.6) * cos(p.z*.5 + t*.4); glow = .3 + 1.1*smoothstep(-.1,.32,p.y+2.7); }
      return p;
    }
    void main(){
      float ga, gb; vec3 ca, cb;
      vec3 pa = place(a, ga, ca), pb = place(b, gb, cb);
      float k = clamp(m*1.5 - seed.w*.5, 0., 1.); k = k*k*(3.-2.*k);
      float loose = sin(k*3.14159);
      vec3 p = mix(pa, pb, k);
      p += loose * 1.5 * vec3(sin(seed.x*30.+p.y*.6), cos(seed.y*30.+p.x*.5), sin(seed.z*30.+p.y*.4));
      vec4 v = view * vec4(p, 1.);
      float d = -v.z;
      // Right-to-left pages get the mirrored picture, so the text side stays clear
      gl_Position = vec4((v.x*proj.x + shift.x*d) * dir, v.y*proj.y + shift.y*d, 0., d);
      if (d < .6) { gl_Position = vec4(2.,2.,0.,1.); }
      // Lens: a light out of focus gets bigger and fainter
      float sharp = px * gain * (2.4 + seed.z*seed.z*3.4) * 12. / max(d, 1.);
      float blur = px * 3.4 * max(abs(d - focus) - 2., 0.) / max(d, 1.) * gain;
      float size = clamp(sharp + blur, 2., px*46.);
      gl_PointSize = size;
      float dim = clamp(sharp*sharp/(size*size), .06, 1.) * 1.25;
      col = vec4(mix(ca, cb, k) * mix(ga, gb, k) * dim * alpha * exp(-max(d-far,0.)*.045) * smoothstep(.6, 3., d), size);
    }`;
  const FRAG = `
    precision mediump float; varying vec4 col;
    void main(){
      float r = length(gl_PointCoord - .5) * 2.;
      float soft = smoothstep(1., .75, r);             // flat disc, like a real lens
      float hot = exp(-r*r*4.);
      gl_FragColor = vec4(col.rgb * mix(hot*1.25, soft, clamp((col.a-7.)/14., 0., 1.)), 1.);
    }`;

  let gl, prog, loc, buffers, bound = -1;

  function setupGL() {
    gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "high-performance" });
    if (!gl) return false;
    prog = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS) && !gl.isContextLost()) console.error(gl.getShaderInfoLog(sh));
      gl.attachShader(prog, sh);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
    gl.useProgram(prog);
    loc = { a: gl.getAttribLocation(prog, "a"), b: gl.getAttribLocation(prog, "b"), seed: gl.getAttribLocation(prog, "seed") };
    for (const u of ["view", "proj", "shift", "t", "m", "px", "focus", "sweep", "alpha", "far", "gain", "dir"]) loc[u] = gl.getUniformLocation(prog, u);

    seedState = 7;
    const upload = (make) => {
      const data = new Float32Array(COUNT * 4);
      for (let i = 0; i < COUNT; i++) data.set(make(), i * 4);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      return buf;
    };
    buffers = SHAPES.map(upload);
    upload(() => [rnd(), rnd(), rnd(), rnd()]);
    gl.enableVertexAttribArray(loc.seed);
    gl.vertexAttribPointer(loc.seed, 4, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.clearColor(0.039, 0.067, 0.09, 1); // --night
    bound = -1;
    return true;
  }

  function bindPair(i) {
    if (i === bound) return;
    bound = i;
    for (const [name, k] of [["a", i], ["b", Math.min(i + 1, SHAPES.length - 1)]]) {
      gl.bindBuffer(gl.ARRAY_BUFFER, buffers[k]);
      gl.enableVertexAttribArray(loc[name]);
      gl.vertexAttribPointer(loc[name], 4, gl.FLOAT, false, 0, 0);
    }
  }

  function lookAt(e, c) {
    let zx = e[0] - c[0], zy = e[1] - c[1], zz = e[2] - c[2];
    const zl = Math.hypot(zx, zy, zz); zx /= zl; zy /= zl; zz /= zl;
    const xl = Math.hypot(zz, zx), xx = zz / xl, xz = -zx / xl;
    const yx = zy * xz, yy = zz * xx - zx * xz, yz = -zy * xx;
    return [xx, yx, zx, 0, 0, yy, zy, 0, xz, yz, zz, 0,
      -(xx * e[0] + xz * e[2]), -(yx * e[0] + yy * e[1] + yz * e[2]), -(zx * e[0] + zy * e[1] + zz * e[2]), 1];
  }

  /* ---------------------------- Timeline --------------------------- */
  let w = 0, h = 0, dpr = 1, clockT = 40, last = 0, story = 0, raf = 0, onScreen = true, ready = false;
  let paused = calm.matches;
  const pointer = { x: 0, y: 0, ex: 0, ey: 0 };

  const range = () => film.offsetHeight - stage.offsetHeight;
  const goal = () => clamp((scrollY - film.offsetTop) / range()) * LAST;

  function resize() {
    w = stage.clientWidth; h = stage.clientHeight;
    dpr = Math.min(devicePixelRatio || 1, 1.75);
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    if (ready) gl.viewport(0, 0, canvas.width, canvas.height);
    wake();
  }

  function draw() {
    const i = clamp(Math.floor(story), 0, SHAPES.length - 1), local = story - i;
    let m = i === SHAPES.length - 1 ? 0 : ramp(0.5, 0.97, local), alpha = 1;
    if (calm.matches) { alpha = Math.abs(2 * m - 1); m = m < 0.5 ? 0 : 1; } // cut instead of flying
    const dir = document.documentElement.dir === "rtl" ? -1 : 1;
    const A = SHOTS[i], B = SHOTS[Math.min(i + 1, SHOTS.length - 1)];
    const ua = clamp(local / 0.97), camera = (S, u) => S.from.map((v, k) => mix(v, S.to[k], u));
    const portrait = w / h < 0.9, back = portrait ? 1.8 : Math.max(1, 1.85 / (w / h));
    const ea = camera(A, ua), eb = B.from, eye = [], look = [];
    for (let k = 0; k < 3; k++) {
      look[k] = mix(A.look[k], B.look[k], m);
      eye[k] = look[k] + (mix(ea[k], eb[k], m) - look[k]) * (i === 0 ? mix(1, back, m) : back);
    }
    eye[0] += pointer.ex * 0.7 * dir; eye[1] -= pointer.ey * 0.35;
    const up = (S) => (portrait && S.side ? 0.34 : S.up);
    const f = 1 / Math.tan((36 * Math.PI) / 360);

    bindPair(i);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniformMatrix4fv(loc.view, false, lookAt(eye, look));
    gl.uniform2f(loc.proj, (f * h) / w, f);
    gl.uniform2f(loc.shift, portrait ? 0 : mix(A.side, B.side, m), mix(up(A), up(B), m));
    gl.uniform1f(loc.dir, dir);
    gl.uniform1f(loc.t, clockT);
    gl.uniform1f(loc.m, m);
    gl.uniform1f(loc.px, (h / 900) * dpr * (portrait ? 1.15 : 1));
    gl.uniform1f(loc.focus, Math.hypot(eye[0] - look[0], eye[1] - look[1], eye[2] - look[2]));
    gl.uniform1f(loc.far, i === 0 ? mix(24, 40, m) : 40);
    gl.uniform1f(loc.gain, i === 0 ? mix(1.9, 1, m) : 1);
    gl.uniform1f(loc.sweep, i === 5 ? 0.06 + 0.95 * clamp(local / 0.45) : 0.06);
    gl.uniform1f(loc.alpha, alpha * (i === 1 ? mix(1, 1.7, m) : i === 2 ? mix(1.7, 0.3, m) : i === 3 ? mix(0.3, 0.75, m) : i === 4 ? mix(0.75, 0.5, m) : i === 5 ? 0.5 : 1));
    gl.drawArrays(gl.POINTS, 0, COUNT);
  }

  function captions() {
    scenes.forEach((el, i) => {
      const d = story - i;
      const inn = i === 0 ? 1 : ramp(-0.24, -0.05, d), out = i === scenes.length - 1 ? 0 : ramp(0.42, 0.6, d);
      const o = inn * (1 - out);
      el.style.opacity = o;
      el.style.translate = calm.matches ? "" : `0 ${((1 - inn) * 5 - out * 5).toFixed(2)}svh`;
      el.classList.toggle("live", o > 0.5);
    });
    const u = clamp((story - 2.7) / 0.75);
    screen.style.transform = calm.matches ? "" : `perspective(1400px) rotateX(${(1 - ramp(0, 0.75, u)) * 34}deg) scale(${mix(0.86, 1, ramp(0, 1, u))})`;
    document.dispatchEvent(new CustomEvent("film:story", { detail: story }));
  }

  function frame(now) {
    raf = 0;
    const dt = Math.min(now - last, 60); last = now;
    const target = goal();
    story = calm.matches ? target : target + (story - target) * Math.exp(-dt / 130);
    const settled = Math.abs(story - target) < 0.0005;
    if (settled) story = target;
    if (!paused) {
      clockT += dt / 1000;
      pointer.ex += (pointer.x - pointer.ex) * 0.05;
      pointer.ey += (pointer.y - pointer.ey) * 0.05;
    }
    captions();
    if (ready) draw();
    if (onScreen && !document.hidden && (!paused || !settled)) raf = requestAnimationFrame(frame);
  }
  function wake() {
    if (!raf && onScreen && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); }
  }

  const scrollToScene = (i) => scrollTo({ top: film.offsetTop + (clamp(i + (i ? 0.14 : 0), 0, LAST) / LAST) * range(), behavior: calm.matches ? "auto" : "smooth" });

  window.FILM = {
    count: scenes.length,
    goTo: scrollToScene,
    refresh: wake,
    get paused() { return paused; },
    toggle() { paused = !paused; wake(); return paused; },
  };

  ready = setupGL();
  canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); ready = false; });
  canvas.addEventListener("webglcontextrestored", () => { ready = setupGL(); resize(); });
  // Keyboard users who tab into a scene that is off stage are taken to it
  scenes.forEach((el, i) => el.addEventListener("focusin", () => { if (Math.abs(goal() - i - 0.14) > 0.4) scrollToScene(i); }));
  new ResizeObserver(resize).observe(stage);
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; wake(); }).observe(stage);
  addEventListener("scroll", wake, { passive: true });
  document.addEventListener("visibilitychange", wake);
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    pointer.x = (e.clientX / innerWidth) * 2 - 1; pointer.y = (e.clientY / innerHeight) * 2 - 1;
  }, { passive: true });
  story = goal();
  resize();
})();
