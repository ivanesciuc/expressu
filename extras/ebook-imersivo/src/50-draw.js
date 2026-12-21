/* ===================== desenho ===================== */
const hx = h => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const mix3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const rgb = (c, a = 1) => 'rgba(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ',' + a + ')';
const skyRGB = y => Sky.col(y).map(v => v * 255);

/* brilho suave, reaproveitado por cor */
const GLOWS = {};
function glowImg(col) {
  if (GLOWS[col]) return GLOWS[col];
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const [r, gg, b] = hx(col), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.18, 'rgba(' + r + ',' + gg + ',' + b + ',.9)');
  gr.addColorStop(.45, 'rgba(' + r + ',' + gg + ',' + b + ',.28)'); gr.addColorStop(1, 'rgba(' + r + ',' + gg + ',' + b + ',0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); GLOWS[col] = c; return c;
}
const SOFTS = {};
function softImg(col) {
  if (SOFTS[col]) return SOFTS[col];
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const [r, gg, b] = hx(col), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(' + r + ',' + gg + ',' + b + ',1)'); gr.addColorStop(.5, 'rgba(' + r + ',' + gg + ',' + b + ',.35)'); gr.addColorStop(1, 'rgba(' + r + ',' + gg + ',' + b + ',0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); SOFTS[col] = c; return c;
}
function glow(x, y, r, col = '#ffe7a8', a = 1, add = true) {
  if (a <= .003 || r <= .5) return;
  ctx.globalCompositeOperation = add ? 'lighter' : 'source-over'; ctx.globalAlpha = clamp(a);
  ctx.drawImage(glowImg(col), x - r, y - r, r * 2, r * 2);
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
}
function soft(x, y, r, col, a = 1) {
  if (a <= .003 || r <= .5) return;
  ctx.globalAlpha = clamp(a); ctx.drawImage(softImg(col), x - r, y - r, r * 2, r * 2); ctx.globalAlpha = 1;
}

/* ruído 1D suave */
function n1(x, s = 0) { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); const h = k => { const v = Math.sin((k + s * 57.31) * 127.1) * 43758.5453; return v - Math.floor(v); }; return lerp(h(i), h(i + 1), u); }
function f1(x, s = 0) { return n1(x, s) * .55 + n1(x * 2.1, s + 3) * .28 + n1(x * 4.3, s + 7) * .17; }

/* cordilheiras com árvores, em camadas, com paralaxe */
function makeRidges(defs) {
  return defs.map((d, i) => {
    const r = rng(d.seed || (i + 1) * 97), trees = [];
    const tn = d.trees || 0;
    for (let k = 0; k < tn; k++) trees.push({ u: r(), h: .6 + r() * .8, kind: d.kind || (r() < .7 ? 'pine' : 'round') });
    return Object.assign({ par: .2 * (i + 1) }, d, { trees });
  });
}
function ridgeY(d, u) { return (d.y - d.amp * f1(u * d.freq + d.seed)) * H; }
function drawRidges(ridges, ox = 0, oy = 0, alphaMul = 1) {
  for (const d of ridges) {
    const px = ox * d.par * 40, py = oy * d.par * 14;
    ctx.save(); ctx.translate(px, py);
    ctx.fillStyle = d.col; ctx.globalAlpha = (d.a == null ? 1 : d.a) * alphaMul;
    ctx.beginPath(); ctx.moveTo(-60, H + 40);
    for (let x = -60; x <= W + 60; x += 8) ctx.lineTo(x, ridgeY(d, (x + 60) / (W + 120)));
    ctx.lineTo(W + 60, H + 40); ctx.closePath(); ctx.fill();
    for (const t of d.trees) {
      const x = -60 + t.u * (W + 120), y = ridgeY(d, t.u) + 3, h = t.h * d.th * H;
      if (t.kind === 'pine') pine(x, y, h, d.col); else roundTree(x, y, h, d.col);
    }
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}
function pine(x, y, h, col) {
  ctx.fillStyle = col; ctx.beginPath();
  const w = h * .34;
  ctx.moveTo(x, y - h);
  ctx.lineTo(x + w * .45, y - h * .62); ctx.lineTo(x + w * .3, y - h * .62);
  ctx.lineTo(x + w * .75, y - h * .28); ctx.lineTo(x + w * .5, y - h * .28);
  ctx.lineTo(x + w, y); ctx.lineTo(x - w, y);
  ctx.lineTo(x - w * .5, y - h * .28); ctx.lineTo(x - w * .75, y - h * .28);
  ctx.lineTo(x - w * .3, y - h * .62); ctx.lineTo(x - w * .45, y - h * .62);
  ctx.closePath(); ctx.fill();
}
function roundTree(x, y, h, col) {
  ctx.fillStyle = col;
  ctx.fillRect(x - h * .03, y - h * .45, h * .06, h * .46);
  ctx.beginPath(); ctx.arc(x, y - h * .62, h * .3, 0, TAU); ctx.arc(x - h * .2, y - h * .5, h * .2, 0, TAU); ctx.arc(x + h * .21, y - h * .52, h * .22, 0, TAU); ctx.fill();
}

/* pessoas */
function bust(x, y, s, col, o = {}) {
  // y = base dos ombros; s = altura da cabeça aos ombros
  const lean = o.lean || 0, turn = o.turn || 0, hy = y - s * .78 - (o.up || 0) * s * .1;
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.moveTo(x - s * .5, y + s * .25);
  ctx.quadraticCurveTo(x - s * .52, y - s * .3, x - s * .12 + lean * s * .1, y - s * .36);
  ctx.lineTo(x + s * .12 + lean * s * .1, y - s * .36);
  ctx.quadraticCurveTo(x + s * .52, y - s * .3, x + s * .5, y + s * .25);
  ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.arc(x + lean * s * .18 + turn * s * .06, hy, s * .25, 0, TAU); ctx.fill();
  if (o.arms) {
    ctx.strokeStyle = col; ctx.lineWidth = s * .14; ctx.lineCap = 'round';
    const a = o.arms;
    [-1, 1].forEach(sd => { ctx.beginPath(); ctx.moveTo(x + sd * s * .36, y - s * .2); ctx.lineTo(x + sd * s * (.42 + .2 * a), y - s * (.2 + .9 * a)); ctx.stroke(); });
  }
  if (o.phone) glow(x + s * .05, y - s * .2, s * .7, '#bcd8ff', o.phone * .55);
}
function walker(x, y, s, col, ph = 0, o = {}) {
  // y = pés; s = altura total
  const sw = Math.sin(ph) * .22 * (o.walk == null ? 1 : o.walk);
  ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineCap = 'round';
  ctx.lineWidth = s * .1;
  const hip = y - s * .46, sh = y - s * .78;
  ctx.beginPath(); ctx.moveTo(x, hip); ctx.lineTo(x + sw * s, y); ctx.moveTo(x, hip); ctx.lineTo(x - sw * s, y); ctx.stroke();
  ctx.lineWidth = s * .16; ctx.beginPath(); ctx.moveTo(x, hip); ctx.lineTo(x + (o.lean || 0) * s * .1, sh); ctx.stroke();
  ctx.lineWidth = s * .08;
  const ar = o.arms || 0;
  ctx.beginPath();
  ctx.moveTo(x, sh + s * .04); ctx.lineTo(x - sw * s * .8 - ar * s * .2, sh + s * (.3 - ar * .62));
  ctx.moveTo(x, sh + s * .04); ctx.lineTo(x + sw * s * .8 + ar * s * .2, sh + s * (.3 - ar * .62)); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + (o.lean || 0) * s * .14, y - s * .9, s * .1, 0, TAU); ctx.fill();
}

/* partículas globais */
const PT = [];
function emit(p) { if (PT.length > 900) return; PT.push(Object.assign({ x: 0, y: 0, vx: 0, vy: 0, life: 1, age: 0, r: 3, col: '#ffe7a8', g: 0, drag: .985, a: 1, add: true }, p)); }
function stepParts(dt) {
  for (let i = PT.length - 1; i >= 0; i--) {
    const p = PT[i]; p.age += dt;
    if (p.age >= p.life) { if (p.done) p.done(p); PT.splice(i, 1); continue; }
    const dr = Math.pow(p.drag, dt * 60);
    if (p.to) { const tx = typeof p.to === 'function' ? p.to() : p.to, dx = tx.x - p.x, dy = tx.y - p.y, d = Math.hypot(dx, dy) || 1, k = p.pull || 900;
      p.vx += dx / d * k * dt; p.vy += dy / d * k * dt; if (d < (p.catch || 14)) { p.age = p.life; } }
    p.vx *= dr; p.vy = p.vy * dr + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt;
  }
}
function drawParts() {
  for (const p of PT) {
    const k = 1 - p.age / p.life, a = p.a * (p.fadeIn ? Math.min(1, p.age / p.fadeIn) : 1) * (p.flat ? 1 : k);
    if (p.add) glow(p.x, p.y, p.r * (p.grow ? 1 + p.age * p.grow : 1), p.col, a);
    else soft(p.x, p.y, p.r, p.col, a);
  }
}

/* poeira de luz que flutua no ar */
function makeMotes(n, seed = 7) { const r = rng(seed); return Array.from({ length: n }, () => ({ x: r(), y: r(), z: .3 + r() * .7, ph: r() * TAU, sp: .2 + r() * .6 })); }
function drawMotes(m, t, col = '#fff0c0', a = .8, area) {
  const A = area || { x: 0, y: 0, w: W, h: H };
  for (const p of m) {
    const x = A.x + ((p.x + Math.sin(t * .05 * p.sp + p.ph) * .03 + t * .004 * p.sp) % 1) * A.w - P.nx * 18 * p.z;
    const y = A.y + ((p.y + Math.cos(t * .04 * p.sp + p.ph) * .04 - t * .006 * p.sp + 10) % 1) * A.h - P.ny * 10 * p.z;
    const tw = .5 + .5 * Math.sin(t * (1 + p.sp) + p.ph * 3);
    glow(x, y, 4 + p.z * 9, col, a * tw * p.z);
  }
}

/* texto no canvas */
function label(t, x, y, o = {}) {
  ctx.font = (o.w || 600) + ' ' + (o.s || 14) + 'px "Inter Tight",system-ui,sans-serif';
  ctx.textAlign = o.al || 'center'; ctx.textBaseline = o.bl || 'middle';
  const ga = ctx.globalAlpha, a = ga * (o.a == null ? 1 : o.a); if (a <= .003) return;
  ctx.globalAlpha = a;
  if (o.halo) { ctx.lineWidth = 4; ctx.strokeStyle = o.halo; ctx.lineJoin = 'round'; ctx.strokeText(t, x, y); }
  ctx.fillStyle = o.c || '#0f241d'; ctx.fillText(t, x, y); ctx.globalAlpha = ga;
}
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); }
