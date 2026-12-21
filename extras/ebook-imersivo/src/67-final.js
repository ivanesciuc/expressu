/* ===================== final · volte à sua frase (as lanternas) ===================== */
function skyLantern(x, y, s, light, t) {
  glow(x, y, s * 3.2, '#ffb45a', light * .45);
  const g = ctx.createLinearGradient(0, y - s, 0, y + s * .8); g.addColorStop(0, rgb(mix3([243, 196, 140], [255, 236, 190], light))); g.addColorStop(1, rgb(mix3([214, 140, 80], [255, 190, 110], light)));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - s * .62, y - s); ctx.quadraticCurveTo(x, y - s * 1.22, x + s * .62, y - s); ctx.lineTo(x + s * .42, y + s * .75); ctx.quadraticCurveTo(x, y + s * .85, x - s * .42, y + s * .75); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(150,80,40,.35)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, y - s * 1.1); ctx.lineTo(x, y + s * .8); ctx.stroke();
  glow(x, y + s * .78 + Math.sin(t * 9 + x) * s * .03, s * .5, '#fff1c0', light);
}
W_.ceu = (() => {
  let R, mode = '', G = null;
  const L = { x: 0, y: 0, k: 0, fly: 0, fx: 0, fy: 0, light: .9, lightT: .9 };
  const sky = { heat: 0, hold: false, gone: false, rise: 0, t0: 0 };
  const lans = [];
  const WORDS = ['servir', 'o outro', 'olhar', 'amar', 'falar', 'história', 'barbante', 'processo', 'atenção', 'atitude', 'acreditar', 'base', 'destino', 'cortar', 'curiosidade', 'candura', 'fôlego', 'espelho', 'a roda', 'unção', 'conexão', 'clareza'];
  function geo() { const A = safe(); return { A, s: clamp(Math.min(A.h / 520, A.w / 640), .55, 1.3) }; }
  function release() {
    if (sky.gone) return; sky.gone = true; sky.t0 = now; Au.swell(); Au.chime(3); Au.chime(5);
    document.body.classList.remove('dk'); const h = $('#lnH'); if (h) { h.textContent = 'Ela subiu'; h.disabled = true; }
    Sky.preset('sunrise', 7); Au.mix({ wind: .4, birds: .9, pad: .9, prog: 'rise' });
    const words = WORDS.concat(S.words || []); const n = W < 600 ? 26 : 44;
    for (let i = 0; i < n; i++) setTimeout(() => lans.push({ x: Math.random() * W, y: H * (.72 + Math.random() * .2), vy: 16 + Math.random() * 24, s: 10 + Math.random() * 16, ph: Math.random() * 6, w: words[i % words.length], light: .7 + Math.random() * .3 }), 300 + i * 200 + Math.random() * 300);
    setTimeout(() => unlock('Ela subiu. E levou o dia com ela.'), 5200);
  }
  return {
    init() { R = makeRidges([{ y: .78, amp: .08, freq: 1.8, seed: 91, col: '#41566a', trees: 20, th: .03 }, { y: .88, amp: .07, freq: 2.4, seed: 95, col: '#2e4151', trees: 14, th: .05, kind: 'pine' }]); },
    start() {},
    enter(bt) {
      mode = bt.k; const g = geo();
      if (mode === 'volta' && L.k === 0) { const b = $('#orb').getBoundingClientRect(); L.x = b.left + 25 || W - 40; L.y = b.top + 25 || H - 40; L.fly = 1; }
      L.k = mode === 'soltar' || mode === 'fim' ? 0 : 1;
      if (mode === 'soltar') { sky.heat = 0; sky.gone = false; lans.length = 0; Sky.preset('predawn', 2); }
      if (mode === 'fim' && !sky.gone) { sky.gone = true; Sky.preset('sunrise', 3); }
    },
    light(v) { L.lightT = v; },
    hold(on) { if (sky.gone) return; sky.hold = on; if (on) Au.breath('in', 3); else { Au.breath('off'); if (sky.heat >= 1) release(); } },
    frame(dt, t) {
      G = geo(); const A = G.A;
      // colinas que clareiam com o sol
      const warm = sky.gone ? clamp((t - sky.t0) / 7) : mode === 'fim' ? 1 : 0;
      R[0].col = rgb(mix3(hx('#41566a'), hx('#7fae86'), warm)); R[1].col = rgb(mix3(hx('#2e4151'), hx('#4f8a63'), warm));
      // lanternas do céu
      for (let i = lans.length - 1; i >= 0; i--) { const l = lans[i]; l.y -= l.vy * dt; l.x += Math.sin(t * .6 + l.ph) * 8 * dt; const k = clamp(1 - (H - l.y) / (H * 1.3)); if (l.y < -60) { lans.splice(i, 1); continue; }
        const sc = .55 + .45 * k; skyLantern(l.x, l.y, l.s * sc, l.light * (.6 + .4 * k), t); if (l.s > 17) label(l.w, l.x, l.y + l.s * 1.6, { s: 12, c: '#fff6e0', a: .85 * k, halo: 'rgba(80,40,20,.35)' }); }
      drawRidges(R, P.nx * .6, P.ny * .4);
      // a sua lanterna (a luz do começo)
      if (L.k > .01 || L.fly) {
        const hx2 = A.cx, hy = A.y + A.h * .38;
        if (L.fly) { L.fly = Math.max(0, L.fly - dt * .8); }
        L.x = damp(L.x, hx2, L.fly ? 2.5 : 4, dt); L.y = damp(L.y, hy + Math.sin(t * 1.2) * 6, L.fly ? 2.5 : 4, dt);
        L.light = damp(L.light, L.lightT, 2, dt);
        lantern(L.x, L.y, Math.min(70, 40 + A.h * .05), L.light, 1, t);
      }
      if (mode === 'soltar') {
        const x = A.cx, y0 = A.y + A.h * .62;
        if (sky.hold && !sky.gone) { sky.heat = Math.min(1.2, sky.heat + dt * .42); if (sky.heat >= 1 && !sky.full) { sky.full = true; Au.chime(6); const h = $('#lnH'); if (h) h.textContent = 'Agora solte'; } }
        if (!sky.gone) { const sh = Math.sin(t * 30) * sky.heat * 1.5; skyLantern(x + sh, y0 - sky.heat * 14, 46 * G.s, .35 + sky.heat * .6, t); setMeter($('#lnM'), sky.heat); }
        else { sky.rise += dt; const yy = y0 - sky.rise * sky.rise * 9 - sky.rise * 24, s = 46 * G.s * Math.max(.25, 1 - sky.rise * .06);
          skyLantern(x + Math.sin(sky.rise * .8) * 30, yy, s, 1, t);
          if (yy > -80) label(S.frase ? '“' + (S.frase.length > 46 ? S.frase.slice(0, 44) + '…' : S.frase) + '”' : nome(), x + Math.sin(sky.rise * .8) * 30, yy + s * 1.7, { s: 14, c: '#fff8ea', halo: 'rgba(80,40,20,.45)', a: clamp(1 - sky.rise / 9) * clamp((yy - A.y - 40) / 80) }); }
      }
    },
    overlay(dt, t) {}
  };
})();

SC.push({
  id: 'final', num: '', title: 'Volte à sua frase', sub: 'A lanterna, o próximo ajuste e o amanhecer', world: 'ceu', env: 'predawn',
  audio: { wind: .45, pad: .6, prog: 'rise' },
  beats: [
    { k: 'volta', pos: 'lo', hideOrb: true, dark: true,
      html: () => S.frase ? '<p class="k">Final · ' + esc(Nome()) + ', lembra desta luz?</p><p class="say">“' + esc(S.frase) + '”</p><p class="lede">Foi o que você quis mudar até amanhã, no fim do dia. Leia de novo, com calma.</p>'
        : '<p class="k">Final</p><p class="say">No começo, a luz ficou vazia.</p><div class="field" style="max-width:560px"><label for="fr2">Escreva agora o que você quer mudar na sua comunicação até amanhã, no fim do dia</label><textarea id="fr2" maxlength="220"></textarea></div>',
      enter() { const a = $('#fr2'); if (a) a.addEventListener('input', () => { S.frase = a.value.trim(); store.set('frase', S.frase); }); } },
    { k: 'entao', pos: 'side', panel: true, hideOrb: true,
      html: '<p class="k">Seja honesto</p><h2>E então?</h2><p class="small">O próximo ajuste nasce da sua resposta.</p><div class="row"><button class="chip" type="button" data-ok="1">Cumpri</button><button class="chip" type="button" data-ok=".6">Cumpri em parte</button><button class="chip" type="button" data-ok=".3">Ainda não</button></div><p class="fb" id="okF" aria-live="polite"></p>' +
        '<div class="field" style="margin-top:12px"><label for="prox">O próximo ajuste</label><textarea id="prox" maxlength="240" placeholder="Ex.: Na próxima fala, vou escolher três pessoas, uma em cada lado da sala, e segurar o olhar por 3 segundos."></textarea></div>',
      enter() {
        const v = store.get('entao', { r: '', p: '' }), M = { '1': 'A luz ficou mais forte. Agora escolha o próximo ajuste, para não parar aqui.', '.6': 'Metade do caminho também é caminho. O que faltou? Esse é o seu próximo ajuste.', '.3': 'Sem culpa. A luz continua acesa. Escreva um passo menor, possível para amanhã.' };
        const set = k => { $$('[data-ok]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ok === k))); W_.ceu.light(+k * .8 + .3); $('#okF').textContent = M[k]; v.r = k; store.set('entao', v); };
        $$('[data-ok]').forEach(b => b.addEventListener('click', () => { set(b.dataset.ok); Au.chime(Math.round(+b.dataset.ok * 6)); }));
        if (v.r) set(v.r); const p = $('#prox'); p.value = v.p || ''; p.addEventListener('input', () => { v.p = p.value; store.set('entao', v); });
      } },
    { k: 'cartao', pos: 'side', panel: true, hideOrb: true,
      html: () => { const v = store.get('cartao', []); let i = 0; const g = (h, it) => '<p style="font:600 13.5px/1.2 var(--sans);margin:14px 0 4px;color:var(--moss)">' + h + '</p><ul class="checks">' + it.map(x => '<li><label><input type="checkbox" data-ct="' + i + '"' + (v[i++] ? ' checked' : '') + '><span>' + x + '</span></label></li>').join('') + '</ul>';
        return '<p class="k">Para usar antes de cada fala</p><h2>O cartão de bolso.</h2><p class="small">Marque o que já está pronto. Fica salvo neste aparelho.</p>' +
          g('Speak · quem fala', ['Sei para quem é e do que essas pessoas precisam.', 'Eu vivo o que vou dizer.', 'Vou entrar confiante, sem arrogância.']) +
          g('Share · o que digo', ['Tenho um destino em uma frase.', 'Cortei o que não é essencial.', 'Tenho uma história que traduz o princípio.', 'Vou contar do tamanho que foi.']) +
          g('Connect · com quem', ['Olhar, amar, falar.', '3 segundos por pessoa, quadrante por quadrante.', 'Mover, parar, base.', 'Respirar no ritmo do passo.']); },
      enter() { const v = store.get('cartao', []); $$('[data-ct]').forEach(c => c.addEventListener('change', () => { v[+c.dataset.ct] = c.checked; store.set('cartao', v); if (c.checked) Au.pop(300 + (+c.dataset.ct) * 25); W_.ceu.light(.5 + v.filter(Boolean).length / 11 * .7); })); } },
    { k: 'soltar', pos: 'top', hideOrb: true, dark: true, lock: 'Segure, encha de luz e solte',
      html: '<p class="k">Última coisa</p><h2>Solte a sua lanterna.</h2><p class="lede">O caminho continua na próxima fala. Segure para encher a lanterna de luz e solte quando estiver cheia.</p>' +
        '<div class="row" style="margin-top:12px"><button class="hold" type="button" id="lnH">Segure para acender</button></div><div class="meter" id="lnM" style="max-width:320px"><span><b>Luz</b></span><i></i></div>',
      enter() { holdable($('#lnH'), () => W_.ceu.hold(true), () => W_.ceu.hold(false)); } },
    { k: 'fim', pos: 'c', panel: true, hideOrb: true, calm: .15,
      html: '<svg class="logo" viewBox="{{LOGO_VB0}}" aria-label="Express U" role="img" style="width:120px;margin-bottom:12px"><use href="#xu"/></svg><h2>Speak · Share · Connect.</h2>' +
        '<p style="max-width:56ch;margin:0 auto 6px">Esta experiência nasceu do Communications Workshop da Express U, conduzido por Paulo Leal. Para continuar aprendendo, acompanhe a Express U.</p>' +
        '<div class="people"><div class="person"><img src="img/paulo-leal.webp" alt="Paulo Leal" style="object-position:50% 18%">Paulo Leal<small>Founder &amp; CEO</small></div><div class="person"><img src="img/grazie-schmitt.webp" alt="Grazie Schmitt" style="object-position:50% 22%">Grazie Schmitt<small>Founder &amp; COO</small></div></div>' +
        '<div class="row" style="justify-content:center"><a class="btn solid" href="https://www.instagram.com/expressu.me/" target="_blank" rel="noopener">@expressu.me no Instagram</a><a class="btn" href="https://claude.ai/artifact/Gbt91msEPdymN69seUz3jm" target="_blank" rel="noopener">Ler o ebook completo</a></div>' +
        '<p><button class="link" type="button" id="again2">Recomeçar a experiência</button></p>' +
        '<p class="cred">Conteúdo baseado no Communications Workshop da Express U, conduzido por Paulo Leal, a partir das anotações de um participante. Alguns exercícios e exemplos foram criados para esta edição e estão indicados no texto. Textos bíblicos: Bíblia Sagrada, Nova Versão Internacional®, NVI®. Copyright © 1993, 2000 Biblica, Inc.® Usado com permissão. Todos os direitos reservados. Fotos de paisagens em domínio público (CC0), via Openverse: jreyes18, Negative Space, Bigul Malayi, Julian Jagtenberg, Chetan Vaghela, Rafel Jesús, annezazu, Roy Tanck, Guste Cibulskyte, sebascordero15. Fotos de Paulo Leal e Grazie Schmitt: Express U. Som e imagens desta experiência gerados ao vivo, no seu aparelho.</p>',
      enter() { $('#again2').addEventListener('click', () => { store.clear(); S.nome = ''; S.frase = ''; S.words = []; go(0, 1); }); } }
  ]
});
