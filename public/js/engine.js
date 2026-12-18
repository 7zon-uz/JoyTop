/* JoyTop 3D dvigateli: oddiy suratni chuqurlik xaritasi orqali yurib bo'ladigan 3D makonga aylantiradi. Kutubxonasiz WebGL. */
(() => {
const NX = 200, NY = 160;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

/* Har bir surat: asp = eni/bo'yi, vp = qochish nuqtasi, s = vertikal burchak tangensi, back = orqa devor [l,t,r,b],
   inv = teskari chuqurlik [orqa, chap chet, o'ng chet, shift, pol], obj = [u0,u1,v0,v1,inv,du,dv] buyumlar, sky = tom chizig'i */
const SPACES = {
  hero: { asp: 1.777, s: .92, vp: [.36, .80], back: [.33, .05, .41, .806], B: .05,
    obj: [[0,.5,0,.26,.42],[0,.33,.2,.6,.3]],
    sky: [[.4,.55],[.41,.42],[.46,.31],[.52,.18],[.58,.19],[.68,.03],[.74,.03],[.83,0]] },
  p1: { asp: 1, s: 1.1, vp: [.87, .44], back: [.61,.31,.905,.535], B: .125, obj: [] },
  p2: { asp: 1, s: 1.1, vp: [.91, .38], back: [.55,.279,1.01,.526], B: .143,
    obj: [{ poly: [[.22,.69],[.5,.565],[.9,.575],[.58,.76]], i: .2, dv: 2.4, v0: .565 },[0,.11,.37,.78,.42],{ poly: [[.7,.6],[.8,.6],[.8,.97],[.6,.97],[.6,.78]], i: .56 }] },
  p3: { asp: 1, s: 1.1, vp: [.36, .43], back: [.275,.2,.6,.54], B: .125,
    obj: [{ poly: [[.63,.49],[.84,.42],[1.1,.42],[1.1,.89],[.63,.6]], i: .193, du: .7, u0: .63 },[.37,.59,0,.17,.42],[.3,.42,.18,.295,.26],[0,.23,.64,1,.66],[.2,.5,.56,.76,.34]] },
  p4: { asp: 1, s: 1.1, vp: [.91, .55], back: [.56,.41,.96,.585], B: .085, obj: [[.2,.235,.17,.63,.205]] },
  p5: { asp: 1, s: 1.0, vp: [1.0, .72], back: [.9,.45,1.01,.72], B: .07, inv: [.07,.62,.07,.07,.95],
    obj: [], sky: [[0,-.1],[.2,0],[.5,.19],[.88,.47],[1,.5]], leaf: [.55,.28] },
  p6: { asp: 1, s: 1.1, vp: [.03, .56], back: [-.01,.36,.37,.618], B: .125,
    obj: [[.21,.373,.553,.686,.272],[.454,.592,.55,.656,.207]] },
  custom: { asp: 1.4, s: .95, vp: [.5, .47], back: [.3,.28,.7,.64], B: .16, obj: [] },
};
/* Devor, shift va pol bitta qochish nuqtasiga qaragan haqiqiy quti bo'lishi uchun chet chuqurliklari hisoblab topiladi */
for (const S of Object.values(SPACES)) if (!S.inv) { const [u, v] = S.vp, [l, t, r, b] = S.back, B = S.B; S.inv = [B, B * u / (u - l), B * (1 - u) / (r - u), B * v / (v - t), B * (1 - v) / (b - v)]; }
const inside = (P, u, v) => { let m = 9; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], x = b[0] - a[0], y = b[1] - a[1]; m = Math.min(m, ((v - a[1]) * x - (u - a[0]) * y) / Math.hypot(x, y)); } return m; };

function invAt(S, u, v) {
  const [l, t, r, b] = S.back, [B, L, R, T, F] = S.inv;
  let d = B;
  if (l > 0) d = Math.max(d, B + (L - B) * (l - u) / l);
  if (r < 1) d = Math.max(d, B + (R - B) * (u - r) / (1 - r));
  if (t > 0) d = Math.max(d, B + (T - B) * (t - v) / t);
  if (S.sky && u > S.sky[0][0]) {
    let y = S.sky[S.sky.length - 1][1];
    for (let i = 1; i < S.sky.length; i++) if (u <= S.sky[i][0]) { const a = S.sky[i-1], c = S.sky[i]; y = lerp(a[1], c[1], (u - a[0]) / (c[0] - a[0])); break; }
    if (v < y) d = lerp(d, B, smooth(0, .02, y - v));
  }
  if (S.leaf && u > S.leaf[0] && v < S.leaf[1]) d = Math.max(d, .5 * smooth(0, .12, S.leaf[1] - v) * smooth(0, .1, u - S.leaf[0]));
  if (b < 1) d = Math.max(d, B + (F - B) * (v - b) / (1 - b));
  for (const o of S.obj) {
    if (o.poly) { const w = smooth(-.005, .005, inside(o.poly, u, v)); if (w > 0) d = Math.max(d, lerp(d, o.i + (o.du || 0) * Math.max(0, u - (o.u0 || 0)) + (o.dv || 0) * Math.max(0, v - (o.v0 || 0)), w)); continue; }
    const [u0, u1, v0, v1, i, du = 0, dv = 0] = o, f = S.sky ? .02 : .006, w = smooth(u0 - f, u0 + f, u0 <= 0 ? 1 : u) * smooth(-u1 - f, -u1 + f, u1 >= 1 ? -.5 : -u) * smooth(v0 - f, v0 + f, v0 <= 0 ? 1 : v) * smooth(-v1 - f, -v1 + f, v1 >= 1 ? -.5 : -v);
    if (w > 0) d = Math.max(d, lerp(d, i + du * Math.max(0, u - u0) + dv * Math.max(0, v - v0), w));
  }
  return d;
}
const ray = (S, u, v) => [(u - S.vp[0]) * S.asp * S.s, (S.vp[1] - v) * S.s];
function point(S, u, v) { const z = 1 / invAt(S, u, v), [x, y] = ray(S, u, v); return [x * z, y * z, -z]; }

const VS = `attribute vec3 p;attribute vec2 uv;uniform vec3 cam;uniform vec4 lens;uniform vec2 rot;varying vec2 t;varying float dz;
void main(){vec3 q=p-cam;float a=rot.x,b=rot.y;q=vec3(q.x*cos(a)+q.z*sin(a),q.y,-q.x*sin(a)+q.z*cos(a));q=vec3(q.x,q.y*cos(b)-q.z*sin(b),q.y*sin(b)+q.z*cos(b));
t=uv;dz=-q.z;gl_Position=vec4((q.x+lens.x*q.z)/lens.z,(q.y+lens.y*q.z)/lens.w,(-q.z-.05)*1.002-.05,-q.z);}`;
const FS = `precision highp float;varying vec2 t;varying float dz;uniform sampler2D tex;uniform vec2 vp,res,port;uniform float night,blur,open,time,fade;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
 vec2 q=gl_FragCoord.xy/res;vec2 d=(vp-t)*blur;vec3 c=vec3(0);float j=h(gl_FragCoord.xy);
 for(int i=0;i<8;i++){c+=texture2D(tex,t+d*(float(i)+j-4.)/8.).rgb;}c/=8.;
 float l=dot(c,vec3(.3,.59,.11));
 float warm=smoothstep(.08,.4,c.r-c.b)*smoothstep(.3,.75,l);
 float sky=smoothstep(.55,.8,l)*smoothstep(.5,.2,t.y);
 vec3 nt=pow(c,vec3(1.25))*vec3(.22,.33,.47)+sky*vec3(.0,.03,.09);
 nt+=c*vec3(1.5,.95,.5)*warm*smoothstep(.55,.66,t.y)*.9;
 c=mix(c,nt,night);
 c=mix(c,vec3(.03,.06,.07)+c*.3,fade);
 float v=length((q-.5)*vec2(1.,.9));c*=1.-smoothstep(.35,.95,v)*.62;
 float a=1.;
 if(open<1.){vec2 e=(q-port)*vec2(res.x/res.y,1.);float r=length(e)-n(q*7.+time*.12)*.34-n(q*26.)*.07;float R=open*2.5-.36;a=smoothstep(R,R-.05,r);float rim=smoothstep(R-.16,R-.02,r)*a;c+=rim*vec3(1.,.72,.38)*.75;}
 c+=(j-.5)*.035;
 gl_FragColor=vec4(c,a);}`;
const LV = `attribute vec4 a;attribute vec2 c;uniform float time,amt,asp,th,rush;varying vec2 q;varying vec4 k;
void main(){float s=a.w;float z=mod(a.z*7.+time*.12*(.5+s)+rush*5.,7.);z=.45+7.-z;float T=time*(.3+s*.5)+s*40.;
 vec3 p=vec3((a.x-.5)*z*th*asp*2.5+sin(T)*.25,(mod(a.y-time*.018*(1.+s)-rush*.4,1.)-.5)*z*th*2.6,-z);
 float r1=T*1.3,r2=T*.9+a.x*6.;vec2 e=c*(.05+.05*s);vec3 o=vec3(e.x*cos(r1),e.y,e.x*sin(r1));o=vec3(o.x*cos(r2)-o.y*sin(r2),o.x*sin(r2)+o.y*cos(r2),o.z);
 p+=o;q=c;k=vec4(s,.5+.5*cos(r1),smoothstep(.45,1.1,z),step(a.x*.97+a.y*.03,amt));
 gl_Position=vec4(p.x/(th*asp),p.y/th,(z-.05)*1.002-.05,z);}`;
const LF = `precision mediump float;varying vec2 q;varying vec4 k;uniform float night;
void main(){if(k.w<.5)discard;float y=q.y*.5+.5;float w=.62*pow(sin(3.1416*pow(clamp(y,0.,1.),.75)),.85)+.035*sin(y*60.)*step(.1,y);
 float soft=mix(.5,.06,k.z);float a=smoothstep(w,w-soft,abs(q.x));if(y<.1)a=max(a,smoothstep(.06,.0,abs(q.x)));
 float vein=smoothstep(.05,.0,abs(q.x))+.45*smoothstep(.1,.0,abs(fract((y-abs(q.x)*.7)*7.)-.5)*.6);
 vec3 c=mix(vec3(.20,.31,.05),vec3(.78,.50,.10),k.x*k.x);c*=.55+.9*k.y;c+=vein*vec3(.16,.14,.04);c*=mix(1.,.5,night);
 a*=mix(.55,1.,k.z);if(a<.02)discard;gl_FragColor=vec4(c,a);}`;

class Engine {
  constructor(canvas, { leaves = 0 } = {}) {
    this.cv = canvas;
    const gl = this.gl = canvas.getContext('webgl', { antialias: true, alpha: false, powerPreference: 'high-performance' });
    if (!gl) throw Error('WebGL yo‘q');
    this.rooms = {}; this.nLeaf = leaves;
    this.pr = this.prog(VS, FS, ['p', 'uv'], ['cam','lens','rot','tex','vp','res','port','night','blur','open','time','fade']);
    if (leaves) {
      this.lp = this.prog(LV, LF, ['a', 'c'], ['time','amt','asp','th','rush','night']);
      const d = []; let x = 7; const R = () => (x = (x * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < leaves; i++) { const a = [R(), R(), R(), R()]; for (const c of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]) d.push(...a, ...c); }
      this.lb = this.buf(new Float32Array(d));
    }
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  }
  prog(v, f, at, un) {
    const gl = this.gl, p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); }
    at.forEach((a, i) => gl.bindAttribLocation(p, i, a)); gl.linkProgram(p);
    return { p, u: Object.fromEntries(un.map(n => [n, gl.getUniformLocation(p, n)])) };
  }
  buf(d, t = this.gl.ARRAY_BUFFER) { const b = this.gl.createBuffer(); this.gl.bindBuffer(t, b); this.gl.bufferData(t, d, this.gl.STATIC_DRAW); return b; }
  async add(name, src, space) {
    const img = new Image(); img.src = src; await img.decode();
    const gl = this.gl, S = space || SPACES[name] || { ...SPACES.custom, asp: img.width / img.height };
    const inv = new Float32Array((NX + 1) * (NY + 1));
    for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) inv[j * (NX + 1) + i] = invAt(S, i / NX, j / NY);
    const v = new Float32Array(inv.length * 5), ix = new Uint16Array(NX * NY * 6);
    for (let j = 0, k = 0; j <= NY; j++) for (let i = 0; i <= NX; i++, k++) {
      const u = i / NX, w = j / NY, z = 1 / inv[k], [x, y] = ray(S, u, w);
      v.set([x * z, y * z, -z, u, w], k * 5);
    }
    for (let j = 0, k = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const a = j * (NX + 1) + i, b = a + NX + 1; ix.set([a, b, a + 1, a + 1, b, b + 1], k); k += 6; }
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    for (const [k, val] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, val);
    this.rooms[name] = { S, tex, vb: this.buf(v), ib: this.buf(ix, gl.ELEMENT_ARRAY_BUFFER), n: ix.length };
  }
  resize(maxDpr = 1.6) {
    const c = this.cv, d = Math.min(devicePixelRatio || 1, maxDpr), w = Math.round(c.clientWidth * d), h = Math.round(c.clientHeight * d);
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    this.asp = w / Math.max(1, h); this.gl.viewport(0, 0, w, h);
  }
  clear() { const gl = this.gl; gl.clearColor(.03, .05, .055, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); }
  /* to=[u,v] nuqtasiga go ulushicha yaqinlashish; focus — kadr markazi */
  view(name, { to = [.5, .5], go = 0, from = [.5, .5], mx = 0, my = 0, zoom = 1 }) {
    const S = this.rooms[name].S, P = point(S, to[0], to[1]);
    const cam = [P[0] * go + mx, P[1] * go + my, P[2] * go];
    const th = Math.min(S.s / 2, S.asp * S.s / 2 / this.asp) * .93 / zoom;
    const a = ray(S, from[0], from[1]), b = [P[0] / -P[2], P[1] / -P[2]], e = smooth(0, .75, go);
    const lim = (c, half, lo, hi) => lo + half > hi - half ? (lo + hi) / 2 : clamp(c, lo + half, hi - half);
    const tl = ray(S, 0, 0), br = ray(S, 1, 1);
    const c0 = [lim(a[0], th * this.asp, tl[0], br[0]), lim(a[1], th, br[1], tl[1])];
    return { cam, lens: this.fit(S, cam, [lerp(c0[0], b[0], e), lerp(c0[1], b[1], e), th * this.asp, th]) };
  }
  /* Kamera yurganda surat cheti kadr ichida ko'rinib qolmasligi uchun linzani chet chiziqlar orasida ushlab turadi */
  fit(S, cam, L) {
    const edge = (fn, ax, sign) => { // ax=0: chap/o'ng chet, ax=1: past/tepa chet; kadrga tushgan qismning eng ichkari nuqtasi
      let best = null, a = null; const o = 1 - ax, lo = L[o] - L[o + 2], hi = L[o] + L[o + 2];
      for (let i = 0; i <= 48; i++) {
        const P = point(S, ...fn(i / 48)), z = cam[2] - P[2]; if (z < .06) { a = null; continue; }
        const b = [(P[0] - cam[0]) / z, (P[1] - cam[1]) / z];
        if (a) { const d = b[o] - a[o], t = k => clamp((k - a[o]) / (d || 1e-9), 0, 1), t0 = t(lo), t1 = t(hi);
          if (Math.max(a[o], b[o]) >= lo && Math.min(a[o], b[o]) <= hi) for (const q of [t0, t1]) { const x = lerp(a[ax], b[ax], q); if (best === null || x * sign < best * sign) best = x; } }
        a = b;
      }
      return best;
    };
    for (let n = 0; n < 3; n++) for (const ax of [0, 1]) {
      const A = edge(ax ? k => [k, 1] : k => [0, k], ax, -1), B = edge(ax ? k => [k, 0] : k => [1, k], ax, 1), h = L[ax + 2];
      if (A !== null && B !== null && B - A < 2 * h) { const k = Math.max(.35, (B - A) / 2 / h); L[2] *= k; L[3] *= k; L[ax] = (A + B) / 2; }
      else if (B !== null && L[ax] + h > B) L[ax] = B - h;
      else if (A !== null && L[ax] - h < A) L[ax] = A + h;
    }
    return L;
  }
  draw(name, v, o = {}) {
    const gl = this.gl, r = this.rooms[name], u = this.pr.u; if (!r) return;
    gl.useProgram(this.pr.p); gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
    gl.bindBuffer(gl.ARRAY_BUFFER, r.vb); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, r.ib);
    gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 20, 0); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 20, 12);
    gl.bindTexture(gl.TEXTURE_2D, r.tex); gl.uniform1i(u.tex, 0);
    gl.uniform3fv(u.cam, v.cam); gl.uniform4fv(u.lens, v.lens); gl.uniform2fv(u.rot, v.rot || [0, 0]);
    gl.uniform2fv(u.vp, o.focus || r.S.vp); gl.uniform2f(u.res, this.cv.width, this.cv.height); gl.uniform2fv(u.port, o.port || [.5, .5]);
    gl.uniform1f(u.night, o.night || 0); gl.uniform1f(u.blur, o.blur || 0); gl.uniform1f(u.open, o.open ?? 1); gl.uniform1f(u.time, o.time || 0); gl.uniform1f(u.fade, o.fade || 0);
    gl.drawElements(gl.TRIANGLES, r.n, gl.UNSIGNED_SHORT, 0);
  }
  leaves(time, amt, rush, night) {
    if (!this.lp || amt <= 0) return; const gl = this.gl, u = this.lp.u;
    gl.useProgram(this.lp.p); gl.disable(gl.DEPTH_TEST); gl.bindBuffer(gl.ARRAY_BUFFER, this.lb);
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 24, 0); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 24, 16);
    gl.uniform1f(u.time, time); gl.uniform1f(u.amt, amt); gl.uniform1f(u.asp, this.asp); gl.uniform1f(u.th, .5); gl.uniform1f(u.rush, rush); gl.uniform1f(u.night, night);
    gl.drawArrays(gl.TRIANGLES, 0, this.nLeaf * 6);
  }
  project(name, uv, v) {
    const P = point(this.rooms[name].S, uv[0], uv[1]), q = P.map((a, i) => a - v.cam[i]); if (q[2] > -.05) return null;
    return [((q[0] + v.lens[0] * q[2]) / v.lens[2] / -q[2] + 1) / 2, (1 - (q[1] + v.lens[1] * q[2]) / v.lens[3] / -q[2]) / 2, -q[2]];
  }
  destroy() { this.gl.getExtension('WEBGL_lose_context')?.loseContext(); }
}
window.JT3D = { Engine, SPACES, clamp, lerp, smooth };
})();
