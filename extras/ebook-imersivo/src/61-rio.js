/* ===================== 1 · O que é Comunicação? (o rio) ===================== */
const qpt = (a, c, b, u) => ({ x: (1 - u) * (1 - u) * a.x + 2 * (1 - u) * u * c.x + u * u * b.x, y: (1 - u) * (1 - u) * a.y + 2 * (1 - u) * u * c.y + u * u * b.y });

W_.rio = (() => {
  let R, motes, mode = '', G = null;
  const st = { stone: 1, stoneT: 1, flowR: 0, wetM: 0, wetL: 0, wetR: 0, pool: 0, green: 0, drag: false, echoT: 0, crowd: 7, glory: 0 };
  const people = Array.from({ length: 15 }, (_, i) => ({ u: (i * .618) % 1, v: (i * .37) % 1, s: .8 + ((i * 7) % 5) * .08, c: ['#01533f', '#b8613d', '#079a70', '#0f241d', '#3f7f6a'][i % 5], ph: i * 1.7 }));
  const blades = Array.from({ length: 120 }, (_, i) => ({ u: (i * .754877) % 1, v: (i * .569840) % 1, h: .6 + ((i * 13) % 7) / 10, f: i % 6 === 0 ? ['#f2c94c', '#ffffff', '#e79a7a', '#c9a0dc'][i % 4] : null }));
  const pulses = [];
  function geo() {
    const A = safe(), sm = A.w < 560;
    const S = { x: A.x + A.w * .5, y: A.y + A.h * .1 }, F = { x: A.x + A.w * .5, y: A.y + A.h * .44 };
    const Lp = { x: A.x + A.w * (sm ? .2 : .22), y: A.y + A.h * .76 }, Vp = { x: A.x + A.w * (sm ? .74 : .72), y: A.y + A.h * .78 };
    return { A, S, F, Lp, Vp, cM: { x: S.x + A.w * .07, y: (S.y + F.y) / 2 }, cL: { x: F.x - A.w * .05, y: F.y + A.h * .26 }, cR: { x: F.x + A.w * .12, y: F.y + A.h * .14 },
      poolR: Math.min(A.w * .15, A.h * .17, 120), vR: Math.min(A.w * .22, A.h * .2, 190), sc: Math.min(1.2, Math.max(.55, A.h / 560)) };
  }
  function stonePos() { return { x: G.F.x + (st.stone * 2 - 1) * Math.min(56, G.A.w * .08), y: G.F.y + 6 }; }
  function stroke(a, c, b, u0, u1, w, col, dash) {
    if (u1 <= u0) return;
    ctx.beginPath(); const n = 26;
    for (let i = 0; i <= n; i++) { const p = qpt(a, c, b, lerp(u0, u1, i / n)); i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); }
    ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (dash) { ctx.setLineDash(dash); ctx.lineDashOffset = -now * 70; }
    ctx.stroke(); ctx.setLineDash([]);
  }
  function setFb() {
    const fb = $('#rioFb'), m = $('#rioM'); if (!fb) return;
    const msg = st.flowR < .35 ? 'A água enche o seu próprio poço. Aplauso, eco… e lá embaixo nada cresce.' : st.flowR > .65 ? 'Agora a água chega a quem precisa. Isso é servir: agregar valor à vida das pessoas.' : 'Metade para você, metade para elas. Ainda é pouco para o vale ficar verde.';
    if (fb.dataset.m !== msg) { fb.dataset.m = msg; fb.textContent = msg; }
    setMeter(m, st.green);
    $$('[data-rio]').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.rio === 'eu') === (st.stoneT > .5))));
  }
  return {
    init() {
      R = makeRidges([
        { y: .5, amp: .1, freq: 2.4, seed: 5, col: '#d6e5dc', trees: 22, th: .03 },
        { y: .56, amp: .08, freq: 3.2, seed: 8, col: '#c3dccb', trees: 26, th: .04 },
        { y: .62, amp: .05, freq: 2, seed: 12, col: '#cbe2c6', trees: 0, th: 0 }
      ]);
      motes = makeMotes(26, 4);
    },
    start() { Object.assign(st, { stone: 1, stoneT: 1, flowR: 0, wetM: 0, wetL: 0, wetR: 0, pool: 0, green: 0, glory: 0 }); },
    enter(bt, s) { mode = bt.k; if (mode === 'agua') setFb(); st.gloryT = mode === 'uncao' ? 1 : 0; },
    choose(side) { st.stoneT = side === 'eu' ? 1 : 0; Au.pop(side === 'eu' ? 260 : 420); },
    pulse(side, good) { pulses.push({ side, u: 0, good }); },
    crowd(n) { st.crowd = clamp(n, 7, 15); },
    down(x, y) { if (!G) return; const p = stonePos(); if (Math.hypot(x - p.x, y - p.y) < 46 && mode === 'agua') { st.drag = true; Au.tick(); } },
    move(x, y) {
      if (!G) return;
      if (st.drag) { const r = Math.min(56, G.A.w * .08); st.stoneT = st.stone = clamp((x - G.F.x) / (2 * r) + .5); }
      else { const p = stonePos(); cv.classList.toggle('grab', mode === 'agua' && Math.hypot(x - p.x, y - p.y) < 46); }
    },
    up() { if (st.drag) { st.drag = false; st.stoneT = st.stone < .5 ? 0 : 1; Au.pop(st.stoneT ? 260 : 420); } },
    frame(dt, t) {
      G = geo(); const g = G, sc = g.sc;
      if (!st.drag) st.stone = damp(st.stone, st.stoneT, 6, dt);
      st.flowR = damp(st.flowR, 1 - st.stone, 3, dt);
      st.wetM = Math.min(1, st.wetM + dt * .5);
      const fl = 1 - st.flowR;
      st.wetL = clamp(st.wetL + (st.wetM >= 1 && fl > .15 ? dt * .6 : -dt * .12));
      st.wetR = clamp(st.wetR + (st.wetM >= 1 && st.flowR > .15 ? dt * .5 : -dt * .12));
      if (st.wetL >= 1) st.pool = clamp(st.pool + dt * .25 * fl - dt * .02); else st.pool = clamp(st.pool - dt * .02);
      if (st.wetR >= 1) st.green = clamp(st.green + dt * .14 * st.flowR); else st.green = clamp(st.green - dt * .012);
      st.glory = damp(st.glory, st.gloryT || 0, 1.5, dt);
      if (mode === 'agua') { setFb(); if (st.green >= .85) unlock('O vale ficou verde.'); const bl = Math.round((.25 + st.green * 1.1) * 10) / 10; if (bl !== st.bl) { st.bl = bl; Au.level('birds', bl); } }
      if (st.pool > .5 && fl > .6 && mode === 'agua' && t - st.echoT > 5.5) { st.echoT = t; Au.applause(.6, 1.1, true); }

      drawRidges(R, P.nx, P.ny);
      // chão
      const gy = H * .58; const gr = ctx.createLinearGradient(0, gy, 0, H); gr.addColorStop(0, '#cbe2c6'); gr.addColorStop(1, '#b4d3b0');
      ctx.fillStyle = gr; ctx.fillRect(0, gy + 8, W, H - gy);
      drawMotes(motes, t, '#fff4cf', .5);
      // vale das pessoas
      const V = g.Vp, vr = g.vR, gc = mix3(hx('#dccfb0'), hx('#7fc58a'), st.green);
      ctx.fillStyle = rgb(gc, .95); ctx.beginPath(); ctx.ellipse(V.x, V.y + vr * .1, vr, vr * .45, 0, 0, TAU); ctx.fill();
      for (const b of blades) {
        const a = b.u * TAU, rr2 = Math.sqrt(b.v) * .92, x = V.x + Math.cos(a) * vr * rr2, y = V.y + vr * .1 + Math.sin(a) * vr * .45 * rr2, h = b.h * 16 * sc * st.green;
        if (h < .5) continue;
        ctx.strokeStyle = 'rgba(30,110,70,.8)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + Math.sin(t * 1.5 + b.u * 9) * 3, y - h * .6, x + Math.sin(t * 1.5 + b.u * 9) * 5, y - h); ctx.stroke();
        if (b.f && st.green > .55) { ctx.fillStyle = b.f; ctx.beginPath(); ctx.arc(x + Math.sin(t * 1.5 + b.u * 9) * 5, y - h, 2.6 * sc * smooth(.55, .9, st.green), 0, TAU); ctx.fill(); }
      }
      // poço de si mesmo
      const L = g.Lp, pr = g.poolR;
      ctx.fillStyle = '#c9c1b1'; ctx.beginPath(); ctx.ellipse(L.x, L.y, pr, pr * .42, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = rgb(mix3(hx('#b7ae9c'), hx('#7fb9c9'), st.pool)); ctx.beginPath(); ctx.ellipse(L.x, L.y + 2, pr * .84, pr * .34, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = '#e8e1d2'; rr(L.x - pr * .16, L.y - pr * .5, pr * .32, pr * .46, 4); ctx.fill();
      glow(L.x, L.y - pr * .9, pr * (1 + st.pool), '#fff1c4', .25 + st.pool * .5);
      walker(L.x, L.y - pr * .5, 46 * sc, '#55645d', 0, { walk: 0, arms: st.pool > .5 && fl > .6 ? .55 + Math.sin(t * 3) * .1 : .1 });
      label('eu', L.x, L.y + pr * .62, { s: 13, c: '#55645d', w: 600 });
      // canais
      const S = g.S, F = g.F, cM = g.cM, cL = g.cL, cR = g.cR, Lin = { x: L.x + pr * .7, y: L.y - pr * .12 }, Vin = { x: V.x - vr * .62, y: V.y - vr * .12 };
      [[S, cM, F], [F, cL, Lin], [F, cR, Vin]].forEach(([a, c, b]) => stroke(a, c, b, 0, 1, 18 * sc, '#d9ccb0'));
      const wM = 12 * sc, wl = 3 + 11 * sc * fl, wr = 3 + 11 * sc * st.flowR;
      stroke(S, cM, F, 0, st.wetM, wM, '#86c6db'); stroke(S, cM, F, 0, st.wetM, 3, 'rgba(255,255,255,.75)', [5, 16]);
      stroke(F, cL, Lin, 0, st.wetL, wl, '#86c6db'); if (fl > .2) stroke(F, cL, Lin, 0, st.wetL, 2.5, 'rgba(255,255,255,.75)', [5, 16]);
      stroke(F, cR, Vin, 0, st.wetR, wr, '#86c6db'); if (st.flowR > .2) stroke(F, cR, Vin, 0, st.wetR, 2.5, 'rgba(255,255,255,.75)', [5, 16]);
      // nascente
      ctx.fillStyle = '#9aa59f'; ctx.beginPath(); ctx.ellipse(S.x, S.y, 26 * sc, 13 * sc, 0, 0, TAU); ctx.fill();
      glow(S.x, S.y, 50 * sc, '#e0f6ff', .9);
      // pedra
      const sp = stonePos();
      ctx.fillStyle = 'rgba(15,36,29,.18)'; ctx.beginPath(); ctx.ellipse(sp.x, sp.y + 10, 24, 8, 0, 0, TAU); ctx.fill();
      const sg = ctx.createRadialGradient(sp.x - 6, sp.y - 8, 2, sp.x, sp.y, 26); sg.addColorStop(0, '#c9cfcb'); sg.addColorStop(1, '#7c8781');
      ctx.fillStyle = sg; ctx.beginPath(); ctx.ellipse(sp.x, sp.y, 25, 19, 0, 0, TAU); ctx.fill();
      if (mode === 'agua' && !st.drag) { const k = .5 + .5 * Math.sin(t * 3); ctx.strokeStyle = 'rgba(7,154,112,' + (.35 + .45 * k) + ')'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(sp.x, sp.y, 32 + k * 6, 25 + k * 5, 0, 0, TAU); ctx.stroke(); }
      // pessoas
      const n = Math.round(st.crowd);
      for (let i = 0; i < n; i++) {
        const p = people[i], a = p.u * TAU, r2 = .25 + p.v * .6, x = V.x + Math.cos(a) * vr * r2 * .8, y = V.y + vr * .05 + Math.sin(a) * vr * .3 * r2;
        const col = rgb(mix3(hx('#8d9a93'), hx(p.c), st.green));
        walker(x, y, 34 * sc * p.s, col, 0, { walk: 0, arms: st.green * (.65 + .25 * Math.sin(t * 2 + p.ph)), lean: (1 - st.green) * .5 });
      }
      label('as pessoas', V.x, V.y + vr * .62, { s: 13, c: '#01533f' });
      // pulsos de luz das cartas
      for (let i = pulses.length - 1; i >= 0; i--) {
        const pl = pulses[i]; pl.u += dt * .7; if (pl.u >= 1) { pulses.splice(i, 1); if (pl.side === 'outro') st.green = clamp(st.green + .06); continue; }
        const p = pl.u < .45 ? qpt(S, cM, F, pl.u / .45) : pl.side === 'eu' ? qpt(F, cL, Lin, (pl.u - .45) / .55) : qpt(F, cR, Vin, (pl.u - .45) / .55);
        glow(p.x, p.y, 34, pl.side === 'eu' ? '#ffd2b8' : '#c9ffe3', .9);
      }
      if (st.glory > .02) {
        for (let i = 0; i < 4; i++) { const x = V.x + (i - 1.5) * vr * .5 + Math.sin(t * .3 + i) * 10; const gg = ctx.createLinearGradient(x, g.A.y, x, V.y); gg.addColorStop(0, 'rgba(255,246,214,0)'); gg.addColorStop(1, 'rgba(255,246,214,' + .35 * st.glory + ')'); ctx.fillStyle = gg; ctx.beginPath(); ctx.moveTo(x - 10, g.A.y); ctx.lineTo(x + 10, g.A.y); ctx.lineTo(x + 50, V.y); ctx.lineTo(x - 50, V.y); ctx.fill(); }
      }
    },
    overlay(dt, t) {
      if (Math.random() < dt * 14) emit({ x: Math.random() * W, y: H * (.3 + Math.random() * .6), vx: (Math.random() - .5) * 10, vy: -8 - Math.random() * 12, life: 4 + Math.random() * 3, r: 5 + Math.random() * 8, col: '#e6fbff', fadeIn: 1, a: .6 });
    }
  };
})();

/* baralho de arrastar */
function makeDeck(root, cards, opts) {
  let i = 0, score = 0, dx = 0, sx = 0, drag = false;
  const deck = $('.deck', root), fb = $('.fb', root), sc = $('[data-score]', root);
  function draw() {
    deck.innerHTML = '';
    if (i >= cards.length) { opts.end(score); return; }
    for (let k = Math.min(cards.length - 1, i + 1); k >= i; k--) {
      const c = document.createElement('div'); c.className = 'card'; c.setAttribute('role', 'group'); c.setAttribute('aria-label', 'Carta ' + (k + 1) + ' de ' + cards.length);
      c.innerHTML = '<span class="tag tL">' + opts.left + '</span><span class="tag tR">' + opts.right + '</span><small>' + (k + 1) + ' de ' + cards.length + '</small><p>' + esc(cards[k].t) + '</p><small>' + opts.hint + '</small>';
      if (k > i) { c.style.transform = 'scale(.94) translateY(14px)'; c.style.opacity = '.7'; }
      deck.appendChild(c);
    }
    const top = deck.lastChild;
    top.addEventListener('pointerdown', e => { drag = true; sx = e.clientX; dx = 0; top.setPointerCapture(e.pointerId); top.style.transition = 'none'; });
    top.addEventListener('pointermove', e => { if (!drag) return; dx = e.clientX - sx; top.style.transform = 'translateX(' + dx + 'px) rotate(' + dx / 18 + 'deg)'; $('.tL', top).style.opacity = clamp(-dx / 90); $('.tR', top).style.opacity = clamp(dx / 90); });
    const end = () => { if (!drag) return; drag = false; top.style.transition = ''; if (Math.abs(dx) > 90) answer(dx < 0 ? 'L' : 'R'); else { top.style.transform = ''; $('.tL', top).style.opacity = 0; $('.tR', top).style.opacity = 0; } };
    top.addEventListener('pointerup', end); top.addEventListener('pointercancel', end);
  }
  function answer(side) {
    if (i >= cards.length) return;
    const c = cards[i], top = deck.lastChild, ok = (side === 'L') === (c.a === opts.leftKey);
    top.style.transition = 'transform .45s ease, opacity .45s'; top.style.transform = 'translateX(' + (side === 'L' ? -1 : 1) * 520 + 'px) rotate(' + (side === 'L' ? -24 : 24) + 'deg)'; top.style.opacity = 0;
    if (ok) score++;
    fb.className = 'fb' + (ok ? '' : ' warn');
    fb.innerHTML = '<b>' + (ok ? 'Isso. ' : 'Quase. ') + (c.a === opts.leftKey ? opts.leftName : opts.rightName) + '.</b> ' + esc(c.w);
    if (sc) sc.textContent = score + ' de ' + (i + 1);
    opts.onAnswer && opts.onAnswer(c, ok);
    i++; setTimeout(draw, 380);
  }
  draw();
  return { answer, key(e) { if (e.key === 'ArrowLeft') { answer('L'); return true; } if (e.key === 'ArrowRight') { answer('R'); return true; } }, reset() { i = 0; score = 0; fb.textContent = ''; if (sc) sc.textContent = ''; draw(); } };
}
const CARDS = [
  { t: 'Escolho um exemplo difícil só para mostrar quanto eu estudei.', a: 'eu', w: 'Quando a escolha existe para exibir o intelecto, o foco voltou para quem fala.' },
  { t: 'Pergunto ao organizador o que o público está vivendo.', a: 'outro', w: 'Conhecer as pessoas antes de falar já é servir. A fala começa antes do palco.' },
  { t: 'Desço do palco contando quantas pessoas vieram me elogiar.', a: 'eu', w: 'Medir a fala pelo aplauso é ser escravo dele.' },
  { t: 'Corto uma parte de que eu gosto muito, porque ela não ajuda ninguém.', a: 'outro', w: 'Abrir mão do que é bonito para você em favor do que é útil para elas é servir.' },
  { t: 'Conto a história um pouco maior do que foi, para impressionar.', a: 'eu', w: 'Quem quer agradar aumenta a história. Isso volta no C de candura.' },
  { t: 'Termino com um passo prático que dá para fazer amanhã.', a: 'outro', w: 'Agregar valor é deixar algo nas mãos de quem ouviu.' },
  { t: 'Uso palavras difíceis sem explicar, para parecer preparado.', a: 'eu', w: 'Palavras que ninguém entende servem à imagem de quem fala, não à plateia.' },
  { t: 'Olho para as pessoas, e não para as minhas anotações.', a: 'outro', w: 'Atenção no outro. É o primeiro dos 3 As, que você vai ver na parada 3.' }
];
let deckApi = null;

SC.push({
  id: 'comunicacao', num: 1, title: 'O que é Comunicação?', sub: 'O rio, os dois comunicadores e a unção', world: 'rio', env: 'morning',
  audio: { water: .9, wind: .25, birds: .3, pad: .45, prog: 'open' },
  beats: [
    { k: 'titulo', pos: 'lo', photo: 'servir', dark: true,
      html: '<p class="k"><b>Parada 1</b> de 6</p><h1 class="big">O que é Comunicação?</h1><p class="lede">Foi a primeira pergunta do workshop, antes de qualquer técnica. A resposta muda todo o resto.</p>' },
    { k: 'agua', pos: 'side', panel: true, lock: 'Leve a água até as pessoas',
      html: '<p class="k">Interativo</p><h2>Para onde a sua fala corre?</h2><p>Toda fala é como água: vai para algum lugar. Arraste a pedra na bifurcação, ou escolha abaixo.</p>' +
        '<div class="row"><button class="chip" type="button" data-rio="eu" aria-pressed="true">Correr para mim</button><button class="chip" type="button" data-rio="outro" aria-pressed="false">Correr para as pessoas</button></div>' +
        '<div class="meter" id="rioM"><span><b>Valor que chega nas pessoas</b></span><i></i></div><p class="fb" id="rioFb" aria-live="polite"></p>',
      enter() { $$('[data-rio]').forEach(b => b.addEventListener('click', () => W_.rio.choose(b.dataset.rio))); } },
    { k: 'foco', pos: 'c', steps: 2, calm: .5,
      html: s => s === 0 ? '<p class="k">Dois comunicadores</p><p class="say">Um comunica para <b>ser servido</b>. Vira escravo dos aplausos e do próprio intelecto. Cada fala é uma prova de que ele é bom.</p>'
        : s === 1 ? '<p class="k">Dois comunicadores</p><p class="say">O outro comunica para <b>servir</b>. Fala para agregar valor a quem ouve. O aplauso pode vir ou não. Não é para isso.</p>'
        : '<p class="k">A ideia da parada</p><h2 class="big">O foco é o outro.</h2>' },
    { k: 'cartas', pos: 'c', calm: .72, lock: 'Responda às 8 cartas',
      html: '<p class="k">Interativo · 3 min</p><h2>Serve ou quer ser servido?</h2><p class="small" style="max-width:52ch;margin:0 auto 6px">Arraste a carta: para a esquerda se quem fala quer ser servido, para a direita se serve o outro. Ou use os botões, ou as setas do teclado.</p>' +
        '<div class="deck pe"></div><div class="row"><button class="chip" type="button" data-d="L">← Quer ser servido</button><button class="chip" type="button" data-d="R">Serve o outro →</button><span class="small" data-score></span></div><p class="fb" aria-live="polite" style="max-width:520px;margin:12px auto 0;text-align:left"></p>',
      enter() {
        deckApi = makeDeck(beatEl, CARDS, { left: 'Em mim', right: 'No outro', leftKey: 'eu', leftName: 'Foco em quem fala', rightName: 'Foco no outro', hint: 'arraste para os lados',
          onAnswer: (c, ok) => { W_.rio.pulse(c.a, ok); ok ? Au.chime(c.a === 'outro' ? 4 : 2) : Au.low(); },
          end: sc => { $('.deck', beatEl).innerHTML = '<div class="card" style="cursor:default;justify-content:center;text-align:center"><p><b>' + sc + ' de 8</b></p><p class="small" style="font-family:var(--sans);font-size:16px;margin-top:10px">' + (sc === 8 ? 'Você enxerga bem a diferença. Agora o desafio é perceber isso na hora, enquanto fala.' : sc >= 6 ? 'Muito bem. Releia as que errou: costumam ser as mais sutis.' : 'Vale jogar de novo. As atitudes de quem quer ser servido quase sempre parecem inocentes.') + '</p><p style="margin-top:14px"><button class="chip" type="button" id="again">Jogar de novo</button></p></div>'; $('#again').addEventListener('click', () => deckApi.reset()); unlock(); } });
        $$('[data-d]', beatEl).forEach(b => b.addEventListener('click', () => deckApi.answer(b.dataset.d)));
      },
      key: e => deckApi && deckApi.key(e) },
    { k: 'uncao', pos: 'c', env: 'glory', steps: 1, calm: .55,
      html: s => s === 0 ? '<p class="k">Técnica e unção</p><p class="verse">“Minha mensagem e minha pregação não consistiram de palavras persuasivas de sabedoria, mas consistiram de demonstração do poder do Espírito, para que a fé que vocês têm não se baseasse na sabedoria humana, mas no poder de Deus.”</p><p class="ref">1 Coríntios 2:4-5 <span>· NVI</span></p><p class="lede" style="margin-top:16px">A técnica ajusta o veículo. É a unção que dá vida à carga.</p>'
        : '<p class="k">E para onde a unção aponta?</p><p class="verse">“O Espírito do Soberano, o Senhor, está sobre mim, porque o Senhor ungiu-me para levar boas notícias aos pobres. Enviou-me para cuidar dos que estão com o coração quebrantado…”</p><p class="ref">Isaías 61:1 <span>· NVI</span></p><p class="lede" style="margin-top:16px">Para fora. A unção não existe para enfeitar quem fala. Existe para alcançar quem ouve.</p>' },
    { k: 'proxima', pos: 'side', panel: true,
      html: '<p class="k">Prática · 4 min</p><h2>Para quem é a sua próxima fala?</h2><p class="small">Um culto, uma célula, uma aula, um almoço de família. Responda pensando nas pessoas, não no seu conteúdo. Esta fala volta mais adiante.</p>' +
        '<div class="field"><label for="px1">Minha próxima fala é…</label><input type="text" id="px1" maxlength="120"></div>' +
        '<div class="field"><label for="px2">Quem vai estar lá</label><input type="text" id="px2" maxlength="140"></div>' +
        '<div class="field"><label for="px3">Do que essas pessoas precisam</label><textarea id="px3" maxlength="300" style="min-height:76px"></textarea></div>',
      enter() {
        const v = store.get('prox', {}); ['px1', 'px2', 'px3'].forEach(id => { const el = $('#' + id); el.value = v[id] || ''; el.addEventListener('input', () => { v[id] = el.value; store.set('prox', v); if (id === 'px2') W_.rio.crowd(7 + el.value.split(/[ ,]+/).filter(Boolean).length); if (id === 'px3' && el.value.length % 6 === 0) W_.rio.pulse('outro', true); }); });
        W_.rio.crowd(7 + (v.px2 || '').split(/[ ,]+/).filter(Boolean).length);
      } },
    { k: 'leve', pos: 'c', calm: .6, panel: true,
      html: '<p class="k">Em resumo</p><h2>Leve daqui.</h2><ol class="recap"><li>Quem comunica para ser servido vira escravo do aplauso e do intelecto. Quem serve fala para agregar valor ao outro.</li><li>Comunicar bem não tira a responsabilidade de pagar o preço pela unção.</li><li>O poder de Deus na sua vida aponta para fora, para quem ouve.</li></ol>' }
  ]
});
