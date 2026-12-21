/* ===================== 4 · O Desafio dos 2 Minutos (as árvores) ===================== */
function makeTree(seed) {
  const r = rng(seed), segs = [], tips = [];
  let order = 0;
  (function br(x, y, a, len, d, t0) {
    const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len, span = .16 + d * .015, t1 = Math.min(1, t0 + span);
    segs.push({ x, y, x2, y2, w: Math.max(1.2, 9 - d * 1.7), t0, t1, d });
    if (d >= 5 || len < 8) { tips.push({ x: x2, y: y2, t: t1, d }); return; }
    const n = d < 1 ? 2 : r() < .3 ? 3 : 2;
    for (let i = 0; i < n; i++) { const da = (i - (n - 1) / 2) * (.42 + r() * .22) + (r() - .5) * .25; br(x2, y2, a + da, len * (.7 + r() * .12), d + 1, t1 - span * .25 + r() * .05); }
    if (d >= 1) tips.push({ x: x2, y: y2, t: t1, d });
  })(0, 0, -Math.PI / 2 + (r() - .5) * .08, 58, 0, 0);
  const mx = Math.max(...segs.map(s => s.t1)); segs.forEach(s => { s.t0 /= mx; s.t1 /= mx; }); tips.forEach(t => t.t /= mx);
  return { segs, tips, g: 0, gs: 0, blooms: [], fruits: 0, leafSeed: seed * 3 };
}
function drawTree(tr, x, y, s, t, o = {}) {
  const g = tr.gs;
  ctx.lineCap = 'round';
  glow(x, y - 140 * s * g, 160 * s * g, '#fff4c8', .25 * g);
  for (const sg of tr.segs) {
    if (g <= sg.t0) continue;
    const k = clamp((g - sg.t0) / (sg.t1 - sg.t0)), sw = Math.sin(t * .9 + sg.d) * sg.d * .6 * s;
    ctx.strokeStyle = sg.d < 2 ? '#6b4a33' : '#7d5a3d'; ctx.lineWidth = sg.w * s * (.6 + .4 * g);
    ctx.beginPath(); ctx.moveTo(x + sg.x * s + (sg.d > 1 ? sw * .5 : 0), y + sg.y * s); ctx.lineTo(x + lerp(sg.x, sg.x2, k) * s + sw, y + lerp(sg.y, sg.y2, k) * s); ctx.stroke();
    // brotos: folhas novas na ponta de cada galho que ainda está crescendo
    if (sg.d >= 1) {
      const bud = clamp(k * 4) * (1 - clamp((g - sg.t1) * 6));
      if (bud > .02) { const bx = x + lerp(sg.x, sg.x2, k) * s + sw, by = y + lerp(sg.y, sg.y2, k) * s; ctx.fillStyle = sg.d % 2 ? '#58b77d' : '#3f9f6b'; ctx.beginPath(); ctx.ellipse(bx - 3 * s, by - 2 * s, 7 * s * bud, 4.5 * s * bud, -.6, 0, TAU); ctx.fill(); ctx.fillStyle = '#79c98f'; ctx.beginPath(); ctx.ellipse(bx + 3 * s, by - 3 * s, 6 * s * bud, 4 * s * bud, .7, 0, TAU); ctx.fill(); }
    }
  }
  const r = rng(tr.leafSeed);
  for (const tp of tr.tips) {
    if (g < tp.t) continue;
    const k = clamp((g - tp.t) * 6), sw = Math.sin(t * .9 + tp.d) * tp.d * .6 * s;
    for (let i = 0; i < 3; i++) { const lx = x + tp.x * s + sw + (r() - .5) * 16 * s, ly = y + tp.y * s + (r() - .5) * 14 * s; ctx.fillStyle = ['#3f9f6b', '#58b77d', '#2f8a5c', '#79c98f'][(i + tp.d) % 4]; ctx.beginPath(); ctx.ellipse(lx, ly, 9 * s * k, 6 * s * k, r() * 3, 0, TAU); ctx.fill(); }
  }
  tr.blooms.forEach((b, i) => {
    const tp = tr.tips[b.tip]; if (!tp || g < tp.t) return; const k = clamp((t - b.at) * 1.5), sw = Math.sin(t * .9 + tp.d) * tp.d * .6 * s;
    const bx = x + tp.x * s + sw, by = y + tp.y * s;
    glow(bx, by, 22 * s * k, '#ffd6e0', .7);
    ctx.fillStyle = b.c; for (let p = 0; p < 5; p++) { const a = p / 5 * TAU + i; ctx.beginPath(); ctx.arc(bx + Math.cos(a) * 4.5 * s * k, by + Math.sin(a) * 4.5 * s * k, 3.6 * s * k, 0, TAU); ctx.fill(); }
    ctx.fillStyle = '#ffe08a'; ctx.beginPath(); ctx.arc(bx, by, 2.4 * s * k, 0, TAU); ctx.fill();
  });
  for (let i = 0; i < tr.fruits; i++) { const tp = tr.tips[(i * 7 + 3) % tr.tips.length]; if (!tp || g < tp.t) continue; glow(x + tp.x * s, y + tp.y * s + 8 * s, 18 * s, '#ffcf6a', .9); }
}

W_.campo = (() => {
  let R, mode = '', G = null;
  const trees = [makeTree(17), makeTree(29)];
  const T = { who: 0, hold: false, run: false, left: 120, speak: [0, 0], pauses: [0, 0], lastRel: 0, talkSince: 0, done: [false, false] };
  const birds = [{ x: -60, y: 0, k: 0, on: 0 }, { x: -60, y: 0, k: 0, on: 0 }];
  function geo() {
    const A = safe(), s = clamp(Math.min(A.h / 520, A.w / 640), .5, 1.25);
    const gy = A.y + A.h * .9;
    return { A, s, gy, t1: { x: A.x + A.w * .3, y: gy }, t2: { x: A.x + A.w * .7, y: gy } };
  }
  function clock() { const el = $('#clk'); if (!el) return; const v = Math.max(0, Math.ceil(T.left)); el.textContent = Math.floor(v / 60) + ':' + String(v % 60).padStart(2, '0'); }
  function summary() {
    const el = $('#tSum'); if (!el) return; const w = T.who, s = Math.round(T.speak[w]);
    el.textContent = 'Fala: ' + Math.floor(s / 60) + ' min ' + (s % 60) + ' s · ' + T.pauses[w] + (T.pauses[w] === 1 ? ' pausa que floresceu' : ' pausas que floresceram');
  }
  return {
    init() {
      R = makeRidges([
        { y: .6, amp: .12, freq: 1.6, seed: 71, col: '#cfe4cf', trees: 16, th: .03, kind: 'round' },
        { y: .7, amp: .1, freq: 2.1, seed: 74, col: '#b2d6b0', trees: 10, th: .045, kind: 'round' },
        { y: .82, amp: .07, freq: 1.4, seed: 78, col: '#94c792', trees: 0, th: 0 },
        { y: .93, amp: .04, freq: 1.2, seed: 81, col: '#7fbb7f', trees: 0, th: 0 }
      ]);
    },
    start() {},
    enter(bt) {
      mode = bt.k;
      if (mode === 'arvore1' || mode === 'arvore2') { const w = mode === 'arvore1' ? 0 : 1; if (T.who !== w || !T.run) { T.who = w; T.left = T.done[w] ? 0 : 120; T.run = false; } clock(); summary(); if (T.done[w]) unlock(); }
      if (mode === 'duas') { birds.forEach((b, i) => { b.k = 0; b.on = 1; b.x = i ? W + 60 : -60; b.y = H * .2; }); }
    },
    hold(on) {
      T.hold = on;
      if (on) { if (!T.run && T.left > 0) { T.run = true; } T.talkSince = now; Au.breath('in', 4); }
      else { Au.breath('off'); if (T.run && now - T.talkSince > 1.5) { const tr = trees[T.who]; setTimeout(() => { const grown = tr.tips.map((p, i) => [p, i]).filter(([p]) => p.t <= tr.g + .02), pool = grown.length ? grown : tr.tips.map((p, i) => [p, i]).sort((a, b) => a[0].t - b[0].t).slice(0, 2); const tip = pool[Math.floor(Math.random() * pool.length)][1]; if (!T.hold && T.run) { tr.blooms.push({ tip, at: now, c: ['#ffffff', '#f7b7c8', '#f2d06b', '#c7a6e8'][tr.blooms.length % 4] }); T.pauses[T.who]++; Au.chime(Math.floor(Math.random() * 6), .15); summary(); } }, 600); } }
    },
    reset() { const w = T.who; trees[w] = makeTree(w ? 29 + Math.floor(Math.random() * 90) : 17 + Math.floor(Math.random() * 90)); T.speak[w] = 0; T.pauses[w] = 0; T.left = 120; T.run = false; T.done[w] = false; clock(); summary(); },
    fruit(w, n) { trees[w].fruits = n; },
    frame(dt, t) {
      G = geo(); const g = G;
      if (T.run) {
        T.left -= dt; if (T.hold) T.speak[T.who] += dt;
        if (T.left <= 0) { T.left = 0; T.run = false; T.done[T.who] = true; T.hold = false; Au.breath('off'); Au.chime(6); Au.chime(3); unlock('Tempo! Vejam a árvore que a história deixou.'); }
        clock(); if ((t * 4 | 0) % 2) summary();
      }
      trees.forEach((tr, i) => { tr.g = clamp(1 - Math.exp(-T.speak[i] / 26)); tr.gs = damp(tr.gs, Math.max(tr.g, .04), 2.5, dt); });
      // o sol atravessa o céu junto com o cronômetro
      if (mode === 'arvore1' || mode === 'arvore2') { const k = 1 - T.left / 120; Sky.tgt.sun = [lerp(.1, .9, k), .5 + Math.sin(k * Math.PI) * .38]; Sky.tgt.sunI = .7 + .5 * Math.sin(k * Math.PI); }
      drawRidges(R, P.nx, P.ny);
      [[g.t1, 0], [g.t2, 1]].forEach(([p, i]) => {
        const act = (mode === 'arvore1' && i === 0) || (mode === 'arvore2' && i === 1) || mode === 'duas' || mode === 'leve' || (mode === 'ficha1' && i === 0) || (mode === 'ficha2' && i === 1) || mode === 'como';
        ctx.globalAlpha = act ? 1 : .45;
        ctx.fillStyle = 'rgba(60,90,50,.18)'; ctx.beginPath(); ctx.ellipse(p.x, p.y + 4, 90 * g.s, 14 * g.s, 0, 0, TAU); ctx.fill();
        drawTree(trees[i], p.x, p.y, g.s * 1.45, t);
        if (trees[i].gs < .06) { glow(p.x, p.y - 6, 30 * g.s, '#fff0b0', .8 + .2 * Math.sin(t * 3)); }
        label(i ? 'Pessoa 2' : 'Pessoa 1', p.x, p.y + 26 * g.s, { s: 13, c: '#01533f', a: act ? 1 : .6 });
        ctx.globalAlpha = 1;
      });
      if (T.hold) { const tr = trees[T.who], p = T.who ? g.t2 : g.t1; for (let i = 0; i < 2; i++) emit({ x: p.x + (Math.random() - .5) * 40, y: p.y, vx: (Math.random() - .5) * 20, vy: -60 - Math.random() * 80, life: 1.4, r: 4 + Math.random() * 4, col: '#fff3b8', drag: .97 }); }
      // pássaros
      if (mode === 'duas') birds.forEach((b, i) => {
        const tr = trees[i], gt = tr.tips.filter(q => q.t <= tr.gs).sort((a, b) => a.y - b.y), p = i ? g.t2 : g.t1, s2 = g.s * 1.45;
        let tp = gt[Math.min(gt.length - 1, 2)];
        if (!tp) { // árvore pequena: pousa na ponta mais alta que já cresceu
          tr.segs.forEach(sg => { if (tr.gs <= sg.t0) return; const kk = clamp((tr.gs - sg.t0) / (sg.t1 - sg.t0)), yy = lerp(sg.y, sg.y2, kk); if (!tp || yy < tp.y) tp = { x: lerp(sg.x, sg.x2, kk), y: yy }; });
        }
        const tx = tp ? p.x + tp.x * s2 + (i ? 4 : -4) : p.x, ty = tp ? p.y + tp.y * s2 - 6 : p.y - 8;
        b.k = Math.min(1, b.k + dt * .35); const k = ease(b.k);
        const x = lerp(i ? W + 60 : -60, tx, k), y = lerp(H * .18, ty, k) - Math.sin(k * Math.PI) * 60, fl = b.k < 1 ? Math.sin(t * 18) : .2;
        if (b.k >= 1 && !b.sang) { b.sang = true; Au.level('birds', 1.2); }
        ctx.fillStyle = '#2f3e46'; ctx.beginPath(); ctx.ellipse(x, y, 9, 6, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(x + (i ? -8 : 8), y - 4, 4.5, 0, TAU); ctx.fill();
        ctx.strokeStyle = '#2f3e46'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x - 6, y); ctx.lineTo(x, y - 12 * fl); ctx.lineTo(x + 6, y); ctx.stroke();
      });
    },
    key(e) { if ((mode === 'arvore1' || mode === 'arvore2') && e.key === ' ') { if (e.type === 'keydown' && !e.repeat && !T.hold) this.hold(true); return true; } }
  };
})();
addEventListener('keyup', e => { if (e.key === ' ' && cur.w === 'campo') { const tg = e.target; if (tg.closest && tg.closest('input,textarea,button')) return; W_.campo.hold(false); $('#fala') && $('#fala').classList.remove('on'); } });

function arvoreBeat(n) {
  return { k: 'arvore' + n, pos: 'side', panel: true, env: 'meadow', lock: 'Conte por 2 minutos, ou pule',
    html: '<p class="k">Pessoa ' + n + (n === 2 ? ' · troquem de lugar' : '') + '</p><h2>' + (n === 1 ? 'Conte a sua história.' : 'Agora é a vez da outra pessoa.') + '</h2>' +
      '<p class="small">Quem observa segura o botão <b>enquanto a pessoa fala</b> e solta nas pausas. A árvore cresce com a fala, e cada pausa vira flor. O sol atravessa o céu nos 2 minutos.</p>' +
      '<p class="clock" id="clk" aria-live="off">2:00</p><div class="row"><button class="hold" type="button" id="fala">Segure enquanto fala</button><button class="link" type="button" id="tz">Zerar</button></div>' +
      '<p class="small" id="tSum" aria-live="polite" style="margin-top:10px"></p><p class="small">No teclado: segure a barra de espaço.</p>',
    enter() { holdable($('#fala'), () => W_.campo.hold(true), () => W_.campo.hold(false)); $('#tz').addEventListener('click', () => W_.campo.reset()); } };
}
function fichaBeat(n) {
  return { k: 'ficha' + n, pos: 'side', panel: true, env: 'meadow',
    html: '<p class="k">Ficha de quem observa · pessoa ' + n + '</p><h2>O que você viu?</h2><p class="small">Marque o que viu. Cada marca acende um fruto na árvore.</p>' +
      [['Atenção', ['Olhou nos meus olhos', 'Falou para mim, não para o chão']], ['Atitude', ['Postura confiante, sem se encolher ou se exibir', 'Movimento com base, sem ruído']], ['Acreditar', ['Deu para sentir que é verdade', 'Contou do tamanho que foi']]]
        .map(([h, it]) => '<p style="font:600 13.5px/1.2 var(--sans);margin:12px 0 6px;color:var(--moss)">' + h + '</p><div class="row">' + it.map(x => '<button class="chip" type="button" data-fc aria-pressed="false">' + x + '</button>').join('') + '</div>').join('') +
      '<div class="field" style="margin-top:14px"><label for="fw' + n + '">O que funcionou</label><input type="text" id="fw' + n + '" maxlength="160"></div><div class="field"><label for="fa' + n + '">Um ajuste</label><input type="text" id="fa' + n + '" maxlength="160"></div>',
    enter() {
      const key = 'ficha' + n, v = store.get(key, { c: [], w: '', a: '' });
      $$('[data-fc]').forEach((b, i) => { b.setAttribute('aria-pressed', String(!!v.c[i])); b.addEventListener('click', () => { v.c[i] = !v.c[i]; b.setAttribute('aria-pressed', String(v.c[i])); store.set(key, v); W_.campo.fruit(n - 1, v.c.filter(Boolean).length); v.c[i] ? Au.chime(3 + (i % 3)) : Au.tick(); }); });
      W_.campo.fruit(n - 1, v.c.filter(Boolean).length);
      const fw = $('#fw' + n), fa = $('#fa' + n); fw.value = v.w; fa.value = v.a;
      fw.addEventListener('input', () => { v.w = fw.value; store.set(key, v); }); fa.addEventListener('input', () => { v.a = fa.value; store.set(key, v); });
    } };
}

SC.push({
  id: 'desafio', num: 4, title: 'O Desafio dos 2 Minutos', sub: 'Duas histórias, duas árvores', world: 'campo', env: 'meadow',
  audio: { wind: .5, birds: .7, pad: .4, prog: 'calm' },
  beats: [
    { k: 'titulo', pos: 'lo', photo: 'dupla', photoPos: '50% 35%', dark: true,
      html: '<p class="k"><b>Parada 4</b> de 6 · prática em dupla</p><h1 class="big">O Desafio dos 2 Minutos</h1><p class="lede">Uma história sua, contada em 2 minutos, com os 3 As. Quem ouve, observa. Depois, vocês trocam.</p>' },
    { k: 'como', pos: 'side', panel: true,
      html: '<p class="k">Como funciona · 15 min em dupla</p><h2>Um conta. O outro observa.</h2><ol class="steps"><li><span>Formem duplas. Decidam quem conta primeiro.</span></li><li><span>Conte uma história de 2 minutos em que você esteja envolvido.</span></li><li><span>Quem ouve observa os 3 As e marca o que viu.</span></li><li><span>Troquem de lugar e repitam.</span></li><li><span>Conversem: o que funcionou e qual é um ajuste para cada um.</span></li></ol>' +
        '<p class="small" style="margin-bottom:8px">Sem ideia de história? Toque numa sugestão:</p><div class="row">' + ['Um erro que me ensinou algo', 'Uma pessoa que mudou meu jeito de ver', 'Um dia em que eu quase desisti', 'A primeira vez que falei em público'].map(t => '<button class="chip" type="button" data-sug>' + t + '</button>').join('') + '</div>',
      enter() { $$('[data-sug]').forEach(b => b.addEventListener('click', () => { $$('[data-sug]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); keepWord(b.textContent.split(' ').slice(-1)[0]); Au.chime(4); })); } },
    arvoreBeat(1), fichaBeat(1), arvoreBeat(2), fichaBeat(2),
    { k: 'duas', pos: 'top', env: 'meadow',
      html: '<p class="k">Depois das duas histórias</p><p class="say">Duas histórias, duas árvores. Agora conversem: <b>o que funcionou</b> e <b>qual é um ajuste</b> para cada um.</p>' },
    { k: 'leve', pos: 'top', panel: true,
      html: '<p class="k">Em resumo</p><h2>Leve daqui.</h2><ol class="recap"><li>Uma história sua, de 2 minutos, em que você esteja envolvido.</li><li>Enquanto conta, os 3 As: atenção em quem ouve, atitude confiante e convicção.</li><li>Quem observa devolve duas coisas: o que funcionou e um ajuste.</li></ol>' }
  ]
});
