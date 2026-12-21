/* ===================== céu: atmosfera em WebGL ===================== */
const hex = h => { const n = parseInt(h.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
const ENV = {
  mist:    { top: '#d9e6e0', mid: '#eef3ee', bot: '#cddbd2', hz: .46, sun: [.74, .8], sunC: '#fff2d2', sunI: .55, rays: .35, fog: .9, fogC: '#f4f7f3', stars: 0, vig: .22 },
  morning: { top: '#b9dbe6', mid: '#ecf4ea', bot: '#d4e6d1', hz: .44, sun: [.78, .82], sunC: '#ffe8b5', sunI: .85, rays: .6, fog: .35, fogC: '#f6f8f2', stars: 0, vig: .2 },
  meadow:  { top: '#a3d0ea', mid: '#eaf3e4', bot: '#cfe4c2', hz: .42, sun: [.22, .86], sunC: '#fff0c4', sunI: .9, rays: .5, fog: .18, fogC: '#f7f7ee', stars: 0, vig: .18 },
  glory:   { top: '#cfe3df', mid: '#fbf7ea', bot: '#e3eadb', hz: .5, sun: [.5, .9], sunC: '#fff1cc', sunI: 1.25, rays: 1.25, fog: .3, fogC: '#fffaf0', stars: 0, vig: .15 },
  dusk:    { top: '#3a4a6b', mid: '#e9a57f', bot: '#5d3f3c', hz: .36, sun: [.5, .34], sunC: '#ffb26e', sunI: 1, rays: .65, fog: .22, fogC: '#efbfa0', stars: .45, vig: .42 },
  night:   { top: '#101b2c', mid: '#3b2c3c', bot: '#1c1615', hz: .34, sun: [.5, .2], sunC: '#ff9a4a', sunI: .55, rays: .2, fog: .12, fogC: '#2c2431', stars: 1, vig: .55 },
  hall:    { top: '#efe5d4', mid: '#fbf6ec', bot: '#e6dac6', hz: .52, sun: [.5, .98], sunC: '#fff0d2', sunI: .95, rays: .95, fog: .22, fogC: '#fbf3e4', stars: 0, vig: .26 },
  lakefog: { top: '#dde5e4', mid: '#eef2ef', bot: '#c8d6d2', hz: .5, sun: [.7, .62], sunC: '#fff5df', sunI: .35, rays: .25, fog: 1.15, fogC: '#f1f4f1', stars: 0, vig: .2 },
  lake:    { top: '#9fcde4', mid: '#eef5ec', bot: '#b2d1c9', hz: .5, sun: [.7, .66], sunC: '#ffeab8', sunI: .95, rays: .6, fog: .12, fogC: '#f5f7f1', stars: 0, vig: .18 },
  forest:  { top: '#c8e3cc', mid: '#eef5e6', bot: '#b5d0b0', hz: .48, sun: [.62, .8], sunC: '#fff0be', sunI: .85, rays: .95, fog: .38, fogC: '#f3f7ec', stars: 0, vig: .22 },
  predawn: { top: '#283c62', mid: '#d99b8a', bot: '#3e4258', hz: .34, sun: [.5, .2], sunC: '#ffc08a', sunI: .5, rays: .3, fog: .18, fogC: '#c7a3a0', stars: .9, vig: .4 },
  sunrise: { top: '#8cc1e4', mid: '#ffe2bf', bot: '#f2c79b', hz: .38, sun: [.5, .44], sunC: '#ffd394', sunI: 1.3, rays: 1, fog: .2, fogC: '#fff0dc', stars: 0, vig: .15 }
};
const Sky = (() => {
  const c = $('#sky');
  let gl = null, prog, U = {}, sc = .5;
  const cur = {}, tgt = {}; let k = 1.1;
  const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const FS = `precision mediump float;
uniform vec2 uR;uniform float uT,uHz,uSunI,uRays,uFog,uStars,uPhoto,uVig;
uniform vec3 uTop,uMid,uBot,uSunC,uFogC;uniform vec2 uSun,uM;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
void main(){
 vec2 uv=gl_FragCoord.xy/uR;float asp=uR.x/uR.y;
 vec2 p=vec2(uv.x*asp,uv.y)+uM*vec2(-.012,.008);
 vec2 sp=vec2(uSun.x*asp,uSun.y);
 vec3 col=uv.y<uHz?mix(uBot,uMid,smoothstep(0.,uHz,uv.y)):mix(uMid,uTop,smoothstep(uHz,1.,uv.y));
 float d=distance(p,sp);
 float glow=exp(-d*3.)*.5+exp(-d*11.)*.55+smoothstep(.055,.0,d)*.9;
 vec2 dir=p-sp;float ang=atan(dir.y,dir.x);
 float r=n(vec2(ang*6.,uT*.05))*.6+n(vec2(ang*15.+3.,uT*.07))*.4;
 float rays=pow(r,2.4)*exp(-d*1.5)*uRays*smoothstep(0.,.25,d);
 vec2 q=p*vec2(1.5,3.2)+vec2(uT*.016,0.);
 float f=fbm(q+fbm(q*1.6-uT*.012)*.85);
 float low=smoothstep(.98,.05,uv.y);
 float fog=clamp((f-.33)*1.7,0.,1.)*uFog*(.3+low*.7);
 float st=0.;
 if(uStars>.01){vec2 g=floor(gl_FragCoord.xy/2.);float s=h(g);st=step(.996,s)*(.55+.45*sin(uT*1.7+s*90.))*uStars*smoothstep(uHz-.05,uHz+.35,uv.y);}
 vec3 light=uSunC*(glow*uSunI+rays*.55);
 vec3 sky=col+light+vec3(st);
 sky=mix(sky,uFogC,fog*.85);
 float vig=1.-uVig*smoothstep(.4,1.15,length((uv-.5)*vec2(asp*.75,1.)));
 float gr=(h(gl_FragCoord.xy+fract(uT*.37)*91.)-.5)*.03;
 vec4 a=vec4(sky*vig+gr,1.);
 vec3 lp=light*.75+uFogC*fog*.55;
 float al=clamp(fog*.55+max(lp.r,max(lp.g,lp.b))*.55,0.,.9);
 vec4 b=vec4(lp*(1.-uVig*.3),al*(1.-uVig*.2));
 gl_FragColor=mix(a,b,uPhoto);
}`;
  const KEYS = ['top', 'mid', 'bot', 'sunC', 'fogC'];
  function asVals(e) { const o = {}; for (const k2 in e) o[k2] = KEYS.includes(k2) ? hex(e[k2]) : Array.isArray(e[k2]) ? e[k2].slice() : e[k2]; return o; }
  function init() {
    try { gl = c.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: 'low-power' }); } catch (e) { gl = null; }
    if (!gl) { c.style.display = 'none'; return; }
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
    try {
      prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link');
    } catch (e) { console.warn('sky', e); gl = null; c.style.display = 'none'; return; }
    gl.useProgram(prog);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    ['uR', 'uT', 'uHz', 'uSunI', 'uRays', 'uFog', 'uStars', 'uPhoto', 'uVig', 'uTop', 'uMid', 'uBot', 'uSunC', 'uFogC', 'uSun', 'uM'].forEach(n => U[n] = gl.getUniformLocation(prog, n));
    c.addEventListener('webglcontextlost', e => { e.preventDefault(); gl = null; c.style.display = 'none'; });
  }
  Object.assign(cur, asVals(ENV.mist), { photo: 0 }); Object.assign(tgt, asVals(ENV.mist), { photo: 0 });
  init();
  function css() {
    const f = a => 'rgb(' + a.map(v => Math.round(clamp(v) * 255)).join(',') + ')';
    document.body.style.background = 'linear-gradient(to top,' + f(cur.bot) + ',' + f(cur.mid) + ' ' + (cur.hz * 100).toFixed(0) + '%,' + f(cur.top) + ')';
  }
  return {
    cur, tgt,
    get ok() { return !!gl; },
    resize() { if (!gl) return; sc = W > 1100 ? .5 : W > 700 ? .6 : .65; c.width = Math.max(2, Math.round(W * sc)); c.height = Math.max(2, Math.round(H * sc)); gl.viewport(0, 0, c.width, c.height); },
    preset(name, tc) { const e = ENV[name] || ENV.mist; Object.assign(tgt, asVals(e)); k = tc ? 1 / tc : 1.1; },
    photo(v) { tgt.photo = v; },
    frame(dt, t) {
      const a = 1 - Math.exp(-k * dt);
      for (const key in tgt) {
        const v = tgt[key];
        if (Array.isArray(v)) { for (let i = 0; i < v.length; i++) cur[key][i] += (v[i] - cur[key][i]) * a; }
        else cur[key] += (v - cur[key]) * (key === 'photo' ? 1 - Math.exp(-2.2 * dt) : a);
      }
      if (!gl) { if ((t * 4 | 0) % 2 === 0) css(); return; }
      gl.uniform2f(U.uR, c.width, c.height); gl.uniform1f(U.uT, t);
      gl.uniform1f(U.uHz, cur.hz); gl.uniform1f(U.uSunI, cur.sunI); gl.uniform1f(U.uRays, RM ? cur.rays * .6 : cur.rays); gl.uniform1f(U.uFog, cur.fog);
      gl.uniform1f(U.uStars, cur.stars); gl.uniform1f(U.uPhoto, cur.photo); gl.uniform1f(U.uVig, cur.vig);
      gl.uniform3fv(U.uTop, cur.top); gl.uniform3fv(U.uMid, cur.mid); gl.uniform3fv(U.uBot, cur.bot); gl.uniform3fv(U.uSunC, cur.sunC); gl.uniform3fv(U.uFogC, cur.fogC);
      gl.uniform2f(U.uSun, cur.sun[0], cur.sun[1]); gl.uniform2f(U.uM, P.nx, P.ny);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    /* cor do céu numa altura (0 = base, 1 = topo), útil para o mundo 2D combinar */
    col(y) { const a = y < cur.hz ? cur.bot : cur.mid, b = y < cur.hz ? cur.mid : cur.top, t = y < cur.hz ? y / cur.hz : (y - cur.hz) / (1 - cur.hz); return a.map((v, i) => lerp(v, b[i], t)); }
  };
})();
