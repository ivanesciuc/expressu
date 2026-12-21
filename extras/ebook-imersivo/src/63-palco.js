/* ===================== 3 · Os 3 As da Comunicação (o palco) ===================== */
/* figura de perfil, olhando para a direita. y = pés, s = altura, e = energia (0 encolhido, .5 confiante, 1 arrogante) */
function profile(x, y, s, e, o = {}) {
  const sl = clamp((.45 - e) / .45), ar = clamp((e - .62) / .38), wk = o.walk || 0, ph = o.ph || 0;
  const ink = o.col || '#0f241d';
  ctx.strokeStyle = ink; ctx.fillStyle = ink; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const hip = { x, y: y - s * .48 }, neck = { x: x + (sl * .13 - ar * .06) * s, y: y - (.84 - sl * .07) * s }, ctl = { x: x - sl * .11 * s + ar * .03 * s, y: y - .68 * s };
  const sw = Math.sin(ph) * .16 * wk, st = .05 + (1 - sl) * .04;
  ctx.lineWidth = s * .065;
  ctx.beginPath(); ctx.moveTo(hip.x, hip.y); ctx.lineTo(x + (st + sw) * s, y); ctx.moveTo(hip.x, hip.y); ctx.lineTo(x - (st + sw) * s * .6, y); ctx.stroke();
  ctx.lineWidth = s * .085; ctx.beginPath(); ctx.moveTo(hip.x, hip.y); ctx.quadraticCurveTo(ctl.x, ctl.y, neck.x, neck.y); ctx.stroke();
  if (ar > .02) { ctx.beginPath(); ctx.arc(neck.x + s * .045, neck.y + s * .12, s * .06 * (.5 + ar * .6), 0, TAU); ctx.fill(); }
  // braços
  ctx.lineWidth = s * .05; const sh = { x: neck.x - s * .01, y: neck.y + s * .05 };
  if (o.notes) { ctx.beginPath(); ctx.moveTo(sh.x, sh.y); ctx.lineTo(sh.x + s * .1, sh.y + s * .2); ctx.lineTo(sh.x + s * .2, sh.y + s * .16); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.fillRect(sh.x + s * .17, sh.y + s * .09, s * .1, s * .12); ctx.fillStyle = ink; }
  else if (ar > .3) { ctx.beginPath(); ctx.moveTo(sh.x, sh.y); ctx.lineTo(sh.x - s * .12, sh.y + s * .14); ctx.lineTo(hip.x + s * .02, hip.y - s * .02); ctx.stroke(); }
  else if (sl > .4) { ctx.beginPath(); ctx.moveTo(sh.x, sh.y); ctx.lineTo(sh.x + s * .05, sh.y + s * .2); ctx.lineTo(sh.x + s * .1, sh.y + s * .3); ctx.stroke(); }
  else { const a = o.arm || 0; ctx.beginPath(); ctx.moveTo(sh.x, sh.y); ctx.lineTo(sh.x + s * (.04 + sw * .4 + a * .12), sh.y + s * (.2 - a * .12)); ctx.lineTo(sh.x + s * (.07 + sw * .6 + a * .26), sh.y + s * (.36 - a * .24)); ctx.stroke(); }
  // cabeça
  const hd = { x: neck.x + s * (.035 + sl * .06 - ar * .015), y: neck.y - s * (.1 - sl * .045) };
  ctx.beginPath(); ctx.arc(hd.x, hd.y, s * .085, 0, TAU); ctx.fill();
  const ga = o.gaze != null ? o.gaze : lerp(1.05, .1, clamp(e / .5)) - ar * .42;
  const eye = { x: hd.x + s * .05, y: hd.y - s * .01 };
  return { eye, ga, hd, neck, chest: { x: lerp(hip.x, neck.x, .7) + s * .04, y: lerp(hip.y, neck.y, .62) } };
}
function seatedProfile(x, y, s, col, att, o = {}) {
  // virada para a esquerda (para o palco)
  const lean = (att - .5) * .5 - (o.back || 0) * .35, down = o.phone || 0;
  ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineCap = 'round';
  const hip = { x, y: y - s * .05 }, sh = { x: x - lean * s * .4, y: y - s * .62 + Math.abs(lean) * s * .05 };
  ctx.lineWidth = s * .26; ctx.beginPath(); ctx.moveTo(hip.x, hip.y); ctx.lineTo(sh.x, sh.y); ctx.stroke();
  ctx.lineWidth = s * .14; ctx.beginPath(); ctx.moveTo(hip.x, hip.y + s * .04); ctx.lineTo(hip.x - s * .32, hip.y + s * .06); ctx.lineTo(hip.x - s * .34, hip.y + s * .4); ctx.stroke();
  if (o.cross) { ctx.lineWidth = s * .1; ctx.beginPath(); ctx.moveTo(sh.x - s * .1, sh.y + s * .2); ctx.lineTo(sh.x + s * .1, sh.y + s * .24); ctx.stroke(); }
  const hx2 = sh.x - s * .06 - lean * s * .12 - down * s * .05, hy = sh.y - s * .25 + down * s * .12;
  ctx.beginPath(); ctx.arc(hx2, hy, s * .17, 0, TAU); ctx.fill();
  if (down > .05) glow(hx2 - s * .22, hy + s * .32, s * .55, '#bcd8ff', down * .7);
  if (o.glow) glow(hx2, hy, s * .7, '#ffd896', o.glow * .6);
  return { x: hx2, y: hy };
}

W_.palco = (() => {
  let mode = '', view = 'side', vf = 0, G = null, step = 0;
  const sp = { x: 0, tx: 0, e: .5, eT: .5, walk: 0, ph: 0, notes: 0, gaze: null, arm: 0, inT: -1, offstage: false };
  const mood = { v: .5, t: .5 };
  const aud = [];
  { const r = rng(5); for (let i = 0; i < 9; i++) aud.push({ row: i % 4 === 3 ? 3 : Math.floor(i / 2.5), j: i, off: r(), col: ['#2f4a40', '#5a3d33', '#3c4f63', '#4d3b52', '#2b3a33', '#6a4a35', '#384a42', '#51403a', '#2e3f4f'][i], att: .5, phone: 0, glow: 0, nz: r() }); }
  const bubbles = ['destino', 'cortes', 'história', 'ensaio', 'público', 'sala'].map((t, i) => ({ t, v: 1, tv: 1, i }));
  const heart = { v: 0, t: 0, flow: 0 };
  const look = { k: 0, love: 0, talk: 0, who: 4 };
  // palco visto de cima
  const top = { x: 0, y: 0, tx: 0, ty: 0, vx: 0, vy: 0, drag: false, still: 0, bases: [], trail: [], anx: 0, con: 0, demo: '', dt: 0, userBases: 0, wp: 0 };
  // a sala vista do palco
  const room = { people: [], quads: Array(9).fill(false), back: 0, aim: null, target: null, msg: '', warm: 0, touch: false };
  { const r = rng(91), skins = ['#efcfb6', '#d9a982', '#b57c58', '#8a5a3e', '#f3d9c6', '#c48b67'], shirts = ['#1f6f57', '#b8613d', '#3d5a80', '#6d597a', '#e0b04a', '#2f3e46', '#9c4a3c', '#4f772d'];
    const xs = [0, 1, 2, 3, 6, 9, 12, 17, 21, 27, 30, 34];
    for (let q = 0; q < 9; q++) for (let k = 0; k < 4; k++) { const id = q * 4 + k; room.people.push({ q, k, skin: skins[(id * 7) % 6], shirt: shirts[(id * 5) % 8], hair: r() < .5 ? '#2a1d16' : r() < .5 ? '#5a3b25' : '#1a1a1a', x0: (k % 2) * .5 + .25 + (r() - .5) * .12, y0: Math.floor(k / 2) * .5 + .3 + (r() - .5) * .08, x: false, conn: 0, connected: false, emb: 0, ret: 0, nz: r() }); }
    [1, 6, 10, 13, 19, 22, 26, 31, 33, 35].forEach(i => room.people[i].x = true); }
  function geo() {
    const A = safe(), sc = clamp(Math.min(A.h / 520, A.w / 760), .5, 1.35);
    const floor = A.y + A.h * .8, stageR = A.x + A.w * .4, stageY = floor - 46 * sc;
    return { A, sc, floor, stageR, stageY, mark: A.x + A.w * .26, hs: Math.min(A.h * .46, 260 * sc) };
  }
  function audPos(a) {
    const g = G, rowX = [.52, .66, .8, .93][a.row], x = g.A.x + g.A.w * rowX + (a.j % 2) * g.A.w * .045 - (a.row === 3 ? 0 : 0), y = g.floor - a.row * 16 * g.sc + (a.j % 2) * 6 * g.sc;
    return { x, y, s: (104 + a.row * 6) * g.sc * (a.j % 2 ? .92 : 1) };
  }
  function drawHall(dt, t) {
    const g = G, A = g.A, sc = g.sc;
    // parede e luzes
    const wall = ctx.createLinearGradient(0, A.y, 0, g.floor); wall.addColorStop(0, 'rgba(232,220,200,.0)'); wall.addColorStop(1, 'rgba(214,196,168,.55)');
    ctx.fillStyle = wall; ctx.fillRect(A.x, A.y, A.w, g.floor - A.y);
    // piso da plateia em degraus
    ctx.fillStyle = '#cdb898'; ctx.beginPath(); ctx.moveTo(g.stageR, g.floor); for (let r = 0; r < 4; r++) { const x = A.x + A.w * [.47, .61, .75, .88][r]; ctx.lineTo(x, g.floor - r * 16 * sc); ctx.lineTo(x + A.w * .14, g.floor - r * 16 * sc); }
    ctx.lineTo(A.x + A.w + 40, g.floor - 3 * 16 * sc); ctx.lineTo(A.x + A.w + 40, H); ctx.lineTo(g.stageR, H); ctx.fill();
    ctx.fillStyle = '#b89c78'; ctx.fillRect(A.x - 40, g.floor, A.w + 80, H - g.floor);
    // palco
    ctx.fillStyle = '#9b7653'; ctx.fillRect(A.x - 40, g.stageY, g.stageR - A.x + 40, g.floor - g.stageY);
    ctx.fillStyle = '#b48b63'; ctx.fillRect(A.x - 40, g.stageY - 8 * sc, g.stageR - A.x + 40, 9 * sc);
    // cortina
    ctx.fillStyle = '#01533f'; ctx.beginPath(); ctx.moveTo(A.x - 40, A.y - 20); ctx.lineTo(A.x + A.w * .1, A.y - 20); ctx.quadraticCurveTo(A.x + A.w * .07, A.y + A.h * .45, A.x + A.w * .095, g.stageY - 8 * sc); ctx.lineTo(A.x - 40, g.stageY - 8 * sc); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = 2; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(A.x - 40 + i * (A.w * .1 + 40) / 4, A.y); ctx.lineTo(A.x - 40 + i * (A.w * .1 + 40) / 4 - 4, g.stageY - 8 * sc); ctx.stroke(); }
    // foco de luz
    const lx = sp.x, cone = ctx.createLinearGradient(0, A.y, 0, g.stageY); cone.addColorStop(0, 'rgba(255,244,214,.05)'); cone.addColorStop(1, 'rgba(255,244,214,' + (.45 * (sp.offstage ? .4 : 1)) + ')');
    ctx.fillStyle = cone; ctx.beginPath(); ctx.moveTo(lx - 30 * sc, A.y - 10); ctx.lineTo(lx + 30 * sc, A.y - 10); ctx.lineTo(lx + 110 * sc, g.stageY - 4 * sc); ctx.lineTo(lx - 110 * sc, g.stageY - 4 * sc); ctx.fill();
    ctx.fillStyle = 'rgba(255,240,200,.5)'; ctx.beginPath(); ctx.ellipse(lx, g.stageY - 4 * sc, 110 * sc, 12 * sc, 0, 0, TAU); ctx.fill();
  }
  function drawSpeaker(dt, t) {
    const g = G;
    if (sp.inT >= 0) { sp.inT += dt; const k = clamp(sp.inT / 2.2); sp.x = lerp(g.A.x - 60, g.mark, ease(k)); sp.walk = k < 1 ? 1 : 0; if (k >= 1) sp.inT = -1; }
    else if (!sp.offstage) sp.x = damp(sp.x || g.mark, g.mark, 4, dt);
    if (sp.walk) sp.ph += dt * 7;
    sp.e = damp(sp.e, sp.eT, 4, dt); sp.notes = damp(sp.notes, mode === 'dj' && step === 0 ? 1 : 0, 4, dt);
    const r = profile(sp.x, g.stageY - 4 * g.sc, g.hs, sp.e, { walk: sp.walk, ph: sp.ph, notes: sp.notes > .5, gaze: sp.notes > .5 ? 1.1 : null, arm: look.talk * (.5 + .5 * Math.sin(t * 4)) });
    // olhar
    if (!sp.walk && !sp.offstage) {
      const len = g.A.w * .5, ga = sp.notes > .5 ? 1.1 : r.ga;
      let ex = r.eye.x + Math.cos(ga) * len, ey = r.eye.y + Math.sin(ga) * len;
      if (mode === 'olhou' && look.k > .01) { const a = aud[look.who], p = audPos(a); ex = lerp(ex, p.x - p.s * .1, look.k); ey = lerp(ey, p.y - p.s * .85, look.k); }
      const conf = 1 - Math.abs(sp.e - .52) * 2.4;
      ctx.setLineDash([3, 9]); ctx.lineDashOffset = -t * 30; ctx.strokeStyle = conf > .4 || mode === 'olhou' ? 'rgba(7,154,112,.85)' : 'rgba(184,97,61,.85)'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(r.eye.x, r.eye.y); ctx.lineTo(ex, ey); ctx.stroke(); ctx.setLineDash([]);
      if (look.love > .01) { const k = (t * .6) % 1; glow(lerp(r.eye.x, ex, k), lerp(r.eye.y, ey, k), 28, '#ffc0a0', look.love); glow(ex, ey, 60, '#ffd2b0', look.love * .6); }
      if (look.talk > .01) for (let i = 0; i < 3; i++) { const k = ((t * .8 + i / 3) % 1); ctx.strokeStyle = 'rgba(7,154,112,' + (1 - k) * look.talk + ')'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(r.eye.x, r.eye.y + 10, 20 + k * g.A.w * .3, -.45, .45); ctx.stroke(); }
    }
    return r;
  }
  function drawAud(dt, t) {
    const g = G, conf = 1 - Math.abs(sp.e - .52) * 2.4, arro = clamp((sp.e - .7) / .3);
    aud.slice().sort((a, b) => b.row - a.row || a.j - b.j).forEach(a => {
      const p = audPos(a);
      let tgt = mood.v + (a.nz - .5) * .25;
      if (mode === 'entrada') tgt = sp.inT >= 0 ? .5 : clamp(conf) * .9 + .1 + (a.nz - .5) * .2;
      a.att = damp(a.att, clamp(tgt), 2, dt);
      const ph = mode === 'entrada' ? (conf < .3 && !arro && a.nz < .55 ? 1 : 0) : (a.att < .38 && a.nz < .6 ? 1 : 0);
      a.phone = damp(a.phone, ph, 2.5, dt);
      a.glow = damp(a.glow, mode === 'olhou' && a.j === look.who ? look.love : (heart.flow * .6), 3, dt);
      seatedProfile(p.x, p.y, p.s, a.col, a.att, { phone: a.phone, back: mode === 'entrada' ? arro : 0, cross: mode === 'entrada' && arro > .5 && a.nz > .3, glow: a.glow });
    });
  }
  function drawBubbles(r, t) {
    const g = G;
    bubbles.forEach(b => {
      b.v = damp(b.v, b.tv, 6, .016); if (b.v < .02) return;
      const a = -2.6 + b.i * .42, R = g.hs * .55, x = r.hd.x + Math.cos(a) * R * 1.15 + R * .2, y = r.hd.y + Math.sin(a) * R * .7 - R * .15, rad = (26 + 4 * Math.sin(t * 2 + b.i)) * g.sc * b.v * 1.25;
      ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.strokeStyle = 'rgba(15,36,29,.25)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(x, y, rad, 0, TAU); ctx.fill(); ctx.stroke();
      label(b.t + '?', x, y, { s: 12.5 * g.sc * b.v + 2, c: '#55645d', w: 600 });
    });
  }
  function drawHeart(r, t) {
    if (heart.vis < .01) return;
    const g = G, s = g.hs * .2 * (1 + .04 * Math.sin(t * 3) * heart.v), x = r.chest.x + g.hs * .32, y = r.chest.y - g.hs * .1;
    ctx.save(); ctx.globalAlpha = heart.vis;
    const path = () => { ctx.beginPath(); ctx.moveTo(x, y + s * .9); ctx.bezierCurveTo(x - s * 1.6, y - s * .1, x - s * .7, y - s * 1.2, x, y - s * .45); ctx.bezierCurveTo(x + s * .7, y - s * 1.2, x + s * 1.6, y - s * .1, x, y + s * .9); ctx.closePath(); };
    path(); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fill();
    ctx.save(); path(); ctx.clip(); const lv = y + s * .9 - heart.v * s * 2.05;
    const gr = ctx.createLinearGradient(0, y - s, 0, y + s); gr.addColorStop(0, '#ffc36e'); gr.addColorStop(1, '#e8743f');
    ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(x - s * 2, y + s * 2); for (let i = 0; i <= 20; i++) { const xx = x - s * 2 + i * s * .2; ctx.lineTo(xx, lv + Math.sin(t * 3 + i) * s * .04); } ctx.lineTo(x + s * 2, y + s * 2); ctx.fill(); ctx.restore();
    path(); ctx.strokeStyle = '#b8613d'; ctx.lineWidth = 2.5; ctx.stroke();
    if (heart.v > .98) { glow(x, y, s * 3, '#ffc36e', .45); for (let i = 0; i < 2; i++) { const k = (t * .7 + i * .5) % 1; glow(lerp(x, r.eye.x, k), lerp(y - s * .4, r.eye.y + 12, k), 14, '#ffd28a', 1 - k); } }
    ctx.restore();
  }
  /* palco visto de cima */
  function drawTop(dt, t) {
    const A = safe(), sx = A.x + A.w * .06, sy = A.y + A.h * .04, sw = A.w * .88, sh = A.h * .6;
    top.r = { sx, sy, sw, sh };
    if (!top.x) { top.x = top.tx = sx + sw / 2; top.y = top.ty = sy + sh * .6; }
    ctx.fillStyle = '#c8a47d'; rr(sx, sy, sw, sh, 14); ctx.fill();
    ctx.strokeStyle = 'rgba(90,60,35,.25)'; ctx.lineWidth = 1; for (let i = 1; i < 12; i++) { ctx.beginPath(); ctx.moveTo(sx + 8, sy + i * sh / 12); ctx.lineTo(sx + sw - 8, sy + i * sh / 12); ctx.stroke(); }
    ctx.fillStyle = '#9b7653'; ctx.fillRect(sx, sy + sh - 8, sw, 8);
    label('palco', sx + 16, sy + 18, { s: 12, c: '#6b4a2e', al: 'left' }); label('plateia', sx + 16, sy + sh + 22, { s: 12, c: '#55645d', al: 'left' });
    // demonstrações
    top.dt += dt;
    if (top.demo === 'parado') { top.tx = sx + sw / 2; top.ty = sy + sh * .6; }
    else if (top.demo === 'ruido') { if (top.dt > .5) { top.dt = 0; top.tx = sx + 40 + Math.random() * (sw - 80); top.ty = sy + 40 + Math.random() * (sh - 80); } }
    else if (top.demo === 'ocupacao') { const pts = [[.25, .55], [.5, .4], [.75, .6]]; const cyc = top.dt % 9, k = Math.floor(cyc / 3), inMove = cyc % 3 < 1.1; const p = pts[inMove ? k : k]; top.tx = sx + sw * pts[k][0]; top.ty = sy + sh * pts[k][1]; }
    const mx = top.tx - top.x, my = top.ty - top.y, d = Math.hypot(mx, my), maxv = top.demo === 'ruido' ? 520 : 360;
    const v = Math.min(maxv, d * 5); const vx = d > 1 ? mx / d * v : 0, vy = d > 1 ? my / d * v : 0;
    top.vx = damp(top.vx, vx, 10, dt); top.vy = damp(top.vy, vy, 10, dt); top.x += top.vx * dt; top.y += top.vy * dt;
    const speed = Math.hypot(top.vx, top.vy), moving = speed > 25;
    top.trail.push({ x: top.x, y: top.y, t }); while (top.trail.length && t - top.trail[0].t > 2.5) top.trail.shift();
    if (moving) top.still = 0; else top.still += dt;
    if (top.still > 1.2 && !top.bases.some(b => Math.hypot(b.x - top.x, b.y - top.y) < 70) && top.bases.length < 6) { top.bases.push({ x: top.x, y: top.y, b: t, user: !top.demo }); Au.chime(top.bases.length % 6); if (!top.demo) top.userBases++; }
    top.anx = clamp(top.anx + dt * (moving ? .32 * Math.min(1, speed / 320) - (top.demo === 'ocupacao' ? .1 : 0) : -.22));
    const spread = top.bases.length, stale = top.still > 6 ? Math.min(1, (top.still - 6) / 6) : 0;
    const conT = clamp(Math.min(1, spread * .24) * (1 - top.anx * .8) - stale * .6 + (top.still > 0 && top.still < 6 && spread ? .1 : 0));
    top.con = damp(top.con, conT, 1.2, dt);
    setMeter($('#mCon'), top.con); setMeter($('#mAnx'), top.anx);
    const bt = $('#tBases'); if (bt) bt.textContent = top.userBases + (top.userBases === 1 ? ' base sua' : ' bases suas');
    if (mode === 'territorio' && top.userBases >= 3) unlock('Mover, parar, base. Você ocupou o palco.');
    // trilha e bases
    ctx.strokeStyle = 'rgba(184,97,61,.45)'; ctx.lineWidth = 3; ctx.beginPath(); top.trail.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.stroke();
    top.bases.forEach((b, i) => { const k = clamp((t - b.b) * 2); ctx.strokeStyle = 'rgba(7,154,112,.85)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(b.x, b.y, 26 * ease(k), 0, TAU); ctx.stroke(); ctx.fillStyle = 'rgba(7,154,112,.12)'; ctx.fill(); label(String(i + 1), b.x + 30, b.y - 22, { s: 12, c: '#01533f' }); });
    // você
    glow(top.x, top.y, 70, '#fff1c8', .5);
    ctx.fillStyle = '#0f241d'; ctx.beginPath(); ctx.arc(top.x, top.y, 15, 0, TAU); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(top.x, top.y + 8, 4, 0, TAU); ctx.fill();
    if (top.still > .2 && top.still < 1.2) { ctx.strokeStyle = 'rgba(7,154,112,.9)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(top.x, top.y, 22, -Math.PI / 2, -Math.PI / 2 + TAU * top.still / 1.2); ctx.stroke(); }
    // plateia
    const n = Math.max(8, Math.floor(sw / 34));
    for (let r = 0; r < 3; r++) for (let i = 0; i < n; i++) {
      const x = sx + (i + .5) * sw / n + (r % 2) * 8, y = sy + sh + 40 + r * 26, nz = ((i * 7 + r * 13) % 10) / 10;
      const c = mix3(mix3(hx('#a3aea8'), hx('#079a70'), clamp(top.con * 1.2 - nz * .3)), hx('#d98b66'), clamp(top.anx * 1.3 - nz * .4));
      const j = top.anx > .4 ? Math.sin(t * 20 + i + r) * top.anx * 1.5 : 0;
      ctx.fillStyle = rgb(c); ctx.beginPath(); ctx.arc(x + j, y, 9, 0, TAU); ctx.fill();
    }
  }
  /* a sala vista do palco */
  function drawRoom(dt, t) {
    const A = safe(), gw = Math.min(A.w * .96, A.h * 1.45), gh = gw / 1.45, gx = A.cx - gw / 2, gy = A.y + (A.h - gh) * .35;
    room.r = { gx, gy, gw, gh };
    const qw = gw / 3, qh = gh / 3, ps = Math.min(qw, qh) * .22;
    room.warm = damp(room.warm, room.quads.filter(Boolean).length / 9, 1.5, dt);
    ctx.fillStyle = rgb(mix3(hx('#e9e2d6'), hx('#ffe9c9'), room.warm), .9); rr(gx - 10, gy - 10, gw + 20, gh + 20, 18); ctx.fill();
    // alvo do olhar
    let tg = null;
    if (room.aim) { let best = 1e9; room.people.forEach(p => { const d = Math.hypot(room.aim.x - p.sx, room.aim.y - p.sy); if (d < ps * 1.1 && d < best) { best = d; tg = p; } }); }
    if (tg !== room.target) { if (room.target && !room.target.connected) room.target.conn = 0; room.target = tg; }
    room.people.forEach(p => {
      const qx = p.q % 3, qy = Math.floor(p.q / 3);
      p.sx = gx + qx * qw + p.x0 * qw; p.sy = gy + qy * qh + p.y0 * qh;
      const isT = p === tg;
      if (p.x && p.ret < 1) {
        if (isT) { p.emb = Math.min(1.5, p.emb + dt); if (p.emb > .5 && !p.embSaid) { p.embSaid = true; room.say('Ao corrigir quem está desligado, você só cria constrangimento. Conecte-se com quem está ao lado.'); Au.low(.1); } }
        else p.emb = Math.max(0, p.emb - dt * .5);
        if (p.retT && t > p.retT) { p.ret = Math.min(1, p.ret + dt * .8); if (p.ret >= 1 && !p.back) { p.back = true; room.back++; Au.chime(6, .15); room.upd(); } }
      } else if (isT && !p.connected) {
        p.conn = Math.min(1, p.conn + dt / 3); Au.level('murmur', .3);
        if (p.conn >= 1) { p.connected = true; Au.chime(Math.floor(Math.random() * 5)); emit({ x: p.sx, y: p.sy, r: ps * 2.2, life: 1.2, col: '#ffd896', grow: 1.4, a: .8 });
          if (!room.quads[p.q]) { room.quads[p.q] = true; }
          room.people.filter(o => o.q === p.q && o.x && !o.retT).forEach(o => o.retT = t + 1.2 + Math.random());
          room.upd();
        }
      }
    });
    // grade
    room.quads.forEach((c, q) => { if (!c) return; const qx = q % 3, qy = Math.floor(q / 3); ctx.fillStyle = 'rgba(7,154,112,.1)'; ctx.fillRect(gx + qx * qw + 3, gy + qy * qh + 3, qw - 6, qh - 6); label('✓', gx + (qx + 1) * qw - 16, gy + qy * qh + 16, { s: 16, c: '#079a70' }); });
    ctx.strokeStyle = 'rgba(15,36,29,.18)'; ctx.lineWidth = 2; ctx.setLineDash([6, 8]);
    for (let i = 1; i < 3; i++) { ctx.beginPath(); ctx.moveTo(gx + i * qw, gy); ctx.lineTo(gx + i * qw, gy + gh); ctx.moveTo(gx, gy + i * qh); ctx.lineTo(gx + gw, gy + i * qh); ctx.stroke(); }
    ctx.setLineDash([]);
    // pessoas
    room.people.forEach(p => {
      const dis = p.x && p.ret < 1 ? 1 - p.ret : 0, s = ps, x = p.sx, y = p.sy + Math.sin(t * 1.2 + p.nz * 9) * 1.2;
      if (p.connected) glow(x, y, s * 2.4, '#ffd896', .55 + .1 * Math.sin(t * 2 + p.nz * 5));
      ctx.fillStyle = p.shirt; ctx.beginPath(); ctx.ellipse(x, y + s * 1.25, s * 1.05, s * .62, 0, Math.PI, 0); ctx.fill();
      const hy = y + dis * s * .28, hx2 = x + dis * s * .1;
      ctx.fillStyle = p.skin; ctx.beginPath(); ctx.arc(hx2, hy, s * .62, 0, TAU); ctx.fill();
      ctx.fillStyle = p.hair; ctx.beginPath(); ctx.arc(hx2, hy - s * .1, s * .64, Math.PI * 1.05, Math.PI * 1.95); ctx.fill();
      ctx.fillStyle = '#1b1b1b';
      if (dis > .5) { ctx.fillRect(hx2 - s * .28, hy + s * .1, s * .16, 2); ctx.fillRect(hx2 + s * .12, hy + s * .1, s * .16, 2); glow(hx2, hy + s * 1.1, s * 1.1, '#bcd8ff', .5 * dis); }
      else { ctx.beginPath(); ctx.arc(hx2 - s * .2, hy + s * .02, s * .07, 0, TAU); ctx.arc(hx2 + s * .2, hy + s * .02, s * .07, 0, TAU); ctx.fill(); }
      if (p.connected || p.back) { ctx.strokeStyle = '#7a3a22'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(hx2, hy + s * .16, s * .2, .3, Math.PI - .3); ctx.stroke(); }
      if (p.emb > .4) { glow(hx2 - s * .32, hy + s * .2, s * .3, '#ff6a5a', clamp(p.emb - .3) * .6); glow(hx2 + s * .32, hy + s * .2, s * .3, '#ff6a5a', clamp(p.emb - .3) * .6); }
      if (p.conn > 0 && !p.connected) { ctx.strokeStyle = '#079a70'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(hx2, hy, s * .9, -Math.PI / 2, -Math.PI / 2 + TAU * p.conn); ctx.stroke(); }
    });
    // o seu olhar
    const you = { x: A.cx, y: Math.min(A.y + A.h - 22, gy + gh + 46) };
    label('você', you.x, you.y + 12, { s: 12, c: '#55645d', a: you.y > gy + gh + 14 ? 1 : 0 });
    if (room.aim) {
      ctx.setLineDash([3, 8]); ctx.strokeStyle = 'rgba(7,154,112,.7)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(you.x, you.y); ctx.lineTo(room.aim.x, room.aim.y); ctx.stroke(); ctx.setLineDash([]);
      soft(room.aim.x, room.aim.y, ps * 2.6, '#fff8e0', .55);
    }
  }
  room.say = m => { const el = $('#qMsg'); if (el) el.textContent = m; };
  room.upd = () => {
    const n = room.quads.filter(Boolean).length, el = $('#qCount'); if (el) el.textContent = n + ' de 9 quadrantes · ' + room.back + (room.back === 1 ? ' pessoa voltou' : ' pessoas voltaram');
    if (n === 9) { room.say('A sala inteira está com você. Ninguém foi corrigido.'); unlock(); Au.applause(.7, 2.5); }
    else if (room.back > 0) room.say('Viu? Você se conectou com o vizinho, e quem estava fora voltou sozinho.');
    else if (n > 0) room.say('Um quadrante conquistado. Agora vá para o próximo.');
  };
  return {
    init() {},
    dbg: () => ({ room, top }),
    start() { sp.x = 0; sp.offstage = false; },
    enter(bt, s) {
      mode = bt.k; step = s || 0;
      const nv = mode === 'territorio' ? 'top' : mode === 'sala' ? 'room' : 'side';
      if (nv !== view) { view = nv; vf = 1; }
      mood.t = mode === 'dj' ? (step ? .85 : .3) : mode === 'vespera' ? .35 : mode === 'coracao' ? .45 : .75;
      if (mode !== 'entrada') sp.eT = .5;
      look.k = 0; look.love = 0; look.talk = 0;
      heart.vis = mode === 'coracao' ? 1 : 0;
      if (mode === 'olhou') this.step(step);
      if (mode === 'territorio') { setTimeout(() => { setMeter($('#mCon'), top.con); setMeter($('#mAnx'), top.anx); }, 300); }
      if (mode === 'sala') setTimeout(() => room.upd(), 300);
      cv.classList.toggle('aim', mode === 'sala');
    },
    step(s) {
      step = s;
      if (mode === 'dj') mood.t = s ? .85 : .3;
      if (mode === 'olhou') { look.tk = s >= 1 ? 1 : 0; look.tl = s >= 2 ? 1 : 0; look.tt = s >= 3 ? 1 : 0; if (s === 1) Au.chime(2); if (s === 2) Au.chime(4); if (s === 3) Au.chime(6); }
    },
    posture(e) { sp.eT = e; },
    announce() { sp.inT = 0; sp.x = G ? G.A.x - 60 : -60; sp.offstage = false; },
    bubble(i, on) { bubbles[i].tv = on ? 0 : 1; if (on) { Au.pop(380 + i * 40); } const left = bubbles.filter(b => b.tv > .5).length; mood.t = .35 + (6 - left) * .09; return left; },
    fill(n) { heart.t = n / 3; heart.flow = n === 3 ? 1 : 0; if (n === 3) { mood.t = .95; Au.chime(5); } },
    demo(m) { top.demo = m; top.dt = 0; if (m) { top.bases = top.bases.filter(b => b.user); } },
    clearBases() { top.bases = []; top.userBases = 0; top.trail = []; },
    down(x, y) {
      if (view === 'top' && top.r) { top.demo = ''; $$('[data-demo]').forEach(b => b.setAttribute('aria-pressed', 'false')); top.drag = true; top.tx = clamp(x, top.r.sx + 16, top.r.sx + top.r.sw - 16); top.ty = clamp(y, top.r.sy + 16, top.r.sy + top.r.sh - 16); }
      if (view === 'room') { room.touch = true; room.aim = { x, y }; }
    },
    move(x, y, e) {
      if (view === 'top' && top.drag) { top.tx = clamp(x, top.r.sx + 16, top.r.sx + top.r.sw - 16); top.ty = clamp(y, top.r.sy + 16, top.r.sy + top.r.sh - 16); }
      if (view === 'room' && (e.pointerType === 'mouse' || room.touch)) room.aim = { x, y };
    },
    up(x, y, e) { top.drag = false; if (view === 'room' && e && e.pointerType !== 'mouse') { room.touch = false; room.aim = null; } },
    resetRoom() { room.quads = Array(9).fill(false); room.back = 0; room.people.forEach(p => Object.assign(p, { conn: 0, connected: false, emb: 0, ret: 0, retT: 0, back: false, embSaid: false })); room.upd(); room.say('Comece por qualquer quadrante.'); },
    key(e) { if (view === 'top' && /^Arrow/.test(e.key) && top.r) { top.demo = ''; const d = 40; if (e.key === 'ArrowLeft') top.tx -= d; if (e.key === 'ArrowRight') top.tx += d; if (e.key === 'ArrowUp') top.ty -= d; if (e.key === 'ArrowDown') top.ty += d; top.tx = clamp(top.tx, top.r.sx + 16, top.r.sx + top.r.sw - 16); top.ty = clamp(top.ty, top.r.sy + 16, top.r.sy + top.r.sh - 16); return true; } },
    frame(dt, t) {
      G = geo(); mood.v = damp(mood.v, mood.t, 1.5, dt);
      look.k = damp(look.k, look.tk || 0, 3, dt); look.love = damp(look.love, look.tl || 0, 2, dt); look.talk = damp(look.talk, look.tt || 0, 2, dt);
      heart.v = damp(heart.v, heart.t || 0, 2, dt); heart.vis = damp(heart.vis || 0, mode === 'coracao' ? 1 : 0, 3, dt);
      if (view === 'side') {
        drawHall(dt, t); const r = drawSpeaker(dt, t); drawAud(dt, t);
        if (mode === 'vespera' || bubbles.some(b => b.v > .05 && mode === 'vespera')) drawBubbles(r, t);
        drawHeart(r, t);
      } else if (view === 'top') drawTop(dt, t);
      else drawRoom(dt, t);
      if (mode !== 'sala' && mode !== 'entrada') Au.level('murmur', mode === 'dj' && step === 0 ? .5 : .2);
      if (vf > 0) { vf = Math.max(0, vf - dt * 1.8); ctx.fillStyle = 'rgba(242,245,240,' + vf + ')'; ctx.fillRect(0, 0, W, H); }
    },
    overlay(dt, t) { if (Math.random() < dt * 8) emit({ x: W * (.15 + Math.random() * .7), y: -10, vx: (Math.random() - .5) * 8, vy: 20 + Math.random() * 20, life: 6, r: 4 + Math.random() * 6, col: '#fff3d0', a: .5, fadeIn: 1 }); }
  };
})();

SC.push({
  id: 'tres-as', num: 3, title: 'Os 3 As da Comunicação', sub: 'O DJ, a entrada, o palco e a sala inteira', world: 'palco', env: 'hall',
  audio: { room: .8, murmur: .3, pad: .35, prog: 'hall' },
  beats: [
    { k: 'titulo', pos: 'lo', photo: 'plateia', dark: true,
      html: '<p class="k"><b>Parada 3</b> de 6</p><h1 class="big">Os 3 As da Comunicação</h1><p class="lede">O comunicador é como um DJ: lê a pista e controla a temperatura do ambiente. E a plateia lê três coisas nele.</p>' },
    { k: 'dj', pos: 'top', steps: 1,
      html: s => s === 0 ? '<p class="k">O DJ olha para a pista</p><p class="say">Como você vai ler o seu público, se o que mais te preocupa é você e o seu conteúdo?</p><p class="small">Repare para onde ele olha. E na temperatura da sala.</p>'
        : '<p class="k">O DJ olha para a pista</p><p class="say">O DJ sente quando a pista esfria e ajusta. Para ler as pessoas, <b>os olhos precisam estar livres</b>.</p>' },
    { k: 'vespera', pos: 'side', panel: true,
      html: '<p class="k">Checklist da véspera</p><h2>Prepare antes. Na hora, olhos livres.</h2><p class="small">Cada pendência é uma preocupação na cabeça de quem fala. Marque o que já está pronto para a sua próxima fala e veja o que acontece com o olhar.</p>' +
        '<ul class="checks">' + ['Sei o meu destino em uma frase.', 'Cortei o que não ajuda a chegar lá.', 'Escolhi a história e sei contar sem ler.', 'Ensaiei em voz alta o começo e o fim.', 'Perguntei ao organizador sobre o público.', 'Sei como é a sala e quanto tempo eu tenho.'].map((t, i) => '<li><label><input type="checkbox" data-vb="' + i + '"><span>' + t + '</span></label></li>').join('') + '</ul><p class="fb" id="vbFb" aria-live="polite"></p>',
      enter() { const v = store.get('vesp', []); $$('[data-vb]').forEach(c => { const i = +c.dataset.vb; c.checked = !!v[i]; W_.palco.bubble(i, c.checked);
        c.addEventListener('change', () => { v[i] = c.checked; store.set('vesp', v); const left = W_.palco.bubble(i, c.checked); $('#vbFb').textContent = left === 0 ? 'Olhos livres. Agora a sua atenção pode ir para as pessoas.' : ''; }); }); } },
    { k: 'olhou', pos: 'top', steps: 3,
      html: s => s === 0 ? '<p class="k">1º A · Atenção</p><p class="verse" style="margin:0 0 10px">“Jesus olhou para ele e o amou. ‘Falta-lhe uma coisa’, disse ele…”</p><p class="ref">Marcos 10:21 <span>· NVI</span></p>'
        : s === 1 ? '<p class="k">1º A · Atenção</p><h2 class="big" style="font-size:clamp(46px,7vw,96px)">Olhou.</h2>'
        : s === 2 ? '<p class="k">1º A · Atenção</p><h2 class="big" style="font-size:clamp(46px,7vw,96px)">Olhou. Amou.</h2>'
        : '<p class="k">1º A · Atenção</p><h2 class="big" style="font-size:clamp(46px,7vw,96px)">Olhou. Amou. Falou.</h2><p class="lede">A palavra vem por último. Quem fala sem olhar, fala para si mesmo. E a desatenção pode chegar a um ponto de desonra.</p>' },
    { k: 'entrada', pos: 'side', panel: true,
      html: () => '<p class="k">2º A · Atitude confiante</p><h2>Ajuste a entrada.</h2><p class="small">A atitude te apresenta antes de você falar. Escolha a postura, chame ao palco e repare no olhar e na plateia.</p>' +
        '<div class="row" style="margin-bottom:6px"><button class="chip" type="button" data-en=".08">Cabisbaixo</button><button class="chip" type="button" data-en=".52" aria-pressed="true">Confiante</button><button class="chip" type="button" data-en=".96">Arrogante</button></div>' +
        '<label class="sr" for="enR">Energia da entrada</label><input type="range" id="enR" min="0" max="100" value="52"><div class="scale3"><span>Falta de energia</span><span>Confiança</span><span>Excesso</span></div>' +
        '<div class="meter" id="enM"><span><b>O que a plateia sente</b><em id="enT" style="font-style:normal">Confiança</em></span><i></i></div>' +
        '<div class="row" style="margin-top:12px"><button class="btn solid" type="button" id="anun">Chamar ao palco</button></div><p class="small" style="margin-top:8px">Com som ligado, você ouve o anúncio: “Com vocês, ' + esc(Nome()) + '!”</p>',
      enter() {
        const r = $('#enR'), set = v => { r.value = Math.round(v * 100); W_.palco.posture(v); const conf = clamp(1 - Math.abs(v - .52) * 2.4); setMeter($('#enM'), conf);
          $('#enT').textContent = v < .3 ? 'Insegurança' : v > .74 ? 'Arrogância' : 'Confiança'; $$('[data-en]').forEach(b => b.setAttribute('aria-pressed', String(Math.abs(+b.dataset.en - v) < .12))); };
        r.addEventListener('input', () => set(r.value / 100)); $$('[data-en]').forEach(b => b.addEventListener('click', () => { set(+b.dataset.en); Au.tick(); }));
        $('#anun').addEventListener('click', () => { Au.speak('Com vocês, ' + Nome() + '!'); setTimeout(() => Au.applause(.9, 1.6), 900); W_.palco.announce(); });
        set(.52);
      } },
    { k: 'territorio', pos: 'side', panel: true, lock: 'Crie 3 bases: ande, pare e espere a base aparecer',
      html: '<p class="k">Pergunta da plateia · visto de cima</p><h2>E o movimento no palco?</h2><p class="small">Movimento sem padrão é ruído. Ficar parado o tempo todo também não funciona: o público se conecta com o que é vivo. <b>Mover, parar, base.</b> Arraste você pelo palco e pare um pouco em cada lugar.</p>' +
        '<div class="row"><button class="chip" type="button" data-demo="parado">Ver: parado</button><button class="chip" type="button" data-demo="ruido">Ver: ruído</button><button class="chip" type="button" data-demo="ocupacao">Ver: ocupação</button></div>' +
        '<div class="meter" id="mCon"><span><b>Conexão do público</b></span><i></i></div><div class="meter anx" id="mAnx"><span><b>Ansiedade do público</b></span><i></i></div><p class="small"><span id="tBases">0 bases suas</span> · <button class="link" type="button" id="tClr" style="min-height:0;padding:0">limpar</button></p>',
      enter() { $$('[data-demo]').forEach(b => b.addEventListener('click', () => { const on = b.getAttribute('aria-pressed') !== 'true'; $$('[data-demo]').forEach(x => x.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', String(on)); W_.palco.demo(on ? b.dataset.demo : ''); }));
        $('#tClr').addEventListener('click', () => W_.palco.clearBases()); } },
    { k: 'coracao', pos: 'side', panel: true,
      html: '<p class="k">3º A · Acreditar</p><h2>Pregue o que você vive.</h2><p class="small">Antes de comunicar, você precisa crer naquilo que vai dizer. Sem isso, atenção e atitude viram só performance. Pense na sua próxima fala e marque só o que for verdade hoje.</p>' +
        '<ul class="checks">' + ['Eu vivo isso. Não só sei.', 'Isso já mudou alguma coisa em mim.', 'Eu falaria disso mesmo sem ninguém aplaudir.'].map((t, i) => '<li><label><input type="checkbox" data-hc="' + i + '"><span>' + t + '</span></label></li>').join('') + '</ul>' +
        '<p class="fb" id="hcFb" aria-live="polite"></p>',
      enter() { const f = () => { const n = $$('[data-hc]').filter(c => c.checked).length; W_.palco.fill(n);
          $('#hcFb').innerHTML = n === 3 ? '<span style="font-family:var(--serif);font-style:italic">“…a sua boca fala do que está cheio o coração.”</span> <b>Lucas 6:45 · NVI</b>. Agora não é performance.' : n ? 'O coração está enchendo. Se algo ainda não é verdade, talvez seja por aí que a preparação começa.' : ''; };
        $$('[data-hc]').forEach(c => c.addEventListener('change', () => { Au.pop(300 + 60 * $$('[data-hc]').filter(x => x.checked).length); f(); })); f(); } },
    { k: 'sala', pos: 'side', panel: true, lock: 'Conquiste os 9 quadrantes',
      html: '<p class="k">Jogo · os quadrantes</p><h2>Conquiste a sala.</h2><p class="small">Você está no palco. Pouse o olhar em alguém atento e segure por <b>3 segundos</b>. Se trocar antes, a conexão não acontece. E quem está no celular? Experimente olhar para essa pessoa, e depois para quem está ao lado dela.</p>' +
        '<p style="font:600 15px/1.3 var(--sans);margin:10px 0 4px" id="qCount">0 de 9 quadrantes</p><p class="fb" id="qMsg" aria-live="polite">Comece por qualquer quadrante.</p><p><button class="link" type="button" id="qR">Recomeçar</button></p>',
      enter() { $('#qR').addEventListener('click', () => W_.palco.resetRoom()); } },
    { k: 'plateia', pos: 'c', calm: .55, panel: true,
      html: '<p class="k">Perguntas da plateia</p><h2>O que perguntaram depois.</h2>' +
        '<div style="text-align:left;max-width:640px;margin:0 auto"><p><b>E se eu tenho os 3 As e, mesmo assim, ninguém concorda comigo?</b><br>Talvez seja melhor trocar o pregador. É como um PhD em teologia tentando evangelizar num bar: ali, um evangelista com uma mensagem adaptada seria ouvido. Mensagem certa, para o público certo, pelo mensageiro certo.</p>' +
        '<p><b>Como falar quando tem alguém de alto escalão assistindo?</b><br>Antes de pregar, vá até essa pessoa e peça que ela ore com você e interceda por você. Quem intimidava passa a fazer parte do time. Quem está orando por você não está contra você.</p></div>' },
    { k: 'leve', pos: 'c', calm: .55, panel: true,
      html: '<p class="k">Em resumo</p><h2>Leve daqui.</h2><ol class="recap"><li>Como um DJ, leia a sala. Para isso, prepare-se na véspera e tenha os olhos livres.</li><li>Atenção: olhe, ame e só então fale.</li><li>Atitude: nem cabisbaixo, nem arrogante. No palco, mova-se, pare e estabeleça uma base.</li><li>Acreditar: pregue o que você vive.</li><li>Conquiste a sala quadrante por quadrante. Com quem está desligado, não corrija: conecte-se com o vizinho.</li></ol>' }
  ]
});
