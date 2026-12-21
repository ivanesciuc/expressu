/* ===================== 5 · Os 4 Cs da Comunicação (o lago) ===================== */
W_.lago = (() => {
  let R, mode = '', off = null, octx = null, G = null;
  const st = { fog: 1, fogT: 1, cab: 0, crates: 8, cratesT: 8, bx: 0, bk: 0, lights: 0, lightsT: 0, q: 0, qT: 0, inf: 0, infT: 0, cred: 1, fio: 0, fioK: 0 };
  const drops = [];
  function geo() { const A = safe(), hz = Math.round(Math.max(A.y + A.h * .42, H * .4)); return { A, hz, s: clamp(Math.min(A.h / 520, A.w / 700), .55, 1.3) }; }
  function scene(c, t) {
    // o que fica acima da linha d'água: margem distante e o destino
    const g = G, hz = g.hz, A = g.A;
    c.clearRect(0, 0, W, hz + 2);
    const ridges = [[.2, '#b9d0c6', 1.3, 3], [.12, '#9dbcae', 2.2, 7], [.06, '#7ea893', 3.1, 11]];
    ridges.forEach(([amp, col, fr, sd]) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, hz + 2); for (let x = 0; x <= W; x += 10) c.lineTo(x, hz - amp * H * .5 * f1(x / W * fr + sd) - 4); c.lineTo(W, hz + 2); c.fill();
      c.fillStyle = col; for (let i = 0; i < 30; i++) { const x = ((i * 97 + sd * 31) % 100) / 100 * W, y = hz - amp * H * .5 * f1(x / W * fr + sd) - 2, h = (10 + (i * 13 % 9)) * g.s * (1 + amp * 2); c.beginPath(); c.moveTo(x, y - h); c.lineTo(x + h * .28, y); c.lineTo(x - h * .28, y); c.fill(); } });
    // o destino: uma casinha com luz
    const cx = A.x + A.w * .72, cy = hz - 12 * g.s, k = st.cab;
    if (k > .01) {
      c.globalAlpha = k; c.fillStyle = '#4b3a2e'; c.fillRect(cx - 16 * g.s, cy - 18 * g.s, 32 * g.s, 18 * g.s);
      c.beginPath(); c.moveTo(cx - 21 * g.s, cy - 18 * g.s); c.lineTo(cx, cy - 34 * g.s); c.lineTo(cx + 21 * g.s, cy - 18 * g.s); c.fill();
      c.fillStyle = '#ffd77a'; c.fillRect(cx - 5 * g.s, cy - 12 * g.s, 10 * g.s, 9 * g.s);
      c.globalCompositeOperation = 'lighter'; c.globalAlpha = k * (.8 + .2 * Math.sin(t * 2)); c.drawImage(glowImg('#ffd27a'), cx - 70 * g.s, cy - 78 * g.s, 140 * g.s, 140 * g.s); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
    }
    return { cx, cy };
  }
  return {
    init() { off = document.createElement('canvas'); octx = off.getContext('2d'); },
    resize() { if (!off) return; off.width = Math.round(W * DPR); off.height = Math.round(H * DPR); octx.setTransform(DPR, 0, 0, DPR, 0, 0); },
    start() { this.resize(); },
    enter(bt, s) {
      mode = bt.k; if (!off.width) this.resize();
      if (mode === 'clareza') this.fogLevel(store.get('clar', []).filter(v => v && v.trim().length > 2).length);
      else if (mode !== 'titulo') { st.fogT = .1; }
      st.lightsT = mode === 'tempo' || mode === 'curiosidade' || mode === 'candura' ? 1 : 0;
      st.qT = 0; if (mode !== 'candura') st.infT = 0;
      st.fio = mode === 'fio' && s >= 1 ? 1 : 0;
      if (mode === 'fio') st.fioK = 0;
    },
    step(s) { if (mode === 'fio') { st.fio = s >= 1 ? 1 : 0; st.fioK = 0; } },
    fogLevel(n) { st.fogT = 1 - n / 4; if (n >= 4) { Sky.preset('lake', 2); Au.chime(6); } else Sky.preset('lakefog', 2); Sky.tgt.fog = lerp(.12, 1.15, st.fogT); },
    crates(n) { if (n < st.cratesT) { drops.push({ x: st.bx, t: now }); Au.pop(200, .2); } st.cratesT = n; },
    people(n) { st.nPeople = n; },
    ask(on) { st.qT = on ? 1 : 0; },
    inflate(v) { st.infT = v; },
    frame(dt, t) {
      G = geo(); const g = G, hz = g.hz, A = g.A;
      st.fog = damp(st.fog, st.fogT, 1.4, dt); st.cab = damp(st.cab, clamp(1.05 - st.fog * 1.1), 1.5, dt);
      st.lights = damp(st.lights, st.lightsT, 2, dt); st.q = damp(st.q, st.qT, 2, dt); st.inf = damp(st.inf, st.infT, 3, dt); st.crates = damp(st.crates, st.cratesT, 4, dt);
      const dest = scene(octx, t);
      ctx.drawImage(off, 0, 0, W, H);
      // água
      const wg = ctx.createLinearGradient(0, hz, 0, H); wg.addColorStop(0, '#cfe3e4'); wg.addColorStop(1, '#8fb9bd');
      ctx.fillStyle = wg; ctx.fillRect(0, hz, W, H - hz);
      // reflexo, ondulado pela fala aumentada
      const amp = 1.5 + st.inf * 10, freq = .045 + st.inf * .02, step = 3;
      ctx.globalAlpha = .55 - st.inf * .08;
      for (let y = 0; y < Math.min(hz, H - hz); y += step) {
        const dx = Math.sin(y * freq + t * 2.2) * amp * (.3 + y / (H - hz)), sy = hz - y - step;
        if (sy < 0) break;
        ctx.drawImage(off, 0, sy * DPR, off.width, step * DPR, dx, hz + y, W, step);
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(0, hz, W, 1.5);
      for (let i = 0; i < 14; i++) { const y = hz + 8 + i * i * 2.4, x = ((t * 8 * (1 + i * .1) + i * 120) % (W + 200)) - 100; ctx.fillStyle = 'rgba(255,255,255,' + (.25 - i * .012) + ')'; ctx.fillRect(x, y, 40 + i * 6, 1.2); }
      // barco
      if (mode === 'concisao' || mode === 'fio') {
        const sx = A.x + A.w * .12, ex = dest.cx - 30 * g.s, by0 = hz + (H - hz) * .3;
        const speed = mode === 'fio' ? .07 : .02 + (8 - st.crates) * .016;
        st.bk += dt * speed; if (st.bk > 1.08) st.bk = 0;
        const k = clamp(st.bk), x = lerp(sx, ex, k);
        let y = by0;
        if (mode === 'fio') {
          ctx.setLineDash([4, 10]); ctx.strokeStyle = 'rgba(1,83,63,.45)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx, by0); ctx.lineTo(ex, by0); ctx.stroke(); ctx.setLineDash([]);
          if (st.fio) { const a = smooth(.3, .45, k) * (1 - smooth(.6, .75, k)); y = by0 + a * 70 * g.s;
            label('(', lerp(sx, ex, .37), by0 + 40 * g.s, { s: 40 * g.s, w: 400, c: '#b8613d' }); label(')', lerp(sx, ex, .68), by0 + 40 * g.s, { s: 40 * g.s, w: 400, c: '#b8613d' });
            label('abrindo um parêntese…', lerp(sx, ex, .52), by0 + 100 * g.s, { s: 13, c: '#b8613d' }); }
          label('destino', ex, by0 - 26 * g.s, { s: 12, c: '#01533f' });
        }
        st.bx = x; const bob = Math.sin(t * 2.2) * 2, s = g.s;
        const n = Math.round(st.crates);
        for (let i = 0; i < n; i++) { ctx.fillStyle = i % 2 ? '#b8613d' : '#9a6a45'; ctx.fillRect(x - 26 * s + (i % 4) * 13 * s, y - 14 * s - Math.floor(i / 4) * 11 * s + bob, 11 * s, 10 * s); }
        ctx.fillStyle = '#3c2f25'; ctx.beginPath(); ctx.moveTo(x - 36 * s, y - 4 * s + bob); ctx.lineTo(x + 36 * s, y - 4 * s + bob); ctx.lineTo(x + 26 * s, y + 8 * s + bob); ctx.lineTo(x - 28 * s, y + 8 * s + bob); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 1.5; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x - 36 * s - i * 14 * s * (1 + speed * 10), y + 8 * s + i * 2); ctx.lineTo(x - 36 * s - i * 14 * s * (1 + speed * 10) - 18 * s, y + 8 * s + i * 2); ctx.stroke(); }
        for (let i = drops.length - 1; i >= 0; i--) { const d = drops[i], k2 = (t - d.t) / 1.6; if (k2 > 1) { drops.splice(i, 1); continue; } ctx.strokeStyle = 'rgba(255,255,255,' + (1 - k2) + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(d.x, by0 + 10, 10 + k2 * 60, (10 + k2 * 60) * .3, 0, 0, TAU); ctx.stroke(); }
      }
      // pessoas na margem (o tempo delas)
      if (st.lights > .01) {
        const n = Math.min(320, st.nPeople || 0), y0 = H - 18, cols = Math.max(20, Math.floor(A.w / 12));
        for (let i = 0; i < n; i++) { const cx2 = A.x + 10 + (i % cols) * (A.w - 20) / cols + (Math.floor(i / cols) % 2) * 5, cy2 = y0 - Math.floor(i / cols) * 11 - 4 * Math.sin(i);
          const tw = .55 + .45 * Math.sin(t * 1.3 + i * 1.7), cr = clamp(1 - st.inf * .33 * (i % 3 === 0 ? 1.4 : .8));
          glow(cx2, cy2, 7 + 3 * tw, '#ffd27a', st.lights * tw * cr * .9);
          if (st.q > .05 && i % 9 === 0) { const k3 = ((t * .25 + i * .13) % 1); label('?', cx2, cy2 - 20 - k3 * 120, { s: 15, c: '#b8613d', a: st.q * (1 - k3) }); }
        }
      }
      // névoa sobre o lago
      if (st.fog > .02) for (let i = 0; i < 6; i++) { const y = hz - 30 + i * (H - hz) / 5, x = ((t * (8 + i * 4) + i * 300) % (W + 1000)) - 500; ctx.globalAlpha = st.fog * .75; ctx.drawImage(softImg('#f3f6f3'), x - 600, y - 90, 1500, 220); ctx.drawImage(softImg('#f3f6f3'), x - 600 - (W + 1000), y - 90, 1500, 220); }
      ctx.globalAlpha = 1;
      if (mode === 'clareza' && st.cab > .6) label('o destino', dest.cx, dest.cy - 46 * g.s, { s: 13, c: '#01533f', a: st.cab });
    },
    overlay(dt, t) { if (Math.random() < dt * 10) emit({ x: Math.random() * W, y: H * (.4 + Math.random() * .5), vx: 6 + Math.random() * 10, vy: -2, life: 6, r: 30 + Math.random() * 40, col: '#ffffff', a: .25, fadeIn: 2, add: false }); }
  };
})();

const CUTS = [
  ['Bom, antes de começar, deixa eu contar como foi difícil preparar esta mensagem.', 0], ['Amanhã, antes de pegar o celular, separe cinco minutos de silêncio com Deus.', 1],
  ['Eu ia falar também sobre jejum, mas fica para outro dia.', 0], ['No silêncio, a gente para de falar e começa a ouvir.', 1],
  ['Aliás, falando em silêncio, vocês viram aquele vídeo que viralizou esta semana?', 0], ['Jesus se retirava para lugares tranquilos para orar.', 1],
  ['Enfim, acho que é isso, não sei se ficou claro, mas é mais ou menos isso.', 0], ['Cinco minutos. Amanhã. Antes do celular.', 1]
];
const INF = [['40 pessoas', 'duas delas', 'bonito', 100, 'Do tamanho que foi. Quem estava lá confirma cada palavra.'], ['umas 60 pessoas', 'algumas delas', 'lindo', 72, 'Só um arredondamento… Mas quem contou as cadeiras percebe.'],
  ['mais de cem pessoas', 'várias delas', 'o mais forte do ano', 38, 'Agora a história serve a quem conta. O reflexo já não mostra o que aconteceu.'], ['uma multidão', 'quase todas', 'um avivamento como nunca se viu', 8, 'Você queria agradar e perdeu o mais caro: a confiança. Da próxima vez, ninguém vai saber em que parte acreditar.']];
const brl = n => 'R$ ' + Math.round(n).toLocaleString('pt-BR');

SC.push({
  id: 'quatro-cs', num: 5, title: 'Os 4 Cs da Comunicação', sub: 'O lago: clareza, concisão, curiosidade e candura', world: 'lago', env: 'lakefog',
  audio: { water: .5, wind: .45, birds: .25, pad: .45, prog: 'deep' },
  beats: [
    { k: 'titulo', pos: 'lo', photo: 'clareza', dark: true,
      html: '<p class="k"><b>Parada 5</b> de 6</p><h1 class="big">Os 4 Cs da Comunicação</h1><p class="lede">Clareza, concisão, curiosidade e candura. Para a mensagem chegar sem desvio, sem excesso e sem enfeite.</p>' },
    { k: 'clareza', pos: 'side', panel: true, env: 'lakefog', lock: 'Desça os quatro níveis para a névoa abrir',
      html: '<p class="k">1º C · Clareza</p><h2>Um assunto não é um destino.</h2><p class="small">Grande parte do nervosismo vem de não saber aonde você quer chegar. Pergunte “o que eu quero comunicar?” e desça um nível de cada vez. <button class="link" type="button" id="cEx" style="min-height:0;padding:0">Ver um exemplo</button></p>' +
        ['Superfície · o assunto', 'Mais fundo · a ideia', 'Mais fundo ainda · o aprendizado', 'Fundo · o destino'].map((l, i) => '<div class="field"><label for="cl' + i + '">' + l + '</label><input type="text" id="cl' + i + '" maxlength="160"></div>').join('') + '<p class="fb" id="clFb" aria-live="polite"></p>',
      enter() {
        const v = store.get('clar', ['', '', '', '']);
        const upd = () => { const n = v.filter(x => x && x.trim().length > 2).length; W_.lago.fogLevel(n); store.set('clar', v); $('#clFb').textContent = n >= 4 ? 'A névoa abriu. Agora você sabe aonde quer chegar, e quem sabe o destino sempre acha o caminho de volta.' : ''; if (n >= 4) unlock(); };
        for (let i = 0; i < 4; i++) { const el = $('#cl' + i); el.value = v[i] || ''; el.addEventListener('input', () => { const before = v.filter(x => x && x.trim().length > 2).length; v[i] = el.value; const after = v.filter(x => x && x.trim().length > 2).length; if (after > before) Au.chime(after); upd(); }); }
        $('#cEx').addEventListener('click', () => { const ex = ['Quero falar sobre oração.', 'Quero mostrar que orar não é só pedir.', 'Quero que as pessoas aprendam a ouvir a Deus em silêncio.', 'Quero que, amanhã cedo, cada pessoa fique cinco minutos em silêncio com Deus antes de pegar o celular.'];
          ex.forEach((x, i) => setTimeout(() => { $('#cl' + i).value = x; v[i] = x; Au.chime(i + 1); upd(); }, i * 650)); });
        upd();
      } },
    { k: 'concisao', pos: 'side', panel: true, env: 'lake',
      html: '<p class="k">2º C · Concisão · o motor</p><h2>Corte o que não é essencial.</h2><p class="small">Destino: que cada pessoa separe cinco minutos de silêncio com Deus amanhã cedo. Toque nas frases que não ajudam a chegar lá. Cada uma é uma caixa a menos no barco.</p>' +
        '<div class="cut">' + CUTS.map((c, i) => '<button type="button" data-cut="' + i + '">' + c[0] + '</button>').join('') + '</div>' +
        '<div class="stat"><span><b id="cW">0</b>palavras a menos</span><span><b id="cS">0 s</b>de tempo devolvido</span></div><div class="row"><button class="chip" type="button" id="cChk">Conferir</button><button class="link" type="button" id="cRs">Recomeçar</button></div><p class="fb" id="cFb" aria-live="polite"></p>',
      enter() {
        const cut = new Set();
        const upd = () => { const w = [...cut].reduce((a, i) => a + CUTS[i][0].split(/\s+/).length, 0); $('#cW').textContent = w; $('#cS').textContent = Math.round(w / 2.4) + ' s'; W_.lago.crates(8 - cut.size); };
        $$('[data-cut]').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.cut; if (cut.has(i)) { cut.delete(i); b.classList.remove('gone'); } else { cut.add(i); b.classList.add('gone'); } b.classList.remove('bad'); upd(); }));
        $('#cChk').addEventListener('click', () => { const ok = [...cut].filter(i => !CUTS[i][1]).length, bad = [...cut].filter(i => CUTS[i][1]);
          bad.forEach(i => { const b = $('[data-cut="' + i + '"]'); b.classList.remove('gone'); b.classList.add('bad'); cut.delete(i); }); upd();
          $('#cFb').className = 'fb' + (bad.length ? ' warn' : ''); $('#cFb').textContent = ok + ' de 4 cortes certos.' + (bad.length ? ' As frases em destaque levam ao destino: devolvi ao barco.' : ok === 4 ? ' O barco está leve. A mensagem avança.' : ' Ainda tem peso sobrando.'); ok === 4 && !bad.length ? Au.chime(6) : Au.low(); });
        $('#cRs').addEventListener('click', () => { cut.clear(); $$('[data-cut]').forEach(b => b.classList.remove('gone', 'bad')); $('#cFb').textContent = ''; upd(); });
        upd();
      } },
    { k: 'tempo', pos: 'side', panel: true, env: 'lake',
      html: '<p class="k">Concisão · o valor do tempo</p><h2>Quanto vale meia hora?</h2><p class="small">O exemplo do workshop: se 30 minutos do tempo de alguém valem R$ 10.000, a sua comunicação precisa entregar um valor igual ou maior para essa pessoa decidir te ouvir. Faça a conta da sua próxima fala. Cada luz na margem é uma pessoa.</p>' +
        '<div class="field"><label for="tP">Pessoas na sala</label><input type="number" id="tP" min="1" max="5000" value="200" inputmode="numeric"></div><div class="field"><label for="tM">Minutos da sua fala</label><input type="number" id="tM" min="1" max="300" value="10" inputmode="numeric"></div><div class="field"><label for="tV">Quanto vale 1 hora de cada pessoa (R$)</label><input type="number" id="tV" min="0" max="100000" value="25" inputmode="numeric"></div>' +
        '<div class="stat"><span><b id="tR">R$ 0</b>que a sala investe em você</span><span><b id="tH">0 h</b>de vida, somadas</span></div><p class="small">A sua fala precisa entregar mais do que isso.</p>',
      enter() { const f = () => { const p = Math.max(0, +$('#tP').value || 0), m = Math.max(0, +$('#tM').value || 0), v = Math.max(0, +$('#tV').value || 0), h = p * m / 60;
          $('#tR').textContent = brl(h * v); $('#tH').textContent = h.toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + ' h'; W_.lago.people(p); };
        ['tP', 'tM', 'tV'].forEach(id => $('#' + id).addEventListener('input', f)); f(); } },
    { k: 'curiosidade', pos: 'side', panel: true, env: 'lake',
      html: '<p class="k">3º C · Curiosidade</p><h2>Abra uma pergunta. Entregue aos poucos.</h2><p class="small">Quem quer saber o fim presta atenção no meio. Qual abertura acende a margem?</p>' +
        '<button class="opt" type="button" data-cu="0"><small>Anunciar</small>Hoje eu vou falar sobre a importância da oração antes das decisões.</button><button class="opt" type="button" data-cu="1"><small>Abrir uma pergunta</small>Jesus passou uma noite inteira orando. O que ele fez logo de manhã mudou a vida de doze pessoas. Até o fim de hoje, você vai saber o que foi.</button>' +
        '<p class="fb" id="cuFb" aria-live="polite"></p><p style="font:600 14px/1.3 var(--sans);margin:14px 0 6px">E seja curioso pelo seu público. Leve para o organizador:</p><ol class="steps" style="font-size:15px"><li><span>Como é o público?</span></li><li><span>Qual é a idade das pessoas?</span></li><li><span>O que elas estão vivendo agora?</span></li></ol><button class="chip" type="button" id="cuCp">Copiar as perguntas</button>',
      enter() {
        $$('[data-cu]').forEach(b => b.addEventListener('click', () => { $$('[data-cu]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); const on = b.dataset.cu === '1'; W_.lago.ask(on);
          $('#cuFb').textContent = on ? 'A margem se acendeu de perguntas. A resposta está em Lucas 6:12-13. Exemplo criado para esta experiência.' : 'Verdadeiro, mas ninguém precisa esperar pelo fim. A curiosidade não acendeu.'; on ? Au.chime(5) : Au.low(); }));
        $('#cuCp').addEventListener('click', () => { const t = 'Perguntas para o organizador:\n1. Como é o público?\n2. Qual é a idade das pessoas?\n3. O que elas estão vivendo agora?\n4. Quanto tempo eu tenho, de verdade?\n5. Como é a sala: som, temperatura, assentos?';
          const ok = () => { $('#cuCp').textContent = 'Copiadas'; Au.chime(3); }, no = () => { $('#cuCp').textContent = 'Não deu para copiar aqui'; };
          try { navigator.clipboard.writeText(t).then(ok, no); } catch (e) { no(); } });
        W_.lago.people(140);
      } },
    { k: 'candura', pos: 'side', panel: true, env: 'lake',
      html: '<p class="k">4º C · Candura · pureza</p><h2>Aumente a história.</h2><p class="small">Quando a gente quer agradar em vez de servir, a história cresce. Arraste e olhe o reflexo no lago.</p>' +
        '<p class="fb" id="inS" style="font-family:var(--serif);font-size:17px;background:#fff;border:1px solid var(--line)"></p><label class="sr" for="inR">Quanto eu aumento</label><input type="range" id="inR" min="0" max="3" step="1" value="0"><div class="scale3"><span>do tamanho que foi</span><span>para impressionar</span></div>' +
        '<div class="meter" id="inM"><span><b>Credibilidade</b><em id="inP" style="font-style:normal">100%</em></span><i></i></div><p class="small" id="inT"></p><div id="inV"></div>',
      enter() { const r = $('#inR'), f = () => { const i = +r.value, L = INF[i]; $('#inS').innerHTML = 'No sábado, o evento reuniu <b>' + L[0] + '</b>. No domingo, <b>' + L[1] + '</b> voltaram, e o louvor foi <b>' + L[2] + '</b>.';
          setMeter($('#inM'), L[3] / 100); $('#inP').textContent = L[3] + '%'; $('#inT').textContent = L[4]; W_.lago.inflate(i);
          $('#inV').innerHTML = i === 0 ? '<p class="verse" style="font-size:18px;margin:12px 0 4px;text-align:left">“Cada palavra de Deus é comprovadamente pura; ele é um escudo para quem nele se refugia. Nada acrescente às palavras dele, do contrário, ele o repreenderá e mostrará que você é mentiroso.”</p><p class="ref">Provérbios 30:5-6 <span>· NVI</span></p>' : ''; };
        r.addEventListener('input', () => { f(); +r.value ? Au.low(.08) : Au.chime(4); }); W_.lago.people(140); f(); } },
    { k: 'fio', pos: 'top', env: 'lake', steps: 1,
      html: s => s === 0 ? '<p class="k">A credibilidade</p><p class="say">Não é formada no púlpito. É formada no dia a dia.</p><p class="lede">No workshop: “A sua esposa precisa ver o homem de Deus que a igreja vê.” Vale para qualquer casa, para qualquer pessoa que fala.</p>'
        : '<p class="k">Pergunta da plateia · e quando eu perco o fio?</p><p class="say">Quem sabe o destino sempre acha o caminho de volta.</p><p class="lede">E dá para assumir o desvio em voz alta: “Abrindo um parêntese…”. Depois feche e volte. A plateia acompanha quem avisa.</p>' },
    { k: 'leve', pos: 'top', panel: true, env: 'lake',
      html: '<p class="k">Em resumo</p><h2>Leve daqui.</h2><ol class="recap"><li>Clareza: pergunte “o que eu quero comunicar?” até chegar a um destino.</li><li>Concisão: comunique o essencial. O tempo de quem ouve tem valor.</li><li>Curiosidade: abra perguntas e entregue aos poucos. E seja curioso pelo público.</li><li>Candura: conte do tamanho que foi. A credibilidade se forma no dia a dia.</li></ol>' }
  ]
});
