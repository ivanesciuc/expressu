/* ===================== núcleo ===================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const TAU = Math.PI * 2;
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
let now = 0, started = false;
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }

/* armazenamento local, sempre protegido */
const store = {
  get(k, d) { try { const v = localStorage.getItem('xui:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('xui:' + k, JSON.stringify(v)); } catch (e) {} },
  clear() { try { Object.keys(localStorage).filter(k => k.startsWith('xui:')).forEach(k => localStorage.removeItem(k)); } catch (e) {} }
};
const S = { nome: store.get('nome', ''), frase: store.get('frase', ''), words: store.get('words', []) };
const nome = () => S.nome || 'você';
const Nome = () => S.nome || 'Você';
function keepWord(w) { w = String(w || '').trim(); if (!w || S.words.includes(w)) return; S.words.push(w); if (S.words.length > 24) S.words.shift(); store.set('words', S.words); }

/* tela */
const cv = $('#world'), ctx = cv.getContext('2d');
let W = 0, H = 0, DPR = 1;
const P = { x: -1, y: -1, nx: 0, ny: 0, down: false, sx: 0, sy: 0, moved: 0, id: null, has: false };
function resize() {
  DPR = Math.min(2, window.devicePixelRatio || 1);
  W = innerWidth; H = innerHeight;
  cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  if (typeof Sky !== 'undefined') Sky.resize();
  safeDirty = true;
  if (cur.w && W_[cur.w] && W_[cur.w].resize) W_[cur.w].resize();
}

/* área livre para o mundo (fora do painel de texto e dos controles) */
let safeDirty = true, SAFE = { x: 0, y: 0, w: 0, h: 0, cx: 0, cy: 0 };
function safe() {
  if (!safeDirty) return SAFE;
  const top = ($('#top').getBoundingClientRect().bottom || 70) + 6;
  const ctrlR = $('.cbtns').getBoundingClientRect();
  const hintR = $('#hint').getBoundingClientRect();
  let bottom = Math.min(ctrlR.top || H, hintR.height ? hintR.top : H) - 10;
  let x = 0, y = top, w = W, h = bottom - top;
  const tx = $('#beat .tx');
  if (tx) {
    const r = tx.getBoundingClientRect();
    const beat = $('#beat');
    if (beat.classList.contains('side') && W >= 900) { x = r.right + 16; w = W - x; }
    else if (beat.classList.contains('top') || beat.classList.contains('side')) { y = Math.max(y, r.bottom + 10); h = bottom - y; }
    else if (beat.classList.contains('lo')) { h = Math.max(120, r.top - 10 - y); }
  }
  if (h < 140) { h = 140; }
  SAFE = { x, y, w, h, cx: x + w / 2, cy: y + h / 2 };
  safeDirty = false;
  return SAFE;
}

/* ===================== cenas ===================== */
const W_ = {};          // módulos de mundo
const SC = [];          // cenas, preenchidas pelos arquivos de cena
const cur = { s: 0, b: 0, step: 0, w: null, beat: null, t0: 0, locked: false };
const beatEl = $('#beat'), nextB = $('#next'), backB = $('#back'), hint = $('#hint'), nextL = $('#nextL');

function sceneIndex(id) { return SC.findIndex(s => s.id === id); }
function beatAt(s, b) { return SC[s] && SC[s].beats[b]; }

let transitioning = false;
function go(s, b = 0, opt = {}) {
  if (s < 0 || s >= SC.length) return;
  const sc = SC[s]; b = clamp(b, 0, sc.beats.length - 1);
  const changingScene = s !== cur.s || !cur.beat;
  const prevBeat = cur.beat;
  if (prevBeat && prevBeat.leave) { try { prevBeat.leave(); } catch (e) { console.error(e); } }
  const apply = () => {
    cur.s = s; cur.b = b; cur.step = opt.step || 0; cur.beat = sc.beats[b]; cur.t0 = now;
    if (changingScene || cur.w !== sc.world) {
      const prevW = cur.w;
      if (prevW && W_[prevW] && W_[prevW].exit) W_[prevW].exit();
      cur.w = sc.world;
      if (W_[cur.w] && W_[cur.w].init && !W_[cur.w]._ok) { W_[cur.w].init(); W_[cur.w]._ok = true; }
      if (W_[cur.w] && W_[cur.w].start) W_[cur.w].start();
    }
    render();
    store.set('pos', [sc.id, b]);
    const seen = store.get('seen', {}); seen[sc.id] = Math.max(seen[sc.id] || 0, b); store.set('seen', seen);
    if (!opt.noHash) setHash(sc.id);
  };
  if (changingScene && prevBeat && !RM) {
    transitioning = true;
    veil(true);
    Au.whoosh();
    setTimeout(() => { apply(); setTimeout(() => { veil(false); transitioning = false; }, 120); }, 720);
  } else apply();
}
function veil(on) { $('#veil').classList.toggle('on', on); }

function render() {
  const sc = SC[cur.s], bt = cur.beat;
  beatEl.classList.add('out');
  setTimeout(() => {
    beatEl.className = 'beat ' + (bt.pos || 'c') + (bt.panel ? ' pnl' : '');
    const html = typeof bt.html === 'function' ? bt.html(cur.step) : bt.html;
    beatEl.innerHTML = '<div class="tx' + (bt.panel ? ' pn' : '') + '">' + html + '</div>';
    Array.from($('.tx', beatEl).children).forEach((el, i) => el.style.setProperty('--d', i));
    orbShow(!bt.hideOrb);
    document.body.classList.toggle('dk', !!bt.dark);
    Photo.set(bt.photo || null, bt.photoPos);
    Sky.preset(bt.env || sc.env || 'mist', bt.envT);
    Au.mix(bt.audio || sc.audio || {});
    $('#where').innerHTML = started ? '<b>' + (sc.num ? sc.num + ' · ' : '') + esc(sc.title) + '</b>' : '';
    $('#bar i').style.width = (progress() * 100).toFixed(1) + '%';
    cur.locked = !!bt.lock;
    updateCtrl();
    safeDirty = true;
    if (W_[cur.w] && W_[cur.w].enter) { try { W_[cur.w].enter(bt, cur.step); } catch (e) { console.error(e); } }
    if (bt.enter) { try { bt.enter(cur.step); } catch (e) { console.error(e); } }
    beatEl.classList.remove('out');
    requestAnimationFrame(() => { safeDirty = true; });
    $$('.pn .fb', beatEl).forEach(el => { try { new MutationObserver(() => { if (el.textContent) setTimeout(() => el.scrollIntoView({ block: 'nearest', behavior: RM ? 'auto' : 'smooth' }), 60); }).observe(el, { childList: true, characterData: true, subtree: true }); } catch (e) {} });
    const f = $('[data-focus]', beatEl);
    if (f && !('ontouchstart' in window)) setTimeout(() => f.focus({ preventScroll: true }), 500);
  }, cur.beat === null ? 0 : 260);
}
function progress() {
  let total = 0, done = 0;
  SC.forEach((s, i) => { total += s.beats.length; if (i < cur.s) done += s.beats.length; });
  return clamp((done + cur.b + 1) / total);
}
function updateCtrl() {
  const bt = cur.beat; if (!bt) return;
  const steps = bt.steps || 0;
  const last = cur.s === SC.length - 1 && cur.b === SC[cur.s].beats.length - 1 && cur.step >= steps;
  $('#ctrl').classList.toggle('hide', !!bt.noCtrl);
  nextB.hidden = !!bt.noNext || last;
  backB.hidden = cur.s === 0 && cur.b === 0;
  nextB.disabled = cur.locked;
  let lab = bt.next || 'Continuar';
  if (!steps || cur.step >= steps) {
    if (cur.b === SC[cur.s].beats.length - 1 && SC[cur.s + 1]) lab = bt.next || (W < 560 ? 'Próxima parada' : 'Seguir para ' + SC[cur.s + 1].title);
  }
  nextL.textContent = lab;
  hint.innerHTML = cur.locked ? esc(bt.lock) + ' <button class="link" type="button" id="skip">pular</button>' : (bt.hint ? esc(bt.hint) : '');
  safeDirty = true;
}
function unlock(msg) {
  if (!cur.locked) return;
  cur.locked = false; updateCtrl();
  if (msg) hint.textContent = msg;
  Au.chime(2);
  nextB.animate && !RM && nextB.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 600, easing: 'ease-out' });
}
function next() {
  if (transitioning) return;
  const bt = cur.beat;
  if (cur.locked) return;
  if (bt.gesture) { try { bt.gesture(cur.step); } catch (e) { console.error(e); } }
  if (bt.steps && cur.step < bt.steps) {
    cur.step++;
    if (bt.onStep) bt.onStep(cur.step);
    if (W_[cur.w] && W_[cur.w].step) W_[cur.w].step(cur.step, bt);
    const tx = $('.tx', beatEl);
    tx.style.opacity = 0;
    setTimeout(() => {
      tx.innerHTML = bt.html(cur.step);
      Array.from(tx.children).forEach((el, i) => el.style.setProperty('--d', i));
      tx.style.opacity = '';
      updateCtrl();
    }, 220);
    Au.tick();
    return;
  }
  if (cur.b < SC[cur.s].beats.length - 1) go(cur.s, cur.b + 1);
  else if (cur.s < SC.length - 1) go(cur.s + 1, 0);
}
function back() {
  if (transitioning) return;
  if (cur.b > 0) go(cur.s, cur.b - 1);
  else if (cur.s > 0) go(cur.s - 1, SC[cur.s - 1].beats.length - 1);
}
nextB.addEventListener('click', () => { Au.tick(); next(); });
backB.addEventListener('click', () => { Au.tick(); back(); });
hint.addEventListener('click', e => { if (e.target.id === 'skip') { cur.locked = false; updateCtrl(); next(); } });
document.addEventListener('keydown', e => {
  if (e.target.closest('input,textarea,select,[contenteditable]')) return;
  if ($('#menu').classList.contains('on')) { if (e.key === 'Escape') menu(false); return; }
  if (cur.beat && cur.beat.key && cur.beat.key(e) === true) { e.preventDefault(); return; }
  if (W_[cur.w] && W_[cur.w].key && W_[cur.w].key(e) === true) { e.preventDefault(); return; }
  if (e.key === 'ArrowRight' || e.key === 'PageDown') { if (!nextB.disabled && !nextB.hidden) { e.preventDefault(); next(); } }
  else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { if (!backB.hidden) { e.preventDefault(); back(); } }
});

/* endereço: #nome-da-cena */
let hashLock = false;
function setHash(id) {
  if (location.hash.slice(1) === id) return;
  hashLock = true;
  try { history.replaceState(null, '', '#' + id); } catch (e) { location.hash = id; }
  setTimeout(() => hashLock = false, 50);
}
addEventListener('hashchange', () => {
  if (hashLock) return;
  const i = sceneIndex(location.hash.slice(1));
  if (i >= 0 && i !== cur.s && started) go(i, i === 0 ? 1 : 0, { noHash: true });
});
$('#home').addEventListener('click', e => { e.preventDefault(); if (started) go(0, started ? 1 : 0); });

/* mapa das cenas */
function buildMenu() {
  $('#menuL').innerHTML = SC.map((s, i) => '<li' + (i === cur.s ? ' class="cur"' : '') + '><button type="button" data-s="' + i + '"><span class="n">' + (s.num || '·') + '</span><b>' + esc(s.title) + '</b><small>' + esc(s.sub || '') + '</small></button></li>').join('');
}
function menu(on) {
  const m = $('#menu');
  if (on) buildMenu();
  m.classList.toggle('on', on); m.setAttribute('aria-hidden', on ? 'false' : 'true');
  $('#menuBtn').setAttribute('aria-expanded', on ? 'true' : 'false');
  if (on) setTimeout(() => $('#menuX').focus(), 50); else $('#menuBtn').focus();
}
$('#menuBtn').addEventListener('click', () => { Au.tick(); menu(true); });
$('#menuX').addEventListener('click', () => menu(false));
$('#menuL').addEventListener('click', e => {
  const b = e.target.closest('button[data-s]'); if (!b) return;
  menu(false); const i = +b.dataset.s;
  if (!started) { startExperience(false, i); return; }
  go(i, i === 0 ? 1 : 0);
});
$('#menu').addEventListener('keydown', e => {
  if (e.key !== 'Tab') return;
  const f = $$('#menu button'); const a = f[0], z = f[f.length - 1];
  if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
  else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
});
$('#restart').addEventListener('click', () => { store.clear(); S.nome = ''; S.frase = ''; S.words = []; orbShow(false); menu(false); go(0, 1); });

/* a luz companheira */
const orb = $('#orb'), orbPop = $('#orbPop');
function orbShow(on) { orb.classList.toggle('on', !!on && !!S.frase); if (!on) orbPop.hidden = true; }
orb.addEventListener('click', () => {
  const open = orbPop.hidden;
  $('#orbTxt').textContent = S.frase ? '“' + S.frase + '”' : '';
  orbPop.hidden = !open; orb.setAttribute('aria-expanded', open ? 'true' : 'false');
  Au.chime(open ? 1 : 0);
});
document.addEventListener('pointerdown', e => { if (!orbPop.hidden && !e.target.closest('#orb,#orbPop')) { orbPop.hidden = true; orb.setAttribute('aria-expanded', 'false'); } });

/* fotos de fundo com efeito de câmera lenta */
const Photo = {
  i: 0, curSrc: null,
  set(src, pos) {
    if (src === this.curSrc) return;
    this.curSrc = src;
    const ws = $$('#ph .pw');
    const out = ws[this.i]; out.classList.remove('on');
    if (!src) { Sky.photo(0); return; }
    this.i = 1 - this.i;
    const w = ws[this.i], pi = $('.pi', w);
    pi.style.backgroundImage = 'url("img/' + src + '.webp")';
    pi.style.backgroundPosition = pos || 'center';
    pi.style.animation = 'none'; void pi.offsetWidth; pi.style.animation = '';
    w.classList.add('on');
    Sky.photo(1);
  },
  frame() {
    if (!this.curSrc) return;
    const w = $$('#ph .pw')[this.i];
    w.style.transform = 'translate3d(' + (-P.nx * 14).toFixed(1) + 'px,' + (-P.ny * 10).toFixed(1) + 'px,0)';
  }
};

/* ponteiro no mundo */
function pxy(e) { P.x = e.clientX; P.y = e.clientY; P.nx = (P.x / W - .5) * 2; P.ny = (P.y / H - .5) * 2; P.has = true; }
cv.addEventListener('pointerdown', e => {
  pxy(e); P.down = true; P.sx = P.x; P.sy = P.y; P.moved = 0; P.id = e.pointerId;
  try { cv.setPointerCapture(e.pointerId); } catch (er) {}
  const m = W_[cur.w]; if (m && m.down) m.down(P.x, P.y, e);
});
cv.addEventListener('pointermove', e => {
  const ox = P.x, oy = P.y; pxy(e);
  if (P.down) P.moved += Math.hypot(P.x - ox, P.y - oy);
  const m = W_[cur.w]; if (m && m.move) m.move(P.x, P.y, e);
});
const pUp = e => {
  if (!P.down) return; P.down = false;
  const m = W_[cur.w]; if (m && m.up) m.up(P.x, P.y, e);
};
cv.addEventListener('pointerup', pUp); cv.addEventListener('pointercancel', pUp);
addEventListener('pointermove', e => { if (e.target !== cv) { P.nx = (e.clientX / W - .5) * 2; P.ny = (e.clientY / H - .5) * 2; } }, { passive: true });

/* botão "segurar", reaproveitado em várias cenas */
function holdable(el, on, off) {
  if (!el) return;
  let held = false;
  const start = e => { if (held) return; held = true; el.classList.add('on'); e && e.preventDefault && e.preventDefault(); try { e.pointerId != null && el.setPointerCapture(e.pointerId); } catch (er) {} on(); };
  const stop = () => { if (!held) return; held = false; el.classList.remove('on'); off(); };
  el.addEventListener('pointerdown', start);
  el.addEventListener('pointerup', stop); el.addEventListener('pointercancel', stop); el.addEventListener('lostpointercapture', stop);
  el.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); start(e); } });
  el.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); stop(); } });
  el.addEventListener('contextmenu', e => e.preventDefault());
  return { stop };
}

/* utilidades de texto */
const pick = (o, s) => typeof o === 'function' ? o(s) : o;
function setMeter(el, v) { if (el) el.style.setProperty('--v', (clamp(v) * 100).toFixed(1) + '%'); }
