/* ═══════════════════════════════════════════════════════════
   Torn paper — one hand-written WebGL shader for every tear.
   Modes:
     0  cursor tears only
     1  printed sky with a torn strip along the bottom
     2  statue print torn along a slanted line (sweeps in)
     3  full-screen veil used for page / theme transitions
   ═══════════════════════════════════════════════════════════ */
(function () {
'use strict';

const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MAX_TEARS = 18;

const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';

const FRAG = `
precision highp float;
uniform vec2 uRes, uMouse, uPar, uAnchor;
uniform float uTime, uOpen, uHover, uMode, uZoom, uDrift, uPaperA, uPaper2A, uUnderA, uHasP2, uPhase, uDpr, uCssH, uFade, uStyle, uDir;
uniform vec2 uOrigin;
uniform vec3 uTears[${MAX_TEARS}];
uniform int uCount;
uniform sampler2D uPaper, uPaper2, uUnder;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), u.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), u.x), u.y);
}
float snoise(vec2 p){ return noise(p) * 2. - 1.; }
float fbm(vec2 p){
  float s = 0., a = .5;
  for (int i = 0; i < 4; i++){ s += a * snoise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= .5; }
  return s;
}
float smax(float a, float b, float k){
  float h = clamp(.5 + .5 * (a - b) / k, 0., 1.);
  return mix(b, a, h) + k * h * (1. - h);
}
vec2 coverR(float ia){
  float A = uRes.x / uRes.y;
  vec2 r = vec2(1.);
  if (A > ia) r.y = ia / A; else r.x = A / ia;
  return r;
}
vec2 toUV(vec2 s, float ia, float zoom, vec2 an){ return an + (s - an) * coverR(ia) / zoom; }

void main(){
  vec2 fc = gl_FragCoord.xy;
  vec2 s = fc / uRes;
  vec2 p = (fc - .5 * uRes) / uRes.y;
  float A = uRes.x / uRes.y;
  float t = uTime;
  float ch = uCssH;
  float aa = 1.2 / uRes.y;
  vec2 cpx = fc / uDpr;                       /* css-pixel coordinates */

  /* ── printed paper ── */
  vec2 flow = uDrift * vec2(snoise(p * 1.6 + vec2(t * .03, 0.)), snoise(p * 1.6 + vec2(5.2, t * .03))) * .004;
  vec2 drift = uDrift * vec2(.008 * sin(t * 6.2831853 / 120.), 0.);
  vec2 shift = uPar * .006;
  vec2 pr = coverR(uPaperA);
  vec2 pu = toUV(s, uPaperA, uZoom, uAnchor) + shift + flow + drift;
  vec3 paper = texture2D(uPaper, clamp(pu, .001, .999)).rgb;

  /* ── base tear line ── */
  float lineNoise = (snoise(cpx / 22.) * 4. + snoise(cpx / 7.) * 1.7 + snoise(cpx / 2.6) * .7) / ch;
  float fLine = -10.;
  if (uMode > .5 && uMode < 1.5){
    /* ragged strip torn off the bottom of the print */
    float sv = .072 + .011 * fbm(vec2(pu.x * 9., 2.3));
    fLine = (sv - pu.y) * uZoom / pr.y + lineNoise;
  } else if (uMode > 1.5 && uMode < 2.5){
    /* the statue print, torn just left of the tear already in the photo */
    float xb = .503 + .142 * pu.y;
    if (uHasP2 > .5){
      vec2 u2 = toUV(s, uPaper2A, uZoom, uAnchor) + shift;
      u2.y = .12 + u2.y * .88;
      vec3 sky2 = texture2D(uPaper2, clamp(u2, .001, .999)).rgb;
      paper = mix(paper, sky2, smoothstep(xb - .034, xb - .01, pu.x));
    }
    float xl = xb - .04 + .007 * fbm(vec2(pu.y * 11., 1.3));
    xl += (1. - uOpen) * 1.15;
    fLine = (pu.x - xl) * uZoom / pr.x * A + lineNoise;
  } else if (uMode > 2.5){
    /* veil: uOpen is how much of the screen is a hole (0 = all paper, 1 = all page) */
    float k = uOpen, M = .2, dr = uDir;
    float hx = A * .5 + M, hy = .5 + M;
    float st = uStyle;
    if (st < .5){                                   /* 0 sweep, sideways */
      fLine = mix(-hx, hx, k) - p.x * dr;
    } else if (st < 1.5){                           /* 1 iris around uOrigin */
      vec2 o = uOrigin;
      float far = length(vec2(abs(o.x) + A * .5, abs(o.y) + .5)) + M;
      fLine = mix(-.08, far, k) - length(p - o);
    } else if (st < 2.5){                           /* 2 curtain, up or down */
      fLine = mix(-hy, hy, k) - p.y * dr;
    } else if (st < 3.5){                           /* 3 diagonal */
      float d = (p.x * dr + p.y * .55) / 1.14;
      float e = (A * .5 + .5 * .55) / 1.14 + M;
      fLine = mix(-e, e, k) - d;
    } else if (st < 4.5){                           /* 4 shredder strips */
      float n = 7.;
      float x01 = (p.x + A * .5) / A + .005 * snoise(vec2(p.y * 14., 1.7)) + .002 * snoise(vec2(p.y * 50., 4.1));
      float i = floor(x01 * n);
      float dl = hash(vec2(i, 3.7));
      float ki = clamp(k * 1.7 - dl * .7, 0., 1.);
      float sg = mod(i, 2.) < .5 ? 1. : -1.;
      fLine = mix(-hy, hy, ki) - p.y * sg * dr;
    } else if (st < 5.5){                           /* 5 split from the middle */
      fLine = mix(-M, hx, k) - abs(p.x);
    } else if (st < 6.5){                           /* 6 punched holes */
      float c = .2;
      vec2 g = p / c;
      vec2 cell = floor(g);
      float best = -10.;
      for (int y = -1; y <= 1; y++){
        for (int x = -1; x <= 1; x++){
          vec2 id = cell + vec2(float(x), float(y));
          vec2 ctr = (id + .5 + (vec2(hash(id), hash(id + 7.1)) - .5) * .3) * c;
          float dl = hash(id + 2.3);
          float ki = clamp(k * 1.8 - dl * .8, 0., 1.);
          float r = mix(-.06, c * 1.05, ki);
          best = smax(best, r - length(p - ctr), .03);
        }
      }
      fLine = best;
    } else if (st < 7.5){                           /* 7 eyelid, opens up and down */
      fLine = mix(-M, hy, k) - abs(p.y);
    } else {                                        /* 8 bars rising in a wave */
      float n = 9.;
      float x01 = (p.x * dr + A * .5) / A + .005 * snoise(vec2(p.y * 14., 5.3)) + .002 * snoise(vec2(p.y * 50., 2.9));
      float i = floor(clamp(x01, 0., .999) * n);
      float ki = clamp(k * 1.6 - (i / (n - 1.)) * .6, 0., 1.);
      fLine = mix(-hy, hy, ki) - p.y;
    }
    fLine += .055 * fbm(p * 2.2 + 3.7) + lineNoise * 2.;
  }

  /* ── cursor tears ── */
  float fT = -10.;
  for (int i = 0; i < ${MAX_TEARS}; i++){
    if (i >= uCount) break;
    vec3 tr = uTears[i];
    if (tr.z > .001) fT = smax(fT, tr.z - length(p - tr.xy), .045);
  }
  if (uHover > .001) fT = smax(fT, .075 * uHover - length(p - uMouse), .045);
  fT += .05 * snoise(p * 13.) + .022 * snoise(p * 42. + 7.3) + .006 * snoise(p * 120. + 13.1);

  float h = smax(fLine, fT, .02);

  /* ── torn edge ── */
  float w = mix(3.5, 11., noise(cpx / 46. + 3.1)) / ch;
  float dOut = -h - w;
  float lip = .13 * (1. - smoothstep(0., 26. / ch, dOut)) * step(0., dOut);
  vec3 pcol = paper * (1. - lip);
  float hl = exp(-pow((dOut - 1.2 / ch) / (1.4 / ch), 2.));
  pcol = mix(pcol, pcol * 1.06 + .05, hl * .5);

  vec2 fp = mat2(.8, -.6, .6, .8) * cpx;
  float fib = noise(fp * vec2(.9, .11)) * .6 + noise(cpx * .55) * .4;
  vec3 core = vec3(.984, .98, .965) * (1. - .06 * fib);
  core *= 1. - .1 * smoothstep(-3. / ch, 0., h);

  pcol = mix(pcol, core, smoothstep(aa, -aa, dOut));
  float inHole = smoothstep(-aa, aa, h);
  float sh = mix(.42, 1., smoothstep(0., 40. / ch, h));

  if (uMode > 2.5){
    /* veil: the hole is transparent, with the paper's shadow falling on the page */
    float shA = (1. - sh) * .55;
    vec3 g = vec3((hash(fc + fract(t * 7.13) * 917.) - .5) * .018);
    vec4 paperC = vec4(clamp(pcol + g, 0., 1.), 1.);
    vec4 holeC = vec4(0., 0., 0., shA);
    gl_FragColor = mix(paperC, holeC, inHole) * uFade;
    return;
  }

  /* ── what lies beneath: the night ── */
  vec2 uu = toUV(s, uUnderA, 1.1, vec2(.5)) - uPar * .016;
  vec3 under = texture2D(uUnder, clamp(uu, .001, .999)).rgb;
  float lum = dot(under, vec3(.299, .587, .114));
  float tw = smoothstep(.28, .7, lum);
  under *= 1. + tw * snoise(uu * 900. + vec2(t * .9, -t * .6)) * .85;
  vec3 hole = under * sh;

  vec3 col = mix(pcol, hole, inHole);
  col += (hash(fc + fract(t * 7.13) * 917.) - .5) * .018;
  gl_FragColor = vec4(col, 1.);
}`;

/* ── image cache ── */
const cache = new Map();
function loadImage(src) {
  if (!cache.has(src)) {
    cache.set(src, new Promise((res, rej) => {
      const im = new Image();
      im.crossOrigin = 'anonymous';
      im.decoding = 'async';
      im.onload = () => res(im);
      im.onerror = rej;
      im.src = src;
    }));
  }
  return cache.get(src);
}

function makeGL(canvas) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, preserveDrawingBuffer: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const sh = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
    return s;
  };
  const vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return null;
  const pr = gl.createProgram();
  gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(pr)); return null; }
  gl.useProgram(pr);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'a');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const u = {};
  ['uRes','uMouse','uPar','uAnchor','uTime','uOpen','uHover','uMode','uZoom','uDrift','uPaperA','uPaper2A','uUnderA','uHasP2','uPhase','uDpr','uCssH','uFade','uStyle','uDir','uOrigin','uTears','uCount','uPaper','uPaper2','uUnder']
    .forEach(n => (u[n] = gl.getUniformLocation(pr, n)));
  gl.uniform1i(u.uPaper, 0);
  gl.uniform1i(u.uPaper2, 1);
  gl.uniform1i(u.uUnder, 2);
  gl.uniform1f(u.uFade, 1);
  return { gl, u };
}

function texture(gl, im, unit) {
  const t = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return t;
}

const easeOpen = k => 1 - Math.pow(1 - k, 4) + .05 * Math.sin(Math.PI * k) * k;

/* ═════════════ A tearable print inside a host element ═════════════ */
class TearScene {
  constructor(host, o) {
    this.host = host;
    this.o = Object.assign({ mode: 0, zoom: 1, anchor: [.5, .5], drift: 0, life: 2.8, clickLife: 4.2, sweep: false, introZoom: 0 }, o);
    this.canvas = host.querySelector('canvas.tear');
    this.tears = [];
    this.mouse = [0, 0]; this.mouseS = [0, 0];
    this.par = [0, 0]; this.parT = [0, 0];
    this.hover = 0; this.hoverT = 0;
    this.travel = 0; this.last = null;
    this.open = (this.o.sweep && !REDUCED) ? 0 : 1;
    this.openStart = null;
    this.zoomK = (this.o.introZoom && !REDUCED) ? 1 : 0;
    this.zoomStart = null;
    this.visible = false; this.ready = false; this.dead = false;
    this.raf = 0;
    this.t0 = performance.now();
    this.ac = new AbortController();
    this.tearBuf = new Float32Array(MAX_TEARS * 3);

    const ctx = this.canvas && makeGL(this.canvas);
    if (!ctx) { this.fallback(); return; }
    this.gl = ctx.gl; this.u = ctx.u;
    const { gl, u } = this;
    gl.uniform1f(u.uMode, this.o.mode);
    gl.uniform1f(u.uDrift, this.o.drift);
    gl.uniform2f(u.uAnchor, this.o.anchor[0], this.o.anchor[1]);
    gl.uniform1f(u.uHasP2, this.o.paper2 ? 1 : 0);
    gl.uniform1f(u.uPhase, 0);

    this.canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); this.fallback(); }, { signal: this.ac.signal });

    const urls = [this.o.paper, this.o.paper2 || this.o.paper, this.o.under];
    this.loading = Promise.all(urls.map(loadImage)).then(imgs => {
      if (this.dead) return;
      try {
        this.tex = imgs.map((im, i) => texture(gl, im, i));
      } catch (err) { this.fallback(); return; }
      this.aspects = imgs.map(im => im.naturalWidth / im.naturalHeight);
      this.ready = true;
      this.resize();
      this.draw(this.now());
      host.classList.add('gl-on');
      if (REDUCED) return;
      this.kick();
    }).catch(() => this.fallback());

    this.ro = new ResizeObserver(() => { this.resize(); if (this.ready && (REDUCED || !this.raf)) this.draw(this.now()); });
    this.ro.observe(this.canvas);
    this.io = new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting;
      if (this.visible && this.ready) this.startIntro();
      this.kick();
    }, { threshold: .05 });
    this.io.observe(host);
    if (!REDUCED && host.hasAttribute('data-tearable')) this.bind();
  }

  /* intro motion starts the first time the print is on screen */
  startIntro() {
    const now = performance.now();
    if (this.o.sweep && this.openStart === null && !REDUCED) this.openStart = now + (this.o.sweepDelay || 250);
    if (this.o.introZoom && this.zoomStart === null && !REDUCED) this.zoomStart = now;
  }

  fallback() {
    if (this.dead) return;
    this.dead = true;
    this.host.classList.add('gl-off');
    if (this.o.fallbackBg) this.host.style.backgroundImage = `url(${this.o.fallbackBg})`;
    if (this.canvas) this.canvas.style.display = 'none';
  }

  resize() {
    if (!this.gl || this.dead) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const r = this.canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
    this.dpr = dpr; this.cssH = Math.max(1, r.height);
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w; this.canvas.height = h;
      this.gl.viewport(0, 0, w, h);
    }
  }

  local(e) {
    const r = this.canvas.getBoundingClientRect();
    return [(e.clientX - r.left - r.width / 2) / r.height, -(e.clientY - r.top - r.height / 2) / r.height, r.width / r.height];
  }

  addTear(x, y, r, life) {
    this.tears.push({ x, y, r, born: this.now(), life });
    if (this.tears.length > MAX_TEARS) this.tears.shift();
  }

  bind() {
    const h = this.host, sig = { signal: this.ac.signal };
    h.addEventListener('pointermove', e => {
      const [x, y, A] = this.local(e);
      this.mouse = [x, y];
      if (this.hoverT === 0) this.mouseS = [x, y];
      this.hoverT = 1;
      this.parT = [Math.max(-1, Math.min(1, x / (A * .5))), Math.max(-1, Math.min(1, y / .5))];
      if (this.last) this.travel += Math.hypot(x - this.last[0], y - this.last[1]);
      this.last = [x, y];
      if (this.travel >= .055) {
        this.travel = 0;
        this.addTear(x, y, .085 + Math.random() * .03, this.o.life);
      }
      if (this.o.onMove) this.o.onMove(x, y);
      this.kick();
    }, sig);
    const leave = () => { this.hoverT = 0; this.last = null; this.parT = [0, 0]; };
    h.addEventListener('pointerleave', leave, sig);
    h.addEventListener('pointercancel', leave, sig);
    h.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') leave(); }, sig);
    h.addEventListener('pointerdown', e => {
      if (e.target.closest('a,button,input,select')) return;
      const [x, y] = this.local(e);
      this.mouse = [x, y]; this.mouseS = [x, y]; this.last = [x, y];
      this.addTear(x, y, .17, this.o.clickLife);
      this.kick();
    }, sig);
  }

  now() { return (performance.now() - this.t0) / 1000; }

  kick() {
    if (REDUCED || this.dead || !this.ready || !this.visible || this.raf) return;
    this.raf = requestAnimationFrame(this.frame);
  }

  frame = () => {
    this.raf = 0;
    if (!this.visible || this.dead) return;
    const now = performance.now();
    if (this.openStart !== null && now >= this.openStart) {
      this.open = easeOpen(Math.min(1, (now - this.openStart) / 1600));
    }
    if (this.zoomStart !== null) {
      const k = Math.min(1, (now - this.zoomStart) / 2600);
      this.zoomK = Math.pow(1 - k, 3);
    }
    this.mouseS[0] += (this.mouse[0] - this.mouseS[0]) * .35;
    this.mouseS[1] += (this.mouse[1] - this.mouseS[1]) * .35;
    this.hover += (this.hoverT - this.hover) * .12;
    this.par[0] += (this.parT[0] - this.par[0]) * .055;
    this.par[1] += (this.parT[1] - this.par[1]) * .055;
    this.draw(this.now());
    this.raf = requestAnimationFrame(this.frame);
  };

  draw(t) {
    const { gl, u } = this;
    if (!gl || !this.ready || this.dead) return;
    let n = 0;
    this.tears = this.tears.filter(tr => t - tr.born < tr.life);
    for (const tr of this.tears) {
      const k = (t - tr.born) / tr.life;
      const g = 1 - Math.min(1, k / .07);
      const grow = 1 - g * g * g;
      const s = Math.min(1, Math.max(0, (k - .07) / .93));
      const shrink = 1 - s * s * (3 - 2 * s);
      this.tearBuf[n * 3] = tr.x;
      this.tearBuf[n * 3 + 1] = tr.y;
      this.tearBuf[n * 3 + 2] = tr.r * Math.min(grow, shrink);
      n++;
    }
    for (let i = n * 3; i < this.tearBuf.length; i++) this.tearBuf[i] = 0;
    gl.uniform2f(u.uRes, this.canvas.width, this.canvas.height);
    gl.uniform1f(u.uDpr, this.dpr || 1);
    gl.uniform1f(u.uCssH, this.cssH || 400);
    gl.uniform1f(u.uTime, t);
    gl.uniform1f(u.uOpen, this.open);
    gl.uniform1f(u.uHover, REDUCED ? 0 : this.hover);
    gl.uniform1f(u.uZoom, this.o.zoom * (1 + .09 * this.zoomK));
    gl.uniform1f(u.uPaperA, this.aspects[0]);
    gl.uniform1f(u.uPaper2A, this.aspects[1]);
    gl.uniform1f(u.uUnderA, this.aspects[2]);
    gl.uniform2f(u.uMouse, this.mouseS[0], this.mouseS[1]);
    gl.uniform2f(u.uPar, this.par[0], this.par[1]);
    gl.uniform3fv(u.uTears, this.tearBuf);
    gl.uniform1i(u.uCount, n);
    this.tex.forEach((tx, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tx); });
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  destroy() {
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.ac.abort();
    if (this.ro) this.ro.disconnect();
    if (this.io) this.io.disconnect();
    const gl = this.gl;
    this.dead = true;
    if (gl) {
      const ext = gl.getExtension('WEBGL_lose_context');
      if (ext) ext.loseContext();
    }
  }
}

/* ═════════════ The veil: full-screen paper for transitions ═════════════
   uOpen is how much of the screen is a hole: 0 = all paper, 1 = page visible.
   A spec picks the tear: { style, dir, origin: [cssX, cssY], paper: 'sky' | 'athena' }
     0 sweep  1 iris  2 curtain  3 diagonal  4 strips  5 split  6 holes  7 eyelid  8 bars */
const ease = {
  inOut: k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2,
  out: k => 1 - Math.pow(1 - k, 3.4),
};
class Veil {
  constructor(el, srcs) {
    this.el = el;
    this.canvas = el.querySelector('canvas');
    this.srcs = srcs;               // { sky: {light, dark}, athena: {light, dark} }
    this.ok = false;
    this.open = 0; this.fade = 1;
    this.spec = { style: 0, dir: 1 };
    this.paper = 'sky';
    this.tex = {}; this.aspect = {};
    this.t0 = performance.now();
    const ctx = makeGL(this.canvas);
    if (!ctx) { this.ready = Promise.resolve(); return; }
    this.gl = ctx.gl; this.u = ctx.u;
    const gl = this.gl, u = this.u;
    gl.uniform1f(u.uMode, 3);
    gl.uniform1f(u.uDrift, 0);
    gl.uniform2f(u.uAnchor, .5, .5);
    gl.uniform1f(u.uHasP2, 0);
    gl.uniform1i(u.uCount, 0);
    gl.uniform1f(u.uHover, 0);
    gl.uniform2f(u.uPar, 0, 0);
    gl.uniform2f(u.uMouse, 0, 0);
    gl.uniform3fv(u.uTears, new Float32Array(MAX_TEARS * 3));
    const load = key => Promise.all([loadImage(srcs[key].light), loadImage(srcs[key].dark)]).then(([a, b]) => {
      this.tex[key] = { light: texture(gl, a, 0), dark: texture(gl, b, 0) };
      this.aspect[key] = { light: a.naturalWidth / a.naturalHeight, dark: b.naturalWidth / b.naturalHeight };
    });
    this.ready = load('sky').then(() => { this.ok = true; }).catch(() => {});
    /* the statue paper is a bonus: load it after the sky, never wait for it */
    this.ready.then(() => srcs.athena && load('athena').catch(() => {}));
    addEventListener('resize', () => { if (this.el.classList.contains('on')) this.draw(); });
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.round(innerWidth * dpr), h = Math.round(innerHeight * dpr);
    this.dpr = dpr;
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w; this.canvas.height = h;
      this.gl.viewport(0, 0, w, h);
    }
  }

  setTheme(theme) { this.theme = theme === 'dark' ? 'dark' : 'light'; }

  use(spec) {
    this.spec = Object.assign({ style: 0, dir: 1 }, spec);
    this.paper = this.spec.paper && this.tex[this.spec.paper] ? this.spec.paper : 'sky';
  }

  draw() {
    if (!this.ok) return;
    const { gl, u, spec } = this;
    this.resize();
    const W = innerWidth, H = innerHeight;
    const o = spec.origin || [W / 2, H / 2];
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.tex[this.paper][this.theme]);
    gl.uniform2f(u.uRes, this.canvas.width, this.canvas.height);
    gl.uniform1f(u.uDpr, this.dpr);
    gl.uniform1f(u.uCssH, H);
    gl.uniform1f(u.uTime, (performance.now() - this.t0) / 1000);
    gl.uniform1f(u.uZoom, 1.0);
    gl.uniform1f(u.uPaperA, this.aspect[this.paper][this.theme]);
    gl.uniform1f(u.uPaper2A, 1);
    gl.uniform1f(u.uUnderA, 1);
    gl.uniform1f(u.uPhase, 0);
    gl.uniform1f(u.uStyle, spec.style);
    gl.uniform1f(u.uDir, spec.dir < 0 ? -1 : 1);
    gl.uniform2f(u.uOrigin, (o[0] - W / 2) / H, (H / 2 - o[1]) / H);
    gl.uniform1f(u.uOpen, this.open);
    gl.uniform1f(u.uFade, this.fade);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  /* fully covered (used while the site boots) */
  cover0(theme) {
    this.setTheme(theme);
    this.el.classList.add('on');
    if (!this.ok) { this.el.classList.add('solid'); return; }
    this.el.classList.remove('solid');
    this.use({ style: 0 });
    this.open = 0; this.fade = 1;
    this.draw();
  }

  tween(dur, fn, from, to) {
    return new Promise(res => {
      const t0 = performance.now();
      const step = () => {
        const k = Math.min(1, (performance.now() - t0) / dur);
        this.open = from + (to - from) * fn(k);
        this.draw();
        if (k < 1) requestAnimationFrame(step); else res();
      };
      requestAnimationFrame(step);
    });
  }

  /* paper closes over the page */
  cover(theme, spec = {}) {
    this.setTheme(theme);
    this.el.classList.add('on');
    if (!this.ok || REDUCED) {
      this.el.classList.add('solid');
      this.el.style.opacity = 0;
      return this.fadeTo(1, REDUCED ? 120 : 280);
    }
    this.el.classList.remove('solid');
    this.el.style.opacity = '';
    this.use(spec);
    this.fade = 1;
    return this.tween(spec.dur || 680, ease.inOut, 1, 0);
  }

  /* paper tears away and shows the new page */
  reveal(spec = {}) {
    if (!this.ok || REDUCED || this.el.classList.contains('solid')) {
      return this.fadeTo(0, REDUCED ? 120 : 380).then(() => { this.el.classList.remove('on', 'solid'); this.el.style.opacity = ''; });
    }
    this.use(Object.assign({ paper: this.spec.paper }, spec));
    return this.tween(spec.dur || 1050, ease.out, 0, 1).then(() => {
      this.el.classList.remove('on');
      this.open = 0;
    });
  }

  fadeTo(target, dur) {
    return new Promise(res => {
      const from = +getComputedStyle(this.el).opacity;
      const t0 = performance.now();
      const step = () => {
        const k = Math.min(1, (performance.now() - t0) / dur);
        this.el.style.opacity = from + (target - from) * k;
        if (k < 1) requestAnimationFrame(step); else res();
      };
      requestAnimationFrame(step);
    });
  }
}

window.Tear = { TearScene, Veil, loadImage, REDUCED };
})();
