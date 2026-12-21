/* ===================== 2 · O Poder de uma História (a fogueira) ===================== */
W_.fogo = (() => {
  let R, mode = '', G = null;
  const st = { fi: 0, fiT: 0, lit: false, hold: false, att: .5, attT: .5, you: 0, youT: 0, podium: 0, podT: 0, vis: 0, visT: 0, powers: 0, powT: 0 };
  const flames = [];
  const seats = [
    { a: 3.55, c: '#2a1c1a' }, { a: 3.95, c: '#24191a' }, { a: 4.4, c: '#2b1d1b' }, { a: 4.85, c: '#241918' }, { a: 5.3, c: '#2a1c1a' }, { a: 5.75, c: '#251a19' },
    { a: 1.05, c: '#1b1312', front: 1 }, { a: 2.1, c: '#1d1514', front: 1 }
  ].map((s, i) => Object.assign(s, { ph: i * 1.3, in: 0, phone: 0 }));
  // a visão: a sala das cadeiras
  const room = { rows: 4, cols: 7, chairs: [], drag: false, px: 0, py: 0, attached: false, sweep: -1, done: false, al: [0, 0, 0, 0] };
  { const r = rng(42); for (let k = 0; k < 28; k++) room.chairs.push({ dy: (r() - .5) * 2, dx: (r() - .5) * .8, rot: (r() - .5) * .5 }); }
  function geo() {
    const A = safe(), sc = clamp(Math.min(A.h / 560, A.w / 620), .55, 1.3);
    const fx = A.cx, fy = A.y + A.h * (mode === 'barbante' ? .86 : .68), rx = Math.min(A.w * .4, 330 * sc), ry = rx * .3;
    return { A, sc, fx, fy, rx, ry, hz: Math.min(H * .66, A.y + A.h * .55) };
  }
  function seatPos(s) { return { x: G.fx + Math.cos(s.a) * G.rx * (1 + st.podium * .25), y: G.fy + Math.sin(s.a) * G.ry * (1 + st.podium * .25) }; }
  function drawFire(dt, t) {
    const { fx, fy, sc } = G, fi = st.fi;
    if (fi > .02) {
      const n = fi * 90 * dt * (RM ? .5 : 1);
      for (let i = 0; i < n; i++) { if (flames.length > 260) break;
        const r = Math.random(); flames.push({ x: fx + (Math.random() - .5) * 46 * sc * Math.min(1, fi + .3), y: fy - 4, vx: (Math.random() - .5) * 22, vy: -(50 + Math.random() * 110) * sc * (.6 + fi * .5), age: 0, life: .45 + Math.random() * .55, r: (12 + Math.random() * 18) * sc * (.5 + fi * .6), col: r < .25 ? '#fff3c4' : r < .55 ? '#ffd27a' : r < .85 ? '#ff9a4a' : '#ff6a3d' }); }
      if (Math.random() < fi * dt * 9) emit({ x: fx + (Math.random() - .5) * 30 * sc, y: fy - 30 * sc, vx: (Math.random() - .5) * 40, vy: -(80 + Math.random() * 120), life: 1.6 + Math.random() * 1.6, r: 3 + Math.random() * 3, col: '#ffc56e', drag: .99, g: -8 });
    }
    // brasa no chão
    glow(fx, fy + 4, 260 * sc * (.25 + fi), '#ff9a4a', .55 * Math.min(1, fi + .05));
    ctx.fillStyle = '#2a1a14'; ctx.save(); ctx.translate(fx, fy);
    ctx.rotate(.32); rr(-38 * sc, -6 * sc, 76 * sc, 12 * sc, 6 * sc); ctx.fill(); ctx.rotate(-.64); rr(-38 * sc, -6 * sc, 76 * sc, 12 * sc, 6 * sc); ctx.fill(); ctx.restore();
    glow(fx, fy - 2, 40 * sc, '#ff7a3a', .35 + fi * .4);
    for (let i = flames.length - 1; i >= 0; i--) {
      const f = flames[i]; f.age += dt; if (f.age > f.life) { flames.splice(i, 1); continue; }
      f.vx += (fx - f.x) * dt * 3 + Math.sin(t * 7 + f.y * .05) * 30 * dt; f.x += f.vx * dt; f.y += f.vy * dt;
      const k = f.age / f.life; glow(f.x, f.y, f.r * (1 - k * .75), f.col, (1 - k) * .75);
    }
  }
  function drawSeat(s, t) {
    if (s.in < .01) return;
    const p = seatPos(s), sz = (s.front ? 64 : 44) * G.sc, lean = (st.att - .5) * .9 * (1 - st.podium * 1.6), turn = clamp((G.fx - p.x) / G.rx) * (s.front ? -1 : 1);
    const k = ease(s.in), y = p.y + (1 - k) * 40 * G.sc;
    ctx.globalAlpha = k; bust(p.x, y, sz, s.c, { lean: s.front ? 0 : lean * Math.sign(G.fx - p.x) * .6, turn, up: st.att > .7 ? .3 : 0, phone: s.phone });
    ctx.globalAlpha = 1;
    if (!s.front && st.fi > .05) { const hx2 = p.x + turn * sz * .06 + (G.fx - p.x) * .02, hy = y - sz * .78; glow(hx2 + Math.sign(G.fx - p.x) * sz * .12, hy + sz * .05, sz * .45, '#ffb066', .4 * st.fi * k); }
  }
  function drawYou(t) {
    if (st.you < .01) return;
    const x = G.fx, y = G.fy + G.ry * .95, sz = 66 * G.sc;
    ctx.globalAlpha = st.you; bust(x, y, sz, '#1a1211'); ctx.globalAlpha = 1;
    glow(x, y - sz * .9, sz * .8, '#ffe0a0', .35 * st.you);
    label(nome(), x, y + sz * .52, { s: 15, c: '#fff4dc', a: st.you, halo: 'rgba(30,18,14,.6)' });
  }
  function drawPodium(t) {
    const k = st.vis > .01 ? 0 : 1; if (st.podium < .01 && st.podT === 0 && mode !== 'processo') return;
    const x = G.fx, base = G.fy - G.ry * 1.35, hh = st.podium * 120 * G.sc;
    if (st.podium > .02) { ctx.fillStyle = '#3a2824'; rr(x - 34 * G.sc, base - hh, 68 * G.sc, hh + 6, 6); ctx.fill(); glow(x, base - hh - 50 * G.sc, 150 * G.sc, '#ffe6b0', .35 * st.podium); }
    walker(x, base - hh, 78 * G.sc, '#1d1413', 0, { walk: 0, arms: st.podium * .9 });
  }
  function drawVision(dt, t) {
    if (st.vis < .01) return;
    const A = G.A, cx = A.cx, R0 = Math.min(A.w * .4, A.h * .36, 300), cy = A.y + Math.max(R0 + 8, A.h * .4), R2 = R0 * (.85 + .15 * ease(st.vis));
    room.cx = cx; room.cy = cy; room.R = R2;
    ctx.save(); ctx.globalAlpha = st.vis;
    glow(cx, cy, R2 * 1.5, '#ffcf8a', .35);
    ctx.fillStyle = 'rgba(255,246,230,.94)'; ctx.beginPath(); ctx.arc(cx, cy, R2, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(255,200,130,.8)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, R2 - 1, 0, TAU); ctx.clip();
    const wl = cx - R2 * .74, wr = cx + R2 * .74, line = '#6b4630';
    ctx.fillStyle = '#ead9c1'; ctx.fillRect(wl - R2, cy - R2, R2, R2 * 2); ctx.fillRect(wr, cy - R2, R2, R2 * 2);
    ctx.strokeStyle = line; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(wl, cy - R2); ctx.lineTo(wl, cy + R2); ctx.moveTo(wr, cy - R2); ctx.lineTo(wr, cy + R2); ctx.stroke();
    label('parede', wl - 10, cy - R2 * .62, { s: 11, c: '#8a6a52', al: 'right' }); label('parede', wr + 10, cy - R2 * .62, { s: 11, c: '#8a6a52', al: 'left' });
    const rowY = k => cy - R2 * .34 + k * R2 * .23, cw = R2 * .085, sp = (wr - wl) / (room.cols + 1);
    for (let k = 0; k < room.rows; k++) {
      if (room.sweep >= 0 && room.sweep >= k && room.al[k] < 1) { if (room.al[k] === 0) { Au.twang(196 * Math.pow(1.122, k), .3); } room.al[k] = Math.min(1, room.al[k] + dt * 1.6); }
      for (let j = 0; j < room.cols; j++) {
        const c = room.chairs[k * room.cols + j], a = ease(room.al[k]), x = wl + sp * (j + 1) + c.dx * cw * (1 - a), y = rowY(k) + c.dy * cw * .9 * (1 - a), rot = c.rot * (1 - a);
        ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = a > .98 ? '#b8613d' : '#9a7a60'; rr(-cw / 2, -cw / 2, cw, cw, 3); ctx.fill();
        ctx.fillStyle = '#6b4630'; ctx.fillRect(-cw / 2, -cw / 2 - cw * .22, cw, cw * .2); ctx.restore();
      }
    }
    // barbante
    const y0 = rowY(0) - cw * .95, sy = room.sweep >= 0 ? lerp(y0, rowY(room.rows - 1) - cw * .95, clamp(room.sweep / (room.rows - 1))) : y0;
    room.pinL = { x: wl, y: y0 }; room.pinR = { x: wr, y: y0 };
    if (room.sweep >= 0 && room.sweep < room.rows - 1 + .001) room.sweep = Math.min(room.rows - 1, room.sweep + dt * .55);
    if (room.sweep >= room.rows - 1 && !room.done && room.al[room.rows - 1] >= 1) { room.done = true; W_.fogo.onDone && W_.fogo.onDone(); }
    ctx.lineCap = 'round';
    if (room.attached) { ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(wl, sy); ctx.lineTo(wr, sy); ctx.stroke(); }
    else if (room.drag) { ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(wl, y0); ctx.lineTo(room.px, room.py); ctx.stroke(); }
    [room.pinL, room.pinR].forEach((p, i) => { ctx.fillStyle = '#6b4630'; ctx.beginPath(); ctx.arc(p.x, room.attached ? sy : p.y, 6, 0, TAU); ctx.fill(); });
    if (!room.attached && !room.drag) { const k = .5 + .5 * Math.sin(t * 3.5); ctx.strokeStyle = 'rgba(192,57,43,' + (.4 + k * .5) + ')'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(wl, y0, 14 + k * 8, 0, TAU); ctx.stroke();
      label('puxe daqui →', wl + 26, y0 - 18, { s: 13, c: '#9a3a22', al: 'left' }); }
    if (room.drag) { const k = .5 + .5 * Math.sin(t * 5); ctx.strokeStyle = 'rgba(7,154,112,' + (.5 + k * .4) + ')'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(wr, y0, 14 + k * 6, 0, TAU); ctx.stroke(); }
    ctx.restore();
  }
  return {
    init() {
      R = makeRidges([
        { y: .62, amp: .05, freq: 3, seed: 61, col: '#4a3138', trees: 30, th: .03 },
        { y: .66, amp: .03, freq: 2, seed: 66, col: '#3a2a2c', trees: 16, th: .045, kind: 'pine' }
      ]);
    },
    start() { Object.assign(st, { fi: 0, fiT: 0, lit: false, att: .5, attT: .5, you: 0, youT: 0, podium: 0, podT: 0 }); seats.forEach(s => s.in = 0); },
    enter(bt) {
      mode = bt.k;
      st.visT = mode === 'barbante' ? 1 : 0;
      if (mode !== 'acender' && !st.lit) { st.lit = true; st.fiT = .85; }
      if (mode === 'processo') st.podT = st.podT || 1; else st.podT = 0;
      if (mode === 'emocional' || mode === 'processo') { } else { st.attT = mode === 'acender' ? .5 : .75; seats.forEach(s => s.phone = 0); }
      if (mode === 'barbante' && room.done) unlock();
    },
    hold(on) { st.hold = on; if (on) Au.whoosh(.08); },
    react(v) { st.attT = v; seats.forEach((s, i) => s.phoneT = v < .5 && i % 2 === 0 ? 1 : 0); if (v > .7) { st.fi = Math.min(1.35, st.fi + .4); Au.chime(5); } else Au.low(.1); },
    you(on) { st.youT = on ? 1 : 0; if (on) Au.chime(3); },
    podium(v) { st.podT = v; st.attT = v ? .35 : .95; Au.pop(v ? 240 : 480); },
    stringNow() { if (room.attached) return; room.attached = true; room.sweep = 0; Au.twang(165, .4); },
    resetRoom() { room.attached = false; room.sweep = -1; room.done = false; room.al = [0, 0, 0, 0]; },
    down(x, y) { if (mode !== 'barbante' || room.attached || !room.pinL) return; if (Math.hypot(x - room.pinL.x, y - room.pinL.y) < 36) { room.drag = true; room.px = x; room.py = y; Au.tick(); } },
    move(x, y) {
      if (room.drag) { room.px = x; room.py = y; if (Math.hypot(x - room.pinR.x, y - room.pinR.y) < 30) { room.drag = false; this.stringNow(); } }
      else if (mode === 'barbante' && room.pinL) cv.classList.toggle('grab', !room.attached && Math.hypot(x - room.pinL.x, y - room.pinL.y) < 36);
    },
    up(x, y) { if (room.drag) { room.drag = false; if (room.pinR && Math.hypot(x - room.pinR.x, y - room.pinR.y) < 44) this.stringNow(); else Au.low(.08); } },
    frame(dt, t) {
      G = geo();
      if (mode === 'acender') {
        if (st.hold) st.fi = Math.min(1.25, st.fi + dt * .32); else st.fi = Math.max(st.lit ? .85 : 0, st.fi - dt * (st.lit ? .05 : .12));
        if (!st.lit && st.fi >= 1) { st.lit = true; unlock('O fogo pegou. Eles chegaram para ouvir.'); Au.chime(4); const f = $('#fogoFb'); if (f) f.textContent = 'O fogo pegou. Repare: as pessoas chegaram e estão olhando para cá.'; }
        const m = $('#fogoM'); if (m) setMeter(m, st.fi);
      } else st.fi = damp(st.fi, st.fiT * (st.attT < .5 ? .7 : 1), .6, dt);
      Au.level('fire', Math.min(1, st.fi * .9), .3);
      st.att = damp(st.att, st.attT, 1.8, dt); st.you = damp(st.you, st.youT, 2, dt); st.podium = damp(st.podium, st.podT, 2.2, dt); st.vis = damp(st.vis, st.visT, 2.4, dt);
      seats.forEach((s, i) => { const want = st.fi > .25 + i * .08 || st.lit; s.in = clamp(s.in + (want ? dt * .6 : -dt * .6)); s.phone = damp(s.phone, s.phoneT || 0, 2, dt); });
      drawRidges(R, P.nx * .5, P.ny * .5);
      const hy = H * .64, gr = ctx.createLinearGradient(0, hy, 0, H); gr.addColorStop(0, '#5a3c35'); gr.addColorStop(1, '#251a18');
      ctx.fillStyle = gr; ctx.fillRect(0, hy, W, H - hy);
      const back = seats.filter(s => !s.front && Math.sin(s.a) < 0), front = seats.filter(s => s.front);
      drawPodium(t);
      back.forEach(s => drawSeat(s, t));
      drawFire(dt, t);
      front.forEach(s => drawSeat(s, t));
      drawYou(t);
      drawVision(dt, t);
    },
    overlay(dt, t) {
      if (Math.random() < dt * 16) emit({ x: W * (.42 + Math.random() * .2), y: H * (.55 + Math.random() * .2), vx: (Math.random() - .5) * 50, vy: -(70 + Math.random() * 120), life: 2.5 + Math.random() * 2, r: 2.5 + Math.random() * 3.5, col: '#ffc56e', drag: .992, g: -10 });
    }
  };
})();

SC.push({
  id: 'historia', num: 2, title: 'O Poder de uma História', sub: 'A fogueira, o barbante e o processo', world: 'fogo', env: 'dusk',
  audio: { fire: .6, wind: .25, pad: .45, prog: 'warm' },
  beats: [
    { k: 'titulo', pos: 'lo', photo: 'fogueira', photoPos: '55% 60%', dark: true,
      html: '<p class="k"><b>Parada 2</b> de 6</p><h1 class="big">O Poder de uma História</h1><p class="lede">Muito antes dos slides, as pessoas aprendiam em volta do fogo, ouvindo histórias.</p>' },
    { k: 'acender', pos: 'top', dark: true, lock: 'Segure até o fogo pegar',
      html: '<p class="k">Interativo</p><h2>Acenda o fogo.</h2><p class="lede">Toda história começa com uma pequena chama. Segure o botão para colocar lenha.</p>' +
        '<div class="row" style="margin-top:12px"><button class="hold" type="button" id="lenha">Segure para pôr lenha</button></div><div class="meter" id="fogoM" style="max-width:340px"><span><b>Fogo</b></span><i></i></div><p class="small" id="fogoFb" aria-live="polite"></p>',
      enter() { holdable($('#lenha'), () => W_.fogo.hold(true), () => W_.fogo.hold(false)); } },
    { k: 'perguntas', pos: 'top', dark: true, steps: 2,
      html: s => s === 0 ? '<p class="k">No workshop</p><p class="say">Paulo Leal contou a história de uma pessoa. Depois fez duas perguntas à sala.</p>'
        : s === 1 ? '<p class="k">Pergunta 1</p><p class="say">Você se sentiu mais conectado com a pessoa?</p><div class="row"><button class="chip" type="button" data-q="s">Sim</button><button class="chip" type="button" data-q="n">Não muito</button></div>'
        : '<p class="k">Pergunta 2</p><p class="say">Você se viu na pessoa?</p><div class="row"><button class="chip" type="button" data-q2="s">Sim</button><button class="chip" type="button" data-q2="n">Não muito</button></div><p class="fb" id="qfb" aria-live="polite"></p>',
      onStep(s) { setTimeout(() => {
        $$('[data-q]').forEach(b => b.addEventListener('click', () => { $$('[data-q]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); W_.fogo.react(b.dataset.q === 's' ? .95 : .6); }));
        $$('[data-q2]').forEach(b => b.addEventListener('click', () => { $$('[data-q2]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); W_.fogo.you(true);
          $('#qfb').innerHTML = 'Quase todo mundo responde sim às duas. É isso que uma história faz: gera <b>conexão</b>, porque você se aproxima de quem está nela, e <b>assimilação</b>, porque você se vê ali e aprende sem perceber que está aprendendo.'; }));
      }, 260); },
      leave() { W_.fogo.you(false); } },
    { k: 'poderes', pos: 'top', dark: true,
      html: '<p class="k">Os três poderes de uma história</p><ol class="steps" style="max-width:560px"><li><span><b>Traduz um princípio.</b> Mostra na prática o que um conceito quer dizer.</span></li><li><span><b>Desperta emoção.</b> Primeiro o emocional. Depois o racional.</span></li><li><span><b>Mostra quem podemos ser.</b> Fixa na mente e aponta um caminho possível.</span></li></ol>' },
    { k: 'barbante', pos: 'side', panel: true, dark: true, lock: 'Estique o barbante de uma parede à outra',
      html: '<p class="k">Poder 1 · traduz um princípio</p><h2>A história do barbante.</h2>' +
        '<p>Na Zion Church, em São Paulo, Paulo Leal reparou que as cadeiras ficavam alinhadas com uma perfeição impressionante. Como podiam ficar tão retas?</p>' +
        '<p>Um dia, ele viu um voluntário amarrar um barbante na parede, esticar até o outro lado e usar a linha para alinhar cada cadeira. Era um costume de senhores japoneses, que tratavam com excelência até a arrumação das cadeiras.</p>' +
        '<p class="small">Na visão, puxe o barbante de uma parede à outra. <button class="link" type="button" id="esticar" style="min-height:0;padding:0">Ou toque aqui.</button></p><p class="fb" id="barFb" aria-live="polite"></p>',
      enter() { $('#esticar').addEventListener('click', () => W_.fogo.stringNow());
        W_.fogo.onDone = () => { const f = $('#barFb'); if (f) f.innerHTML = 'Muitas igrejas dizem: “precisamos ser excelentes”. Mas como? A história responde sem precisar de definição. <b>Excelência é cuidar com esse nível de atenção até do que quase ninguém vê.</b>'; unlock(); Au.chime(5); }; } },
    { k: 'emocional', pos: 'side', panel: true, dark: true, lock: 'Escolha uma das versões',
      html: '<p class="k">Poder 2 · desperta emoção</p><h2>Qual das duas fica com você?</h2><p class="small">As duas falam de pontualidade. Escolha antes de ler a explicação, e repare em quem está em volta do fogo.</p>' +
        '<button class="opt" type="button" data-v="a"><small>Versão A</small>Ser pontual é uma forma de honrar as pessoas. Quem chega na hora mostra que valoriza o tempo e a presença dos outros.</button>' +
        '<button class="opt" type="button" data-v="b"><small>Versão B</small>Uma senhora chegava ao culto meia hora antes, todo domingo, havia anos. Perguntaram por quê. “Quero que quem vem pela primeira vez encontre alguém sorrindo na porta.”</button><p class="fb" id="emoFb" aria-live="polite"></p>',
      enter() { $$('[data-v]').forEach(b => b.addEventListener('click', () => {
        $$('[data-v]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); const B = b.dataset.v === 'b';
        W_.fogo.react(B ? 1 : .25); unlock();
        $('#emoFb').innerHTML = (B ? '<b>Repare no fogo.</b> ' : '<b>Repare nas pessoas: algumas foram para o celular.</b> ') + 'A versão A é verdadeira, mas vai direto para a cabeça e escorrega. A versão B passa primeiro pelo coração: você vê a senhora, sente a cena, e só então o princípio aparece. A emoção abriu a porta. <span class="small">Exemplos criados para esta experiência.</span>';
      })); } },
    { k: 'processo', pos: 'side', panel: true, dark: true,
      html: '<p class="k">Poder 3 · mostra quem podemos nos tornar</p><h2>Conte o processo, não só o pódio.</h2><p class="small">Ninguém gosta de estar perto do super-homem, aquela pessoa boa em tudo. Isso cria distância. Troque a versão e repare na roda.</p>' +
        '<div class="row"><button class="chip" type="button" data-pp="1" aria-pressed="true">Versão pódio</button><button class="chip" type="button" data-pp="0" aria-pressed="false">Versão processo</button></div>' +
        '<p class="fb" id="ppFb" style="font-family:var(--serif);font-size:17px" aria-live="polite"></p><p class="small" id="ppT"></p>',
      enter() {
        const V = { 1: ['“Hoje eu prego para duas mil pessoas sem nenhum nervosismo. Falar em público sempre foi natural para mim. É uma questão de dom.”', 'Impressiona, mas afasta. Quem ouve pensa: “isso não é para mim”.'],
          0: ['“Na primeira vez que preguei, esqueci o texto no meio e as minhas mãos tremiam. Comecei a ensaiar em voz alta no carro, toda semana. Levou anos. Ainda sinto frio na barriga. Só que hoje ele não me paralisa.”', 'Aproxima. Quem ouve pensa: “se ele conseguiu, eu também consigo”. Exemplo criado para esta experiência.'] };
        const set = k => { $$('[data-pp]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.pp === k))); $('#ppFb').textContent = V[k][0]; $('#ppT').textContent = V[k][1]; W_.fogo.podium(+k); };
        $$('[data-pp]').forEach(b => b.addEventListener('click', () => set(b.dataset.pp))); set('1');
      } },
    { k: 'leve', pos: 'c', dark: true, calm: .35, panel: true,
      html: '<p class="k">Em resumo</p><h2>Leve daqui.</h2><ol class="recap"><li>Histórias geram conexão e assimilação: a pessoa se aproxima e se vê na história.</li><li>Uma boa história traduz um princípio, desperta emoção e mostra quem podemos nos tornar.</li><li>Conte o processo, não só o pódio. E a história não precisa ser sua, só verdadeira.</li></ol>' }
  ]
});
