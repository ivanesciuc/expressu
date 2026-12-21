/* ===================== 6 · Foco e Conexão em Movimento (a trilha) ===================== */
W_.trilha = (() => {
  let mode = '', view = 'walk', vf = 0, G = null;
  const trees = [], walkers = [];
  const st = { pace: 5, speed: 0, vpx: 0, vpxT: 0, drift: 0, hold: false, hStart: 0, lastIn: 0, period: 0, lung: 0, state: 'idle', anx: 0, conns: 0, holdPassed: 0, face: 0, timer: 0, tLen: 60, run: false, blink: 0, lead: true, sync: 0, syncAcc: 0, syncN: 0, rodaA: 0, rodaV: 0, rodaI: -1, qn: 0, clear: 0 };
  const trailA = [], trailB = []; let partner = { x: 0, y: 0 };
  { const r = rng(66); for (let i = 0; i < 56; i++) trees.push({ side: i % 2 ? 1 : -1, off: 1.6 + r() * 5, z: 2.2 + r() * 32, h: 4.5 + r() * 3.5, w: .25 + r() * .2, c: r(), pine: r() < .55 }); }
  function geo() { const A = safe(), hz = A.y + A.h * .4; return { A, hz, f: Math.min(A.w, A.h * 1.4) * .55, camH: 1.6 }; }
  function proj(x, z) { const g = G; return { x: g.A.cx + st.vpx + x * g.f / z, y: g.hz + g.camH * g.f / z, k: g.f / z }; }
  const bpm = p => 4 + p * 2;
  function breathState() {
    const el = $('#brS'), tx = $('#brT'); if (!el) return;
    const P = 60 / bpm(st.pace);
    let s = 'idle';
    if (st.period && now - st.lastIn < Math.max(P, st.period) * 2.2) { const d = P / st.period; s = d > 1.35 ? 'anx' : d < .7 ? 'short' : 'ok'; }
    if (s !== st.state) {
      st.state = s;
      const M = { idle: ['No ritmo do círculo.', 'Segure para inspirar e solte para expirar, acompanhando o círculo que pulsa no ponto de foco.'], ok: ['Em equilíbrio.', 'O fôlego acompanha o passo. Dá para caminhar assim por muito tempo.'],
        anx: ['Ansiedade.', 'O fôlego está mais acelerado que o passo: você respira como quem corre. O corpo fica em alerta sem motivo.'], short: ['Sem fôlego.', 'O passo pede mais ar do que você está dando. Esse ritmo não se sustenta.'] };
      el.textContent = M[s][0]; tx.textContent = M[s][1]; el.style.color = s === 'ok' ? 'var(--moss)' : s === 'idle' ? 'var(--ink)' : 'var(--clay)';
      Au.heart(s === 'anx' ? 118 : 0, .45); Sky.tgt.vig = s === 'anx' ? .7 : .22;
    }
  }
  function drawWalk(dt, t) {
    const g = G, A = g.A;
    // chão e trilha
    const gr = ctx.createLinearGradient(0, g.hz, 0, H); gr.addColorStop(0, '#b9cfae'); gr.addColorStop(1, '#6f9a66'); ctx.fillStyle = gr; ctx.fillRect(0, g.hz, W, H - g.hz);
    const vp = { x: A.cx + st.vpx, y: g.hz };
    ctx.fillStyle = '#d9c9a3'; ctx.beginPath(); ctx.moveTo(vp.x - 4, vp.y); ctx.lineTo(vp.x + 4, vp.y); ctx.lineTo(A.cx + st.vpx * .2 + A.w * .32, H + 10); ctx.lineTo(A.cx + st.vpx * .2 - A.w * .32, H + 10); ctx.fill();
    // ponto de foco
    const fa = st.state === 'anx' ? .45 : 1;
    glow(vp.x + st.drift * 60, vp.y - 26, 120, '#fff0c0', .7 * fa); glow(vp.x + st.drift * 60, vp.y - 26, 26, '#ffffff', fa);
    if (mode === 'foco') {
      const P = 60 / bpm(st.pace), k = .5 - .5 * Math.cos((t % P) / P * TAU);
      ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(vp.x, vp.y - 26, 34 + k * 50, 0, TAU); ctx.stroke();
      st.lung = damp(st.lung, st.hold ? 1 : 0, st.hold ? 1.2 : 1.6, dt);
      ctx.fillStyle = 'rgba(7,154,112,.28)'; ctx.beginPath(); ctx.arc(vp.x, vp.y - 26, 30 + st.lung * 54, 0, TAU); ctx.fill();
      label(st.hold ? 'inspire' : 'expire', vp.x, vp.y + 52, { s: 13, c: '#01533f' });
      breathState();
    }
    // árvores
    trees.sort((a, b) => b.z - a.z);
    for (const tr of trees) {
      tr.z -= st.speed * dt; if (tr.z < 1.6) { tr.z += 32.6; tr.off = 1.6 + Math.random() * 5; }
      if (tr.z < 2.2) continue;
      const p = proj(tr.side * tr.off, tr.z), k = p.k, h = tr.h * k, w = tr.w * k, fog = clamp((tr.z - 4) / 28), near = smooth(2.2, 4.5, tr.z);
      ctx.globalAlpha = near;
      const col = rgb(mix3(hx(tr.pine ? '#2d5e45' : '#3f7a52'), skyRGB(.45), fog * .85));
      ctx.fillStyle = rgb(mix3(hx('#5a4634'), skyRGB(.45), fog * .85)); ctx.fillRect(p.x - w / 2, p.y - h * .45, w, h * .45);
      ctx.fillStyle = col;
      if (tr.pine) pine(p.x, p.y - h * .2, h * .95, col); else { ctx.beginPath(); ctx.arc(p.x, p.y - h * .65, h * .3, 0, TAU); ctx.arc(p.x - h * .18, p.y - h * .5, h * .2, 0, TAU); ctx.arc(p.x + h * .18, p.y - h * .52, h * .22, 0, TAU); ctx.fill(); }
      ctx.globalAlpha = 1;
    }
    // pessoas no caminho
    if (mode === 'conexoes') {
      if (!walkers.length || walkers[walkers.length - 1].z < 22) walkers.push({ x: (Math.random() < .5 ? -1 : 1) * (.5 + Math.random() * .5), z: 32, done: false, look: 0, col: ['#1f6f57', '#b8613d', '#3d5a80', '#6d597a', '#9c4a3c'][Math.floor(Math.random() * 5)], ph: Math.random() * 6 });
      for (let i = walkers.length - 1; i >= 0; i--) {
        const w = walkers[i]; w.z -= (st.speed + 2.2) * dt; w.ph += dt * 7;
        if (w.z < .8) { if (st.hold && w.held && !w.done) { st.holdPassed = st.holdPassed || now; } walkers.splice(i, 1); continue; }
        const inWin = w.z < 9 && w.z > 1.6; w.look = damp(w.look, inWin ? 1 : 0, 4, dt);
        if (inWin && st.hold) { w.held = (w.held || 0) + dt; }
        if (w.z <= 1.6 && !w.passed) { w.passed = true; w.passT = now; }
        const p = proj(w.x, w.z), s = 1.75 * p.k;
        walker(p.x, p.y, s, w.col, w.ph, { walk: 1 });
        if (w.look > .05) { glow(p.x - s * .03, p.y - s * .9, s * .05 + 4, '#ffffff', w.look); glow(p.x + s * .03, p.y - s * .9, s * .05 + 4, '#ffffff', w.look); if (w.held > .3 && st.hold) { ctx.setLineDash([3, 7]); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(A.cx, H - 10); ctx.lineTo(p.x, p.y - s * .9); ctx.stroke(); ctx.setLineDash([]); st.vpxT = clamp(-w.x * 160 * (9 - w.z) / 9, -200, 200); } }
        if (w.passed && !w.done && w.held > .6) { if (!st.hold && now - w.passT < 1.6) { w.done = true; st.conns++; Au.chime(st.conns % 7); const c = $('#cnN'); if (c) c.textContent = st.conns; const f = $('#cnF'); if (f) f.textContent = 'Conexão. Quando um quebrou o olhar, o outro também, e você voltou para o foco.'; if (st.conns >= 5) unlock('Cinco conexões sem perder o rumo.'); }
          else if (st.hold && now - w.passT > 1.2) { w.done = true; st.drift = 1; Au.low(); const f = $('#cnF'); if (f) f.textContent = 'Você segurou o olhar depois que a pessoa passou e mudou de caminho. Solte quando ela quebrar o olhar e volte para o foco.'; } }
      }
      if (!st.hold) st.vpxT = 0;
    } else st.vpxT = 0;
    st.drift = damp(st.drift, 0, .5, dt); st.vpx = damp(st.vpx, st.vpxT + st.drift * 220, 2.5, dt);
  }
  function drawFace(dt, t) {
    const A = safe(), cx = A.cx, cy = A.y + A.h * .5, R = Math.min(A.w, A.h) * .28;
    glow(cx, cy, R * 2.6, '#fff1d6', .55);
    ctx.fillStyle = '#3d5a80'; ctx.beginPath(); ctx.ellipse(cx, cy + R * 1.75, R * 1.35, R * .8, 0, Math.PI, 0); ctx.fill();
    const br = Math.sin(t * 1.1) * R * .012;
    ctx.fillStyle = '#c99a7a'; ctx.beginPath(); ctx.ellipse(cx, cy + br, R * .8, R * .95, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#2a1d16'; ctx.beginPath(); ctx.ellipse(cx, cy - R * .35, R * .86, R * .7, 0, Math.PI * 1.02, Math.PI * 1.98); ctx.fill();
    st.blink -= dt; if (st.blink < -3.5 - Math.random() * 3) st.blink = .14;
    const eo = st.blink > 0 ? .1 : 1, ex = R * .3, ey = cy + R * .02 + br;
    [-1, 1].forEach(sd => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(cx + sd * ex, ey, R * .14, R * .09 * eo, 0, 0, TAU); ctx.fill(); if (eo > .5) { ctx.fillStyle = '#3a2a20'; ctx.beginPath(); ctx.arc(cx + sd * ex + P.nx * R * .03, ey + P.ny * R * .02, R * .065, 0, TAU); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx + sd * ex + R * .02, ey - R * .02, R * .02, 0, TAU); ctx.fill(); } });
    ctx.strokeStyle = '#8a5a44'; ctx.lineWidth = R * .03; ctx.beginPath(); ctx.arc(cx, cy + R * .42 + br, R * .2, .25, Math.PI - .25); ctx.stroke();
    if (st.run) {
      st.timer -= dt; const el = $('#psClk'); if (el) { const v = Math.max(0, Math.ceil(st.timer)); el.textContent = Math.floor(v / 60) + ':' + String(v % 60).padStart(2, '0'); }
      const k = 1 - st.timer / st.tLen; ctx.strokeStyle = 'rgba(7,154,112,.5)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy, R * 1.35, -Math.PI / 2, -Math.PI / 2 + TAU * k); ctx.stroke();
      if (st.timer <= 0) { st.run = false; Au.heart(0); Au.mix(SC[sceneIndex('movimento')].audio); Au.chime(4); Au.chime(6); const b = $('#psGo'); if (b) b.textContent = 'De novo'; const f = $('#psF'); if (f) f.textContent = 'O tempo acabou. Agradeça com um aceno. Depois, conte ao outro o que veio à sua mente.'; }
    }
  }
  function drawMirror(dt, t) {
    const A = safe(), mx = A.cx;
    ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(mx - 1, A.y + 10, 2, A.h - 20);
    glow(mx, A.y + A.h / 2, A.h * .5, '#e9fff6', .25);
    label('você', A.x + A.w * .25, A.y + 18, { s: 13, c: '#01533f' }); label('o seu par', A.x + A.w * .75, A.y + 18, { s: 13, c: '#01533f' });
    let me = P.has ? { x: Math.min(P.x, mx - 10), y: clamp(P.y, A.y + 10, A.y + A.h - 10) } : { x: A.x + A.w * .25 + Math.sin(t * .7) * 40, y: A.cy + Math.cos(t * .9) * 60 };
    if (st.lead) { const tx = 2 * mx - me.x, ty = me.y; partner.x = damp(partner.x || tx, tx, 5, dt); partner.y = damp(partner.y || ty, ty, 5, dt); }
    else { partner.x = A.x + A.w * .75 + A.w * .17 * Math.sin(t * .85); partner.y = A.cy + A.h * .32 * Math.sin(t * 1.27 + .6); }
    const tgt = { x: 2 * mx - partner.x, y: partner.y }, d = Math.hypot(me.x - tgt.x, me.y - tgt.y), sync = P.has ? clamp(1 - d / (A.h * .45)) : 0;
    st.sync = damp(st.sync, sync, 2, dt);
    const el = $('#mirS'); if (el) { el.textContent = Math.round(st.sync * 100) + '%'; setMeter($('#mirM'), st.sync); }
    trailA.push({ x: me.x, y: me.y }); trailB.push({ x: partner.x, y: partner.y }); if (trailA.length > 40) { trailA.shift(); trailB.shift(); }
    [[trailA, '#079a70'], [trailB, '#b8613d']].forEach(([tr, c]) => { ctx.strokeStyle = c; ctx.lineCap = 'round'; for (let i = 1; i < tr.length; i++) { ctx.globalAlpha = i / tr.length * .6; ctx.lineWidth = 2 + i / tr.length * 8; ctx.beginPath(); ctx.moveTo(tr[i - 1].x, tr[i - 1].y); ctx.lineTo(tr[i].x, tr[i].y); ctx.stroke(); } ctx.globalAlpha = 1; });
    glow(me.x, me.y, 46, '#c9ffe3', 1); glow(partner.x, partner.y, 46, '#ffd2b8', 1);
    if (!st.lead) { ctx.strokeStyle = 'rgba(7,154,112,.5)'; ctx.setLineDash([3, 6]); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(tgt.x, tgt.y, 22, 0, TAU); ctx.stroke(); ctx.setLineDash([]); }
    if (st.sync > .85 && Math.random() < dt * 4) emit({ x: mx, y: (me.y + partner.y) / 2, vx: (Math.random() - .5) * 40, vy: -30 - Math.random() * 40, life: 1.6, r: 8, col: '#fff1c4' });
  }
  function drawRoda(dt, t) {
    const A = safe(), cx = A.cx, cy = A.y + A.h * .5, R = Math.min(A.w, A.h) * .34;
    glow(cx, cy, R * .7, '#fff1c8', .5);
    st.rodaA += st.rodaV * dt; st.rodaV *= Math.pow(.35, dt);
    if (st.rodaV < .25 && st.rodaV > 0 && st.rodaI < 0) { st.rodaV = 0; st.rodaI = ((Math.round(st.rodaA / (TAU / 8)) % 8) + 8) % 8; W_.trilha.onPick && W_.trilha.onPick(st.rodaI); }
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * TAU - Math.PI / 2, x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R, on = st.rodaI === i;
      if (on) glow(x, y, 70, '#ffd27a', .9);
      ctx.fillStyle = ['#1f6f57', '#b8613d', '#3d5a80', '#6d597a', '#9c4a3c', '#4f772d', '#e0b04a', '#2f3e46'][i];
      ctx.beginPath(); ctx.arc(x, y, 22, 0, TAU); ctx.fill(); ctx.fillStyle = '#e3b08a'; ctx.beginPath(); ctx.arc(x - Math.cos(a) * 6, y - Math.sin(a) * 6, 11, 0, TAU); ctx.fill();
    }
    const la = st.rodaA - Math.PI / 2; glow(cx + Math.cos(la) * R * .62, cy + Math.sin(la) * R * .62, 34, '#fff3c4', 1);
    ctx.strokeStyle = 'rgba(255,243,196,.8)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(la) * R * .62, cy + Math.sin(la) * R * .62); ctx.stroke();
  }
  return {
    init() {},
    start() { st.conns = 0; },
    enter(bt, s) {
      mode = bt.k;
      const nv = mode === 'parar' ? 'face' : mode === 'espelho' ? 'mirror' : mode === 'roda' ? 'roda' : 'walk';
      if (nv !== view) { view = nv; vf = 1; }
      st.pace = mode === 'foco' ? st.pace : mode === 'conexoes' ? 4 : mode === 'sem' || mode === 'leve' ? 1.2 : 3;
      if (mode !== 'foco') { Au.heart(0); Sky.tgt.vig = .22; st.state = 'idle'; }
      if (mode === 'conexoes') { walkers.length = 0; const c = $('#cnN'); if (c) c.textContent = st.conns; if (st.conns >= 5) unlock(); }
      if (mode === 'parar') { st.run = false; }
      cv.classList.toggle('aim', mode === 'espelho');
      P.has = false;
    },
    pace(p) { st.pace = p; st.period = 0; st.state = ''; Au.tick(); },
    hold(on) {
      if (on) { if (st.lastIn) st.period = now - st.lastIn; st.lastIn = now; st.hold = true; if (mode === 'foco') Au.breath('in', 60 / bpm(st.pace) / 2); }
      else { st.hold = false; if (mode === 'foco') Au.breath('out', 60 / bpm(st.pace) / 2); }
    },
    silence(len) {
      if (st.run) { st.run = false; Au.heart(0); Au.mix(SC[sceneIndex('movimento')].audio); return false; }
      st.tLen = len; st.timer = len; st.run = true; Au.mix({ wind: .25, pad: 0 }); Au.heart(58, .25); return true;
    },
    mirror(lead) { st.lead = lead; trailA.length = 0; trailB.length = 0; },
    spin() { st.rodaV = 9 + Math.random() * 6; st.rodaI = -1; Au.whoosh(.12); },
    frame(dt, t) {
      G = geo();
      const target = view === 'walk' ? st.pace * .95 : 0; st.speed = damp(st.speed, target, 1.5, dt);
      if (view === 'walk') drawWalk(dt, t); else if (view === 'face') drawFace(dt, t); else if (view === 'mirror') drawMirror(dt, t); else drawRoda(dt, t);
      if (vf > 0) { vf = Math.max(0, vf - dt * 1.8); ctx.fillStyle = 'rgba(242,245,240,' + vf + ')'; ctx.fillRect(0, 0, W, H); }
    },
    key(e) { if ((mode === 'foco' || mode === 'conexoes') && e.key === ' ') { if (!e.repeat && !st.hold) { this.hold(true); $('#brH') && $('#brH').classList.add('on'); } return true; } },
    overlay(dt, t) { if (Math.random() < dt * 6) emit({ x: Math.random() * W, y: H * Math.random(), vx: 4, vy: -4, life: 5, r: 3 + Math.random() * 4, col: '#fff3d0', a: .7, fadeIn: 1 }); }
  };
})();
addEventListener('keyup', e => { if (e.key === ' ' && cur.w === 'trilha') { const tg = e.target; if (tg.closest && tg.closest('input,textarea,button')) return; W_.trilha.hold(false); $('#brH') && $('#brH').classList.remove('on'); } });

const RODA = ['O que você sentiu?', 'O que você viu?', 'O que você pensou?', 'Como foi a interação com a outra pessoa?'];
SC.push({
  id: 'movimento', num: 6, title: 'Foco e Conexão em Movimento', sub: 'A trilha, o olhar, o espelho e a roda', world: 'trilha', env: 'forest',
  audio: { wind: .55, birds: .55, pad: .4, prog: 'still' },
  beats: [
    { k: 'titulo', pos: 'lo', photo: 'trilha', photoPos: '50% 45%', dark: true,
      html: '<p class="k"><b>Parada 6</b> de 6 · prática em grupo</p><h1 class="big">Foco e Conexão em Movimento</h1><p class="lede">O ápice do workshop aconteceu sem palco e sem microfone. As cadeiras foram guardadas e a sala virou um espaço aberto.</p>' },
    { k: 'etapas', pos: 'side', panel: true,
      html: '<p class="k">Como foi · 30 a 40 min em grupo</p><h2>Um exercício que evolui.</h2><p class="small">Cada etapa começa onde a anterior parou. Depois de cada uma, um tempo de reflexão. Você pode experimentar sozinho aqui, mas ele foi feito para um grupo.</p><ol class="route" style="grid-template-columns:minmax(0,1fr)">' +
        ['Ponto de foco', 'Conexões no caminho', 'Parar e olhar', 'Espelho', 'A roda de feedback'].map((t, i) => '<li><b>' + (i < 4 ? i + 1 : '★') + '</b>' + t + '</li>').join('') + '</ol>' },
    { k: 'foco', pos: 'side', panel: true,
      html: '<p class="k">Etapa 1 · ponto de foco</p><h2>O passo e o fôlego.</h2><p class="small">Escolha um ponto na altura dos olhos e caminhe até ele sem desviar. Quem conduz diz a velocidade. Respire no ritmo do passo: <b>segure para inspirar, solte para expirar.</b></p>' +
        '<div class="row"><span class="small">Velocidade:</span><button class="chip" type="button" data-pace="2">2 · lento</button><button class="chip" type="button" data-pace="5" aria-pressed="true">5 · normal</button><button class="chip" type="button" data-pace="8">8 · rápido</button></div>' +
        '<div class="row" style="margin:14px 0 6px"><button class="hold" type="button" id="brH">Segure para inspirar</button></div><p style="font:600 22px/1.2 var(--sans);margin:10px 0 4px" id="brS" aria-live="polite">No ritmo do círculo.</p><p class="small" id="brT"></p>' +
        '<p class="small" style="border-top:1px solid var(--line);padding-top:10px;margin-top:10px">Para a vida, não só para o palco: muitas vezes caminhamos devagar até um foco longo e difícil, mas respiramos rápido. Esse desequilíbrio gera ansiedade.</p>',
      enter() { $$('[data-pace]').forEach(b => b.addEventListener('click', () => { $$('[data-pace]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); W_.trilha.pace(+b.dataset.pace); }));
        holdable($('#brH'), () => W_.trilha.hold(true), () => W_.trilha.hold(false)); W_.trilha.pace(5); } },
    { k: 'conexoes', pos: 'side', panel: true, lock: 'Faça 5 conexões sem perder o foco',
      html: '<p class="k">Etapa 2 · conexões no caminho</p><h2>Olhe, sem parar de andar.</h2><p class="small">Quando os olhos de alguém brilharem para você, segure o botão para manter o olhar enquanto continua caminhando. Quando a pessoa passar e quebrar o olhar, solte e volte para o seu foco.</p>' +
        '<div class="row" style="margin:12px 0"><button class="hold" type="button" id="cnH">Manter o olhar</button></div><p style="font:600 15px/1.3 var(--sans)"><span id="cnN">0</span> de 5 conexões</p><p class="fb" id="cnF" aria-live="polite"></p>' +
        '<p class="small">Insight de quem estava lá: dá para criar conexão mantendo um foco claro. Comunicando é igual: você segue para o seu destino e, no caminho, se conecta com cada quadrante.</p>',
      enter() { holdable($('#cnH'), () => W_.trilha.hold(true), () => W_.trilha.hold(false)); } },
    { k: 'parar', pos: 'side', panel: true,
      html: '<p class="k">Etapa 3 · parar e olhar</p><h2>Parem. Olhem nos olhos.</h2><p class="small">Caminhando, troque o olhar com alguém e parem. Vocês formam uma dupla. Olhe no fundo dos olhos da pessoa, sem dizer nada. Enquanto isso, responda por dentro:</p>' +
        '<p class="say" style="font-size:24px">O que o Espírito Santo pensa sobre essa pessoa?</p><p class="clock" id="psClk">1:00</p><div class="row"><button class="chip" type="button" data-ps="30">30 s</button><button class="chip" type="button" data-ps="60" aria-pressed="true">1 min</button><button class="chip" type="button" data-ps="90">1 min 30</button></div>' +
        '<div class="row" style="margin-top:12px"><button class="btn solid" type="button" id="psGo">Começar em silêncio</button></div><p class="fb" id="psF" aria-live="polite"></p>',
      enter() { let len = 60; const clk = () => { $('#psClk').textContent = Math.floor(len / 60) + ':' + String(len % 60).padStart(2, '0'); };
        $$('[data-ps]').forEach(b => b.addEventListener('click', () => { len = +b.dataset.ps; $$('[data-ps]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); clk(); }));
        $('#psGo').addEventListener('click', () => { const on = W_.trilha.silence(len); $('#psGo').textContent = on ? 'Parar' : 'Começar em silêncio'; $('#psF').textContent = on ? 'O aparelho conta o tempo. Vocês só olham.' : ''; if (!on) clk(); }); } },
    { k: 'espelho', pos: 'side', panel: true,
      html: '<p class="k">Etapa 4 · o ápice</p><h2>Espelho.</h2><p class="small">Em dupla, olhando nos olhos: um se movimenta, o outro copia. Depois, troquem quem conduz sem combinar com palavras. Vira quase uma dança.</p>' +
        '<div class="row"><button class="chip" type="button" data-mi="1" aria-pressed="true">Você conduz</button><button class="chip" type="button" data-mi="0">Você segue</button></div><p class="small" id="miH" style="margin-top:10px">Mova o dedo ou o mouse do seu lado do espelho. O seu par responde do outro lado.</p>' +
        '<div class="meter" id="mirM"><span><b>Sintonia</b><em id="mirS" style="font-style:normal">0%</em></span><i></i></div>',
      enter() { $$('[data-mi]').forEach(b => b.addEventListener('click', () => { $$('[data-mi]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); const lead = b.dataset.mi === '1'; W_.trilha.mirror(lead);
        $('#miH').textContent = lead ? 'Mova o dedo ou o mouse do seu lado do espelho. O seu par responde do outro lado.' : 'Agora o seu par conduz. Acompanhe o círculo pontilhado, do seu lado do espelho.'; Au.tick(); })); W_.trilha.mirror(true); } },
    { k: 'roda', pos: 'side', panel: true,
      html: '<p class="k">Parte final</p><h2>A roda de feedback.</h2><p class="small">Todo mundo em roda, compartilhando o que viveu. Gire a roda: quem a luz escolher responde a próxima pergunta.</p>' +
        '<p class="say" id="rdQ" style="font-size:26px;min-height:2.6em" aria-live="polite">Gire para começar.</p><div class="row"><button class="btn solid" type="button" id="rdGo">Girar a roda</button></div>' +
        '<p class="small" style="margin-top:12px">Para quem conduz: espaço aberto, cadeiras guardadas, pontos de foco nas paredes, um tempo de reflexão depois de cada etapa. Na etapa 1, comece no 5, desça para o 2 e suba para o 8.</p>',
      enter() { let q = 0; W_.trilha.onPick = () => { const el = $('#rdQ'); if (el) { el.textContent = RODA[q % 4]; q++; } Au.chime(q % 7); };
        $('#rdGo').addEventListener('click', () => { $('#rdQ').textContent = '…'; W_.trilha.spin(); }); } },
    { k: 'sem', pos: 'c', calm: .4,
      html: '<p class="k">Insight de quem estava lá</p><h2 class="big" style="font-size:clamp(44px,7vw,100px)">Sem palco. Sem microfone.</h2><p class="lede">E mesmo assim ensinou tudo: conexão, clareza, foco, atenção, atitude confiante. Os princípios não ficaram no caderno. <b>Passaram pelo corpo.</b></p>' },
    { k: 'leve', pos: 'c', calm: .5, panel: true,
      html: '<p class="k">Em resumo</p><h2>Leve daqui.</h2><ol class="recap"><li>Foco elimina distrações. Quando você perde o foco, muda de caminho.</li><li>O passo e o fôlego precisam combinar.</li><li>Dá para se conectar com as pessoas sem perder o rumo, do olhar no caminho até o espelho.</li><li>No fim, a roda: o que você sentiu, viu, pensou, e como foi a interação com a outra pessoa.</li></ol>' }
  ]
});
