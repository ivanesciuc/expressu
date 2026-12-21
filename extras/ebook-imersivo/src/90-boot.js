/* ===================== partida ===================== */
function startExperience(sound, target) {
  Au.start(sound); started = true;
  if (target == null) { const hi = sceneIndex(location.hash.slice(1)); target = hi > 0 ? [hi, 0] : [0, 1]; }
  else if (typeof target === 'number') target = [target, target === 0 ? 1 : 0];
  go(target[0], target[1]);
}
let lastTs = performance.now(), calmV = 0;
function loop(ts) {
  const dt = Math.min(.05, Math.max(0, (ts - lastTs) / 1000)); lastTs = ts; now += dt;
  try {
    Sky.frame(dt, now);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.clearRect(0, 0, W, H);
    const m = W_[cur.w], bt = cur.beat, ph = Sky.cur.photo, ov = bt && bt.photo && m && m.overlay;
    cv.style.opacity = ov ? '1' : (1 - ph).toFixed(3);
    if (ov) m.overlay(dt, now); else if (m && m.frame && ph < .985) m.frame(dt, now);
    calmV = damp(calmV, bt && bt.calm || 0, 2.5, dt);
    if (calmV > .005 && !ov) { ctx.fillStyle = bt && bt.dark ? 'rgba(6,24,18,' + calmV + ')' : 'rgba(242,245,240,' + calmV + ')'; ctx.fillRect(0, 0, W, H); }
    stepParts(dt); drawParts();
    Photo.frame();
  } catch (e) { console.error(e); }
  requestAnimationFrame(loop);
}
addEventListener('resize', resize);
resize();
cur.w = SC[0].world; W_[cur.w].init(); W_[cur.w]._ok = true; W_[cur.w].start && W_[cur.w].start();
cur.s = 0; cur.b = 0; cur.beat = null;
(function first() { cur.beat = SC[0].beats[0]; render(); })();
requestAnimationFrame(loop);
window.__xui = { go, SC, cur, S, safe, W_, Au, Sky, startExperience, unlock, next };
