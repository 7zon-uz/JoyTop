/* Bosh sahifadagi scroll-sayohat: ko'cha → vitrina → xonalar. Kamera harakati faqat scrollga bog'liq. */
(() => {
const { Engine, clamp, lerp, smooth } = JT3D;
/* at/len — ekran balandligi birligida */
const SC = [
 {img:'hero',len:2.3,from:[.5,.5],to:[.885,.735],go:.80,port:[.5,.5]},
 {img:'p1',lid:'l1',len:1.9,from:[.5,.42],to:[.72,.42],go:.42,tags:[[.74,.40,'Devor rangi','Oq'],[.22,.30,'Vitrina','Ko‘chaga qaragan'],[.42,.66,'Maydon','84 m²']]},
 {img:'p2',lid:'l2',len:1.9,from:[.45,.45],to:[.76,.40],go:.34,tags:[[.3,.33,'Majlislar xonasi','Shisha devor'],[.62,.60,'Mebel','Tayyor ish joylari'],[.86,.36,'Sektor','Davlat / IT Park']]},
 {img:'p3',lid:'l3',len:1.9,from:[.5,.42],to:[.45,.42],go:.34,tags:[[.5,.10,'Interyer','Issiq yorug‘lik'],[.82,.52,'Bar peshtaxtasi','Tayyor'],[.38,.60,'Gaz va elektr','Ulangan']]},
 {img:'p4',lid:'l4',len:1.9,from:[.5,.55],to:[.80,.50],go:.6,tags:[[.83,.52,'Yuk darvozasi','Mashina kiradi'],[.35,.76,'O‘sish zaxirasi','5–10 yil'],[.45,.22,'Shift','Baland']]},
 {img:'p6',lid:'l6',len:1.9,from:[.5,.55],to:[.24,.48],go:.17,tags:[[.29,.62,'Vitrinalar','O‘rnatilgan'],[.72,.45,'Quyosh','Ertalabdan']]},
];
const TR = .55; // xonalar orasidagi ochilish uzunligi
let at = 0; for (const s of SC) { s.at = at; at += s.len; } const TOTAL = at;
let J = null;

function mount(root, { listing, t, fmt, night, href }) {
  unmount();
  root.innerHTML = `<section class="jr" style="height:${(TOTAL + 1) * 100}vh"><div class="jr-pin">
    <canvas class="jr-cv" aria-hidden="true"></canvas><div class="jr-sh"></div>
    <div class="jr-copy" data-i="0"><h1><span class="ln"><i>${t('Biznesingizga')}</i></span> <span class="ln"><i>${t('joy topildi.')}</i></span></h1>
      <p>${t('Navoiy viloyatidagi ijaraga beriladigan noturar joylar. Pastga aylantiring va ko‘chadan to‘g‘ri xonaning ichiga kiring.')}</p>
      <div class="row"><a class="btn pri" href="#/rol/ijarachi">${t('Ijaraga olmoqchiman')}</a><a class="btn glass" href="#/rol/mulkdor">${t('Ijaraga bermoqchiman')}</a></div></div>
    <div class="jr-copy mid" data-i="0b"><h2>${t('Ko‘chama-ko‘cha yurish shart emas.')}</h2><p>${t('Eshikdan kirmasdan oldin xonani, narxni va shartlarni ko‘rib chiqing.')}</p></div>
    ${SC.slice(1).map((s, k) => { const l = listing(s.lid); return `<div class="jr-copy side" data-i="${k + 1}"><h2>${t(l.title)}</h2><p>${t(l.desc)}</p><dl><div><dt>${t('Narxi')}</dt><dd>${fmt(l.price)}</dd></div><div><dt>${t('Tuman')}</dt><dd>${t(l.district)}</dd></div></dl><a class="btn pri" href="#/joy/${l.id}">${t('Joyni ochish')}</a></div>`; }).join('')}
    <div class="jr-tags">${SC.map((s, i) => (s.tags || []).map((g, j) => `<div class="tag3" data-t="${i}-${j}"><b>${t(g[3])}</b><span>${t(g[2])}</span></div>`).join('')).join('')}</div>
    <div class="jr-hud"><b id="hudN">840</b><span id="hudU">m</span><small id="hudL"></small></div>
    <div class="jr-dots" aria-hidden="true">${SC.map((_, i) => `<i data-d="${i}"></i>`).join('')}</div>
    <a class="jr-skip" href="#/joylar">${t('Katalogga o‘tish')}</a>
    <div class="jr-bar"><i></i></div></div></section>`;
  const sec = root.querySelector('.jr'), cv = root.querySelector('canvas'), $ = s => root.querySelector(s);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, small = innerWidth < 760;
  const st = J = { on: true, p: 0, v: 0, mx: 0, my: 0, tx: 0, ty: 0, raf: 0, t0: performance.now(), night, frames: 0 };
  let eng;
  try { eng = st.eng = new Engine(cv, { leaves: small ? 90 : 190 }); } catch { sec.classList.add('nogl'); }
  if (eng) (async () => { for (const s of SC) { try { await eng.add(s.img, PHOTOS[s.img]); } catch (e) { console.error(e); } if (!st.on) return; if (s.img === 'hero') sec.classList.add('ready'); } })();
  const copies = [...root.querySelectorAll('.jr-copy')], tags = [...root.querySelectorAll('.tag3')], dots = [...root.querySelectorAll('.jr-dots i')];
  const move = e => { st.tx = e.clientX / innerWidth - .5; st.ty = e.clientY / innerHeight - .5; };
  addEventListener('pointermove', move, { passive: true });
  st.off = () => removeEventListener('pointermove', move);
  const show = (el, o, y = 0) => { el.style.opacity = o; el.style.transform = `translate3d(0,${y}px,0)`; el.style.visibility = o < .02 ? 'hidden' : 'visible'; };
  const nf = new Intl.NumberFormat('ru-RU');

  function frame(now) {
    if (!st.on) return; st.raf = requestAnimationFrame(frame);
    const r = sec.getBoundingClientRect(); if (r.bottom < -50) return;
    const H = innerHeight, want = clamp(-r.top / H, 0, TOTAL);
    const prev = st.p; st.p = still ? want : st.p + (want - st.p) * .11; if (Math.abs(want - st.p) < .0004) st.p = want;
    st.v = lerp(st.v, st.p - prev, .25); st.mx = lerp(st.mx, st.tx, .05); st.my = lerp(st.my, st.ty, .05);
    const p = st.p, T = (now - st.t0) / 1000; st.frames++;
    let i = SC.findIndex((s, k) => p < s.at + s.len || k === SC.length - 1);
    const s = SC[i], q = (p - s.at) / s.len, nx = SC[i + 1], rest = s.at + s.len - p;
    const tr = nx && rest < TR ? 1 - rest / TR : 0;
    let vw;
    if (eng) {
      eng.resize(small ? 1.3 : 1.6); eng.clear();
      const blur = still ? 0 : clamp(Math.abs(st.v) * 2.2, 0, .12);
      const cam = (sc, k) => { const e = sc.img === 'hero' ? Math.pow(clamp(k, 0, 1.1), 1.7) * (1.6 - .6 * clamp(k, 0, 1)) : smooth(-.25, 1.25, k); return eng.rooms[sc.img] && eng.view(sc.img, { from: sc.from, to: sc.to, go: sc.go * Math.min(e, 1.04), mx: st.mx * .09, my: -st.my * .05, zoom: 1 + .02 * Math.sin(T * .25) * (still ? 0 : 1) }); };
      const nt = sc => sc.img === 'hero' ? Math.max(st.night * .4, smooth(.1, .72, p / SC[0].len)) : st.night * .1;
      vw = cam(s, q);
      if (vw) eng.draw(s.img, vw, { night: nt(s), blur: blur + tr * .22, time: T });
      if (tr > 0 && eng.rooms[nx.img]) eng.draw(nx.img, cam(nx, (p - nx.at) / nx.len), { night: nt(nx), open: smooth(0, 1, tr), time: T, blur: (1 - tr) * .16, port: [.5 + st.mx * .1, .52] });
      const storm = nx ? Math.sin(Math.PI * clamp(1 - (rest - .1) / (TR + .25), 0, 1)) : 0, after = i ? Math.max(0, 1 - (p - s.at) / .4) * .2 : 0;
      eng.leaves(still ? 3 : T, clamp(Math.max(i ? .03 : .26, storm * .72, after), 0, 1), p * .8, nt(s));
    }
    copies.forEach(c => {
      const k = c.dataset.i; let o = 0, y = 0;
      if (k === '0') { o = 1 - smooth(.18, .55, p); y = -p * 130; }
      else if (k === '0b') { o = smooth(.75, 1.05, p) * (1 - smooth(1.45, 1.75, p)); y = (1.2 - p) * 90; }
      else { const sc = SC[+k], d = p - sc.at; o = smooth(.12, .42, d) * (1 - smooth(sc.len - .62, sc.len - .32, d)); if (+k === SC.length - 1) o = smooth(.12, .42, d); y = (0.9 - d) * 46; }
      show(c, o, still ? 0 : y);
    });
    tags.forEach(g => {
      const [a, b] = g.dataset.t.split('-').map(Number); if (a !== i || !vw || !eng.rooms[s.img]) return g.style.visibility = 'hidden';
      const d = p - s.at, o = smooth(.35 + b * .16, .6 + b * .16, d) * (1 - smooth(s.len - .65, s.len - .4, d)), pt = eng.project(s.img, s.tags[b], vw);
      const W = cv.clientWidth, ok = pt && o > .02 && pt[0] > .03 && pt[0] < (small ? .7 : .78) && pt[1] > .1 && pt[1] < (small ? .5 : .86) && (small || pt[0] > .40);
      g.style.visibility = ok ? 'visible' : 'hidden'; if (ok) { g.style.opacity = o; g.style.transform = `translate3d(${pt[0] * W}px,${pt[1] * cv.clientHeight}px,0) scale(${clamp(1.25 - pt[2] * .07, .8, 1.15)})`; }
    });
    if (i === 0) { $('#hudN').textContent = nf.format(Math.round(840 * (1 - clamp(p / (SC[0].len - .2), 0, 1)))); $('#hudU').textContent = 'm'; $('#hudL').textContent = t('eshikkacha'); }
    else { const A = i > 1 ? listing(SC[i - 1].lid).area : 0, B = listing(s.lid).area; $('#hudN').textContent = nf.format(Math.round(lerp(A, B, smooth(0, .5, p - s.at)))); $('#hudU').textContent = 'm²'; $('#hudL').textContent = t('maydon'); }
    dots.forEach((d, k) => d.classList.toggle('on', k === i)); $('.jr-bar i').style.transform = `scaleX(${p / TOTAL})`;
  }
  st.raf = requestAnimationFrame(frame);
}
function unmount() { if (!J) return; J.on = false; cancelAnimationFrame(J.raf); J.off(); J.eng?.destroy(); J = null; }
window.Journey = { mount, unmount, setNight: n => { if (J) J.night = n; }, get state() { return J; }, SC, TOTAL };
})();
