// Uma cena só, do começo ao fim: retrato (0), tráfego (1), controles (2), globo (3) e a marca da retícula (4).
// Cada ponto sabe o lugar dele em todas as formas; `S` diz entre quais delas a página está.
import { GLOBE } from './globe.js';

const VERT = `
precision highp float;
attribute vec4 aP; attribute vec4 aC; attribute vec3 aG; attribute vec4 aR; attribute vec3 aL;
uniform float T, S, A, Cut, Dim, Lock, Asp, Px, Gate, Block, Vert, Arc; uniform vec4 Rect, Band, Globe, Ends; uniform vec2 Spin; uniform vec3 Mouse, Logo;
varying vec4 vC;
const vec3 ICE = vec3(.62,.74,1.), RED = vec3(1.,.40,.32);
float ease(float x){ return x*x*(3.-2.*x); }
// cada forma devolve posição, tamanho e cor
void form(float s, out vec3 p, out float z, out vec4 c){
  float lane = floor(aR.y*46.)/46., pack = floor(aR.x*7.), id = fract(sin((lane*91.7+pack*17.3)*43.7)*917.3);
  if(s < .5){
    p = vec3(Rect.x+(aP.x-.5)*Rect.z, Rect.y-(aP.y-.5)*Rect.w, aP.z*.25); z = 2.35*aP.w*Rect.w/2.3; c = aC; c.a *= 1.-smoothstep(Cut-.16,Cut,aP.y);
    p.xy += vec2(sin(T*.9+aR.z*40.),cos(T*.8+aR.w*40.))*.0025;
  } else if(s < 1.5){
    float v = .035+.075*fract(lane*13.7), y = (lane-.489)*2.;
    float u = fract((pack+aR.z*.42)/7.+fract(sin(lane*78.2)*431.7)+T*v); y = sign(y)*(.36+.66*abs(y));
    p = vec3((u-.5)*2.5*Asp, y, (aR.w-.5)*.3); z = 1.5; bool bad = id>.93; c = vec4(bad?RED:ICE, bad?.95:.20+.38*id);
  } else if(s < 2.5){
    float L = Vert>.5 ? 1. : Asp, v = .07+.05*fract(lane*13.7), u = fract((pack+aR.z*.55)/7.+fract(sin(lane*78.2)*431.7)+T*v), m = (u-.5)*2.3*L, w = (lane-.5)*2.;
    bool bad = id>.70; float hit = bad ? Block*max(0.,m-Gate) : 0.; m -= hit; w = w*Band.z;
    float side = aR.w>.5?1.:-1.; w += side*hit*(.25+aR.z*.9)*(Vert>.5?.35:.55); m -= hit*.35*aR.w;
    p = Vert>.5 ? vec3(Band.x+w, Band.y-m, 0.) : vec3(m, Band.y+w, 0.); z = bad ? 1.75 : 1.2;
    c = vec4(bad ? mix(ICE,RED,Block) : ICE, bad ? .95*exp(-hit*3.2) : .26+.4*id);
    if(Vert>.5) c.a *= smoothstep(Ends.x,Ends.y,m+hit*.35*aR.w)*(1.-smoothstep(Ends.z,Ends.w,m));
  } else if(s < 3.5){
    float sy = sin(Spin.x), cy = cos(Spin.x), sx = sin(Spin.y), cx = cos(Spin.y); vec3 g = aG;
    g = vec3(g.x*cy-g.z*sy, g.y, g.x*sy+g.z*cy); g = vec3(g.x, g.y*cx-g.z*sx, g.y*sx+g.z*cx);
    p = vec3(Globe.xy+g.xy*Globe.z, g.z*Globe.z*.35); z = 2.3; c = vec4(ICE, g.z>0. ? .30+.70*g.z : .07);
    if(aP.w<0.){ bool on = aP.w>-1.5; z = on ? 1.8 : 1.6+2.2*fract(T*.6+aR.x); 
      c = on ? vec4(1.,1.,1., aR.x<Arc ? (g.z>-.25?1.:.15) : 0.) : vec4(1.,.95,.85, (g.z>0.?1.:0.)*(1.-fract(T*.6+aR.x)*.6)); }
  } else {
    // poeira que se junta na marca; uma parte pequena continua solta
    float k = aR.y>.93 ? 0. : ease(clamp(Lock*1.7-aR.z*.7,0.,1.)); vec2 d = vec2(sin(T*.25+aR.x*40.),cos(T*.2+aR.w*40.));
    p = mix(vec3((aR.x-.5)*2.6*Asp+d.x*.05,(aR.w-.5)*2.5+d.y*.05,(aR.z-.5)*1.2), vec3(Logo.xy+aL.xy*Logo.z+d*.0015,0.), k);
    z = mix(1.5,2.2,k); c = vec4(mix(vec3(.93,.95,1.),vec3(1.,.62,.36),aL.z), mix(.22,.85,k));
  }
}
void main(){
  float f = floor(S), t = S-f, tag = aP.w<0. ? 1. : 0.;
  t = ease(clamp(t*1.7-aR.w*.7,0.,1.));
  vec3 p, q; float z, y; vec4 c, d; form(f,p,z,c);
  if(t>0.){ form(f+1.,q,y,d); float arc = sin(t*3.14159); 
    p = mix(p,q,t); p.y += arc*(aR.z-.5)*.5; p.z += arc*aR.x*.9; z = mix(z,y,t); c = mix(c,d,t); }
  // montagem inicial: os pontos chegam do fundo e se encaixam
  float a = ease(clamp(A*1.6-aR.z*.6,0.,1.)); 
  p = mix(vec3((aR.x-.5)*3.4*Asp,(aR.y-.5)*3.2,-1.2+aR.w*2.6), p, a); c.a *= smoothstep(0.,.35,A);
  vec2 m = p.xy-Mouse.xy; float r = length(m); float push = Mouse.z*smoothstep(.26,0.,r); p.xy += normalize(m+1e-4)*push*.10; p.z += push*.35;
  c.a *= mix(1., Dim, smoothstep(.15,.6,S)*(1.-smoothstep(1.4,1.9,S)));
  if(tag>.5 && (S<2.6||S>3.4)) c.a = 0.;
  float w = 1./(1.-min(p.z,1.6)*.42);
  gl_Position = vec4(p.x*w/Asp, p.y*w, 0., 1.); gl_PointSize = c.a<.01 ? 0. : max(1.,z*w*Px); vC = c;
}`;
const FRAG = `precision mediump float; varying vec4 vC; void main(){ float d = length(gl_PointCoord-.5); if(d>.5) discard; gl_FragColor = vec4(vC.rgb, vC.a*smoothstep(.5,.22,d)); }`;
// a foto nítida por cima dos pontos: aparece e some em pequenos blocos, com uma lente que segue o mouse
const PV = `attribute vec2 q; uniform vec4 Rect; uniform float Asp; varying vec2 uv; void main(){ uv = q; vec2 p = Rect.xy+(q-.5)*vec2(1.,-1.)*Rect.zw; gl_Position = vec4(p.x/Asp,p.y,0.,1.); }`;
const PF = `precision highp float; varying vec2 uv; uniform sampler2D Img; uniform vec4 Rect; uniform vec3 Mouse; uniform float Show, Low;
float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
void main(){
  vec2 cell = floor(uv*vec2(120.,180.)); float n = h(cell)*.62+h(floor(cell/6.))*.38;
  vec2 p = Rect.xy+(uv-.5)*vec2(1.,-1.)*Rect.zw; float lens = Mouse.z*smoothstep(.24,.10,length(p-Mouse.xy)+(n-.5)*.10);
  float v = Show*1.3-(1.-uv.y)*.15; float on = smoothstep(n-.04,n+.04,v)*(1.-lens);
  float edge = smoothstep(0.,.13,uv.x)*smoothstep(1.,.87,uv.x)*smoothstep(0.,.06,uv.y)*smoothstep(1.,Low,uv.y);
  gl_FragColor = vec4(texture2D(Img,uv).rgb, on*edge);
}`;

export function Scene(canvas, get) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  const flat = () => document.documentElement.classList.add('flat');
  if (!gl) { flat(); return { ready: Promise.resolve() }; }
  const prog = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); }
    gl.linkProgram(p); const u = {}; for (let i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i--;) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } // posições guardadas: perguntar à placa a cada quadro trava o Safari
    const at = {}; for (let i = gl.getProgramParameter(p, gl.ACTIVE_ATTRIBUTES); i--;) { const n = gl.getActiveAttrib(p, i).name; at[n] = gl.getAttribLocation(p, n); } return { p, u, at }; };
  const pts = prog(VERT, FRAG), pic = prog(PV, PF); let n = 0, fixed = 0, share = 1, tex, bufs, quad;
  const buf = a => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW); return b; };
  const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  const vec = (lon, lat, r = 1) => { lon *= Math.PI / 180; lat *= Math.PI / 180; return [Math.cos(lat) * Math.sin(lon) * r, Math.sin(lat) * r, Math.cos(lat) * Math.cos(lon) * r]; };
  // a logo do site (public/logo.svg) desenhada num quadro pequeno; cada ponto sorteia um lugar dela
  const stencil = () => {
    const c = document.createElement('canvas'); c.width = c.height = 400; const x = c.getContext('2d', { willReadFrequently: true }), L = []; x.scale(2, 2);
    for (const [path, width, cap, accent] of [['M22 62V22H62M138 22H178V62M178 138V178H138M62 178H22V138', 7, 'square', 0], ['M100 196V182M4 100H18M196 100H182', 4, 'square', 0], ['M100 4V18', 6, 'square', 1], ['M52 140V60L84 111.2L116 60V140M116 60L148 140V60', 12, 'round', 0]]) {
      x.clearRect(0, 0, 200, 200); x.lineWidth = width; x.lineCap = cap; x.lineJoin = 'round'; x.stroke(new Path2D(path)); const d = x.getImageData(0, 0, 400, 400).data;
      for (let i = 0; i < 160000; i++) if (d[i * 4 + 3] > 128) L.push([(i % 400) / 200 - 1, 1 - Math.floor(i / 400) / 200, accent]);
    }
    return L;
  };
  const build = (small, photo) => {
    const W = innerWidth <= 900 ? 160 : 270, H = Math.round(W * small.height / small.width), c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d'); x.drawImage(small, 0, 0, W, H); const d = x.getImageData(0, 0, W, H).data;
    const raw = atob(GLOBE), land = new Int16Array(Uint8Array.from(raw, k => k.charCodeAt(0)).buffer), P = [], C = [], G = [], R = [], Q = [], rnd = Math.random;
    const mark = stencil();
    const add = (p, col, g) => { P.push(...p); C.push(...col); G.push(...g); R.push(rnd(), rnd(), rnd(), rnd()); Q.push(...mark[Math.floor(rnd() * mark.length)]); };
    const dots = [];
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      const k = (j * W + i) * 4, a = d[k + 3] / 255, r = d[k] / 255, g = d[k + 1] / 255, b = d[k + 2] / 255, l = .3 * r + .59 * g + .11 * b; if (a < .4 || rnd() > .7 + l) continue;
      const q = Math.floor(rnd() * land.length / 2) * 2, up = l < .16 ? .13 : .04;
      dots.push([[(i + .5 + (rnd() - .5) * .5) / W, (j + .5 + (rnd() - .5) * .5) / H, l - .4, .75 + l * .8], [r + up, g + up * 1.05, b + up * 1.2, .7 + l * .3], vec(land[q] / 100, land[q + 1] / 100)]);
    }
    // ordem embaralhada: num aparelho lento dá para desenhar menos pontos sem abrir buracos
    // rota de Canberra ao Rio
    for (let i = dots.length; i > 1;) { const j = Math.floor(rnd() * i--); [dots[i], dots[j]] = [dots[j], dots[i]]; }
    const A = vec(149.13, -35.28), B = vec(-43.17, -22.9), w = Math.acos(A[0] * B[0] + A[1] * B[1] + A[2] * B[2]);
    for (let i = 0; i <= 420; i++) { const t = i / 420, s = 1 + .16 * Math.sin(Math.PI * t), g = A.map((v, k) => (Math.sin((1 - t) * w) * v + Math.sin(t * w) * B[k]) / Math.sin(w) * s); add([.5, .5, 0, -1], [1, 1, 1, 0], g); R[R.length - 4] = t; }
    for (const g of [A, B]) for (let i = 0; i < 4; i++) { add([.5, .5, 0, -2], [1, 1, 1, 0], g); R[R.length - 4] = i / 4; }
    dots.forEach(d => add(...d)); n = P.length / 4; fixed = n - dots.length; bufs = [['aP', 4, buf(P)], ['aC', 4, buf(C)], ['aG', 3, buf(G)], ['aR', 4, buf(R)], ['aL', 3, buf(Q)]]; quad = buf([0, 0, 1, 0, 0, 1, 1, 1]);
    tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, photo);
    for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  };
  // resolução cai sozinha se o aparelho não acompanhar
  const touch = matchMedia('(pointer: coarse)').matches, low = touch ? 1.2 : .9; let q = Math.min(devicePixelRatio, touch ? 1.75 : 2), slow = 0, last = 0;
  const size = () => { canvas.width = canvas.clientWidth * q; canvas.height = canvas.clientHeight * q; gl.viewport(0, 0, canvas.width, canvas.height); };
  new ResizeObserver(size).observe(canvas); size();
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); n = 0; flat(); });
  const bind = (p, list) => { for (const [name, k, b] of list) { const l = p.at[name]; if (l === undefined) continue; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, k, gl.FLOAT, false, 0, 0); } };
  const draw = t => {
    const s = get(); if (!n || !s.on) { last = 0; return; }
    if (last && t - last < 200) { slow = t - last > 21 ? slow + 1 : Math.max(0, slow - .5); if (slow > 20) { slow = 0; if (share > .62) share -= .13; else if (q > low) { q *= .85; size(); } } } last = t;
    gl.clearColor(.051, .055, .063, 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    const asp = canvas.width / canvas.height, set = (u, o) => { for (const k in o) { const v = o[k]; if (!(k in u)) continue; typeof v === 'number' ? gl.uniform1f(u[k], v) : gl[`uniform${v.length}fv`](u[k], v); } };
    const all = { ...s.u, T: t / 1000, Asp: asp, Px: canvas.height / 900 * (asp < .8 ? 1.5 : 1.5) };
    gl.useProgram(pts.p); bind(pts, bufs); set(pts.u, all); gl.drawArrays(gl.POINTS, 0, fixed + Math.floor((n - fixed) * share));
    if (s.u.Show > .001) { for (let i = 0; i < 8; i++) gl.disableVertexAttribArray(i); gl.useProgram(pic.p); bind(pic, [['q', 2, quad]]); set(pic.u, all); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
  };
  return { draw, ready: Promise.all([load('/img/pontos.webp'), load('/img/matheus.webp')]).then(([a, b]) => build(a, b)).catch(flat) };
}
