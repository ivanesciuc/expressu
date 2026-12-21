/* ===================== 0 · abertura ===================== */
function lantern(x, y, s, light = 1, frame = 1, t = 0) {
  glow(x, y, s * 3.4, '#ffd88a', light * .55);
  glow(x, y, s * 1.5, '#fff3cf', light * .9);
  glow(x, y + Math.sin(t * 3) * s * .03, s * .55, '#fffdf4', light);
  if (frame <= .01) return;
  ctx.save(); ctx.globalAlpha = frame; ctx.strokeStyle = '#0f3b2e'; ctx.lineWidth = Math.max(1.5, s * .055); ctx.lineJoin = 'round';
  rr(x - s * .44, y - s * .62, s * .88, s * 1.22, s * .2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - s * .56, y - s * .62); ctx.lineTo(x - s * .3, y - s * .84); ctx.lineTo(x + s * .3, y - s * .84); ctx.lineTo(x + s * .56, y - s * .62); ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y - s * .9, s * .2, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  ctx.fillStyle = '#0f3b2e'; rr(x - s * .5, y + s * .58, s, s * .12, s * .05); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = Math.max(1, s * .03);
  ctx.beginPath(); ctx.moveTo(x - s * .3, y - s * .4); ctx.lineTo(x - s * .3, y + s * .1); ctx.stroke();
  ctx.restore();
}

W_.portal = (() => {
  let R, motes, mode = 'gate', t0 = 0;
  const orb = { x: 0, y: 0, v: 0, tv: 0, e: 0, fr: 0, tfr: 0, fly: 0, fx: 0, fy: 0 };
  let path = { t: 0, on: 0, hi: -1, lit: 0 };
  function orbHome() {
    const A = safe();
    if (mode === 'veiculo') return { x: W / 2, y: A.y + Math.min(A.h * .42, 260) };
    return { x: A.cx, y: A.y + A.h * .46 };
  }
  function P_(t) { const A = safe(); return { x: A.cx + A.w * .3 * Math.sin(t * Math.PI * 2.1 + .5) * (1 - t * .55), y: A.y + A.h * (.94 - .86 * t), w: 1 - t * .75 }; }
  return {
    init() {
      R = makeRidges([
        { y: .66, amp: .12, freq: 2.2, seed: 3, col: '#cfdcd4', a: .9, trees: 26, th: .035 },
        { y: .73, amp: .13, freq: 2.8, seed: 9, col: '#b4cabe', trees: 30, th: .045 },
        { y: .8, amp: .12, freq: 3.4, seed: 14, col: '#8fb19f', trees: 26, th: .06 },
        { y: .88, amp: .1, freq: 2.6, seed: 21, col: '#5e8f78', trees: 20, th: .085 },
        { y: .97, amp: .08, freq: 3.1, seed: 33, col: '#2f6a54', trees: 12, th: .14, kind: 'pine' }
      ]);
      motes = makeMotes(46, 11);
    },
    start() { orb.v = 0; orb.tv = 0; },
    enter(bt) {
      mode = bt.k; t0 = now;
      const h = orbHome(); if (orb.v < .05) { orb.x = h.x; orb.y = h.y; }
      orb.tv = (mode === 'veiculo' || mode === 'frase') ? 1 : 0;
      orb.tfr = mode === 'frase' ? 1 : 0;
      path.on = mode === 'caminho' ? 1 : 0; if (mode === 'caminho') { path.t = 0; path.lit = 0; }
      if (mode === 'veiculo') {
        const h2 = orbHome();
        for (let i = 0; i < 70; i++) { const a = Math.random() * TAU, d = 200 + Math.random() * Math.max(W, H) * .5;
          emit({ x: h2.x + Math.cos(a) * d, y: h2.y + Math.sin(a) * d, vx: 0, vy: 0, life: 4, r: 5 + Math.random() * 6, col: '#ffe3a0', to: orbHome, pull: 260 + Math.random() * 300, drag: .95, fadeIn: .6, flat: true, done: () => { orb.e = Math.min(1.6, orb.e + .03); } }); }
      }
    },
    step(s) { if (mode === 'veiculo' && s === 1) { orb.tfr = 1; Au.chime(4); } },
    feed(el) {
      const r = el.getBoundingClientRect(); const n = 3;
      for (let i = 0; i < n; i++) emit({ x: r.left + 20 + Math.random() * (r.width - 40), y: r.top + 10 + Math.random() * (r.height - 20), vx: (Math.random() - .5) * 120, vy: -60 - Math.random() * 80, life: 3, r: 4 + Math.random() * 5, col: '#ffd98f', to: orbHome, pull: 700, drag: .93, catch: 18, flat: true, done: () => { orb.e = Math.min(1.8, orb.e + .05); } });
    },
    release() {
      const b = $('#orb').getBoundingClientRect(); orb.fly = 1; orb.fx = b.left + b.width / 2; orb.fy = b.top + b.height / 2;
    },
    hiStation(i) { path.hi = i; },
    frame(dt, t) {
      drawRidges(R, P.nx, P.ny);
      // faixas de névoa
      const fogA = mode === 'gate' ? .75 : .5;
      for (let i = 0; i < 5; i++) {
        const y = H * (.6 + i * .085), x = ((t * (6 + i * 3) + i * 400) % (W + 900)) - 450;
        ctx.globalAlpha = fogA * (.5 + .1 * i); ctx.drawImage(softImg('#f4f7f3'), x - 500, y - 60, 1300, 140); ctx.drawImage(softImg('#f4f7f3'), x - 500 - (W + 900), y - 60, 1300, 140);
      }
      ctx.globalAlpha = 1;
      drawMotes(motes, t, '#ffe7a6', .75);
      // caminho
      if (path.on) {
        path.t = Math.min(1, path.t + dt / 2.8);
        ctx.save(); ctx.lineCap = 'round';
        const seg = 90;
        for (let i = 0; i < seg * path.t; i++) {
          const a = P_(i / seg), b = P_((i + 1) / seg);
          ctx.strokeStyle = 'rgba(255,241,200,' + (.55 * a.w + .25) + ')'; ctx.lineWidth = 3 + 16 * a.w;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
        for (let i = 0; i < seg * path.t; i += 3) { const a = P_(i / seg + (t * .02 % (3 / seg))); glow(a.x, a.y, 6 + 10 * a.w, '#ffe6a0', .5); }
        ctx.restore();
        for (let k = 0; k < 6; k++) {
          const st = (k + 1) / 7; if (path.t < st) continue;
          if (path.lit <= k) { path.lit = k + 1; Au.chime(k); }
          const p = P_(st), on = path.hi === k, s = 1 + (on ? .35 : 0) + Math.sin(t * 2 + k) * .05;
          glow(p.x, p.y, (34 + 30 * p.w) * s, '#ffd27a', on ? 1 : .75);
          ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(p.x, p.y, (11 + 6 * p.w) * s, 0, TAU); ctx.fill();
          label(String(k + 1), p.x, p.y + 1, { s: 13 + 5 * p.w, c: '#01533f' });
        }
      }
      // luz e lanterna
      orb.v = damp(orb.v, orb.tv, 2.2, dt); orb.fr = damp(orb.fr, orb.tfr, 2, dt); orb.e = damp(orb.e, 0, .25, dt);
      if (orb.fly) {
        orb.fly = Math.max(0, orb.fly - dt * 1.25); const k = 1 - orb.fly;
        orb.x = lerp(orb.x, orb.fx, ease(k) * .35); orb.y = lerp(orb.y, orb.fy, ease(k) * .35);
        const s = lerp(46, 10, k); lantern(orb.x, orb.y, s, 1 - k * .6, 1 - k, t);
        if (!orb.fly) { orb.v = 0; orb.tv = 0; }
      } else if (orb.v > .01) {
        const h = orbHome(); orb.x = damp(orb.x, h.x, 3, dt); orb.y = damp(orb.y, h.y + Math.sin(t * 1.3) * 6, 3, dt);
        const s = Math.min(70, Math.max(46, W * .045)) * (1 + orb.e * .12);
        lantern(orb.x, orb.y, s, orb.v * (.75 + orb.e * .25), orb.fr * orb.v, t);
      }
    },
    move(x, y) { },
    resize() { }
  };
})();

SC.push({
  id: 'abertura', num: '', title: 'Abertura', sub: 'Seu nome, a sua frase e o caminho', world: 'portal', env: 'mist',
  audio: { wind: .7, birds: .35, pad: .5, prog: 'calm' },
  beats: [
    { k: 'gate', pos: 'c', noCtrl: true, hideOrb: true,
      html: () => {
        const pos = store.get('pos', null), i = pos ? sceneIndex(pos[0]) : -1;
        const res = i >= 0 && !(i === 0 && pos[1] < 2) ? '<p style="margin-top:6px"><button class="link" type="button" data-in="volta">Continuar de onde parou: ' + esc(SC[i].title) + '</button></p>' : '';
        return '<svg class="logo" viewBox="{{LOGO_VB0}}" aria-label="Express U" role="img"><use href="#xu"/></svg>' +
          '<p class="k">Communications Workshop · experiência imersiva</p>' +
          '<h1 class="big">Comunicar é servir.</h1>' +
          '<p class="lede">Não é para ler. É para atravessar. Seis paradas, cada uma com um mundo para tocar, ouvir e mudar.</p>' +
          '<div class="row" style="margin-top:22px"><button class="btn solid" type="button" data-in="som" data-focus>Entrar com som</button><button class="btn" type="button" data-in="mudo">Entrar em silêncio</button></div>' +
          res + '<p class="small" style="margin-top:16px">Use fones, se puder. Leva cerca de 40 minutos, e dá para parar e voltar quando quiser.</p>';
      },
      enter() {
        $$('[data-in]', beatEl).forEach(b => b.addEventListener('click', () => {
          const v = b.dataset.in;
          if (v === 'volta') { const pos = store.get('pos'); startExperience(store.get('som', true) !== false, [sceneIndex(pos[0]), pos[1]]); }
          else startExperience(v === 'som');
        }));
      } },
    { k: 'nome', pos: 'c', photo: 'capa', photoPos: '50% 40%', dark: true, hideOrb: true, lock: 'Escreva seu nome para seguir',
      html: '<p class="k">Antes de tudo</p><h2>Como você quer ser chamado quando subir para falar?</h2>' +
        '<div style="max-width:380px;margin:18px auto 0"><label class="sr" for="nm">Seu nome</label><input type="text" id="nm" maxlength="28" autocomplete="given-name" placeholder="Seu nome" data-focus style="text-align:center;font-size:20px"></div>' +
        '<p class="small" style="margin-top:14px">Fica só neste aparelho.</p>',
      enter() {
        const i = $('#nm'); i.value = S.nome;
        const chk = () => { S.nome = i.value.trim().replace(/\s+/g, ' '); store.set('nome', S.nome); if (S.nome.length >= 2) unlock(); };
        if (S.nome.length >= 2) { cur.locked = false; updateCtrl(); }
        i.addEventListener('input', () => { chk(); if (i.value.length % 2) Au.tick(); });
        i.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); chk(); if (!cur.locked) next(); } });
      } },
    { k: 'veiculo', pos: 'lo', hideOrb: true, steps: 1, env: 'morning',
      html: s => s === 0
        ? '<p class="k">' + esc(Nome()) + ',</p><p class="say">toda mensagem precisa de um veículo para chegar.</p>'
        : '<p class="say">A mensagem é a luz. <b>Você é a lanterna.</b></p><p class="lede">Uma mensagem boa pode chegar fraca, atrasada ou nem chegar. Quase nunca o problema está na luz. Está no veículo: na intenção, no olhar, na postura, na clareza. É isso que vamos ajustar.</p>' },
    { k: 'frase', pos: 'side', panel: true, hideOrb: true, env: 'morning', lock: 'Escreva a sua frase para guardá-la na luz',
      html: '<p class="k">O seu compromisso</p><h2>O que você quer mudar na sua comunicação até amanhã, no fim do dia?</h2>' +
        '<p class="small">Escreva uma frase. Ela fica guardada nesta luz e volta para você no final.</p>' +
        '<label class="sr" for="fr">A sua frase</label><textarea id="fr" maxlength="220" placeholder="Ex.: Quero olhar nas pessoas, e não nas anotações, quando eu falar na célula." data-focus></textarea>',
      enter() {
        const a = $('#fr'); a.value = S.frase;
        if (S.frase.length >= 8) { cur.locked = false; updateCtrl(); }
        let last = a.value.length;
        a.addEventListener('input', () => {
          S.frase = a.value.trim(); store.set('frase', S.frase);
          if (a.value.length > last) W_.portal.feed(a);
          last = a.value.length;
          if (S.frase.length >= 8) unlock('Guardada. A luz leva a sua frase daqui em diante.');
        });
      },
      leave() { if (S.frase) W_.portal.release(); } },
    { k: 'caminho', pos: 'side', panel: true, env: 'morning', next: 'Começar a jornada',
      html: '<p class="k">O caminho de hoje</p><h2>Seis paradas, na ordem do workshop.</h2>' +
        '<ol class="route">' + ['O que é Comunicação?', 'O Poder de uma História', 'Os 3 As da Comunicação', 'O Desafio dos 2 Minutos', 'Os 4 Cs da Comunicação', 'Foco e Conexão em Movimento'].map((t, i) => '<li class="pe" data-st="' + i + '"><b>' + (i + 1) + '</b>' + t + '</li>').join('') + '</ol>' +
        '<p class="small" style="margin-top:14px">O botão de mapa, no alto, leva a qualquer parada quando você quiser.</p>',
      enter() { $$('[data-st]', beatEl).forEach(li => { li.addEventListener('pointerenter', () => W_.portal.hiStation(+li.dataset.st)); li.addEventListener('pointerleave', () => W_.portal.hiStation(-1)); }); } }
  ]
});
