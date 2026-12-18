'use strict';
/* ---------- yordamchilar ---------- */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const DB = { get(k, d) { try { return JSON.parse(localStorage.getItem('joytop.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('joytop.' + k, JSON.stringify(v)); return true; } catch { toast(t('Brauzer xotirasi to‘ldi. Eski e’lon rasmlarini o‘chiring.')); return false; } } };
let lang = DB.get('lang', 'uz'), theme = DB.get('theme', 'dark');
const t = (k, v) => { let s = lang === 'uz' ? k : (window.DICT[k]?.[lang === 'ru' ? 0 : 1] ?? k); if (v) for (const n in v) s = s.replace('{' + n + '}', v[n]); return s; };
const T = (k, v) => esc(t(k, v));
const nf = n => new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 }).format(n);
const fmt = p => nf(p) + ' ' + t('mln so‘m'), som = n => nf(Math.round(n)) + ' ' + t('so‘m');
const iso = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const day = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addM = (s, n) => { const d = day(s), k = d.getDate(); d.setMonth(d.getMonth() + +n); if (d.getDate() !== k) d.setDate(0); return iso(d); };
const addD = (s, n) => { const d = day(s); d.setDate(d.getDate() + n); return iso(d); };
const left = s => Math.max(0, Math.round((day(s) - day(iso())) / 864e5)), dmy = s => s.split('-').reverse().join('.');
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
let toT; function toast(m) { const e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(toT); toT = setTimeout(() => e.classList.remove('on'), 3800); }
const I = (d, f) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC = { door: '<path d="M6 21V9a6 6 0 0 1 12 0v12M3 21h18M14 14v1"/>', heart: '<path d="M12 20S4 15 4 9a4.2 4.2 0 0 1 8-2 4.2 4.2 0 0 1 8 2c0 6-8 11-8 11z"/>', bell: '<path d="M6 16V10a6 6 0 0 1 12 0v6l2 2H4zM10 21h4"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/>', moon: '<path d="M20 14A8.5 8.5 0 0 1 10 4a8.5 8.5 0 1 0 10 10z"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.500-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>', key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3"/>', spark: '<path d="M12 3l2.200 6.800L21 12l-6.800 2.200L12 21l-2.200-6.800L3 12l6.800-2.200z"/>', doc: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>', bolt: '<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>', talk: '<path d="M4 5h16v11H10l-5 4v-4H4z"/>', star: '<path d="M12 3l2.700 5.800 6.300.800-4.600 4.400 1.200 6.300L12 17.200 6.400 20.300l1.200-6.300L3 9.600l6.300-.800z"/>', gov: '<path d="M3 9l9-5 9 5M5 10v8M10 10v8M14 10v8M19 10v8M3 21h18"/>', search: '<circle cx="11" cy="11" r="7"/><path d="M16.500 16.500L21 21"/>', plus: '<path d="M12 5v14M5 12h14"/>', home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', out: '<path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h9"/>', eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', go: '<path d="M5 12h14M13 6l6 6-6 6"/>', tool: '<path d="M14 7a4 4 0 0 1 5-4l-2.500 2.500 2 2L21 5a4 4 0 0 1-5 5l-8 8a2 2 0 0 1-3-3z"/>', help: '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.700.300-1 .800-1 1.700M12 17v.100"/>', people: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c.600-4 3-6 6.500-6s5.900 2 6.500 6M16 5a3.500 3.500 0 0 1 0 6.500M18 14.500c2 .800 3.200 2.600 3.500 5.500"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>' };
const ic = n => I(IC[n]);

/* ---------- holat ---------- */
const S = { user: DB.get('user', null), accounts: DB.get('accounts', []), role: DB.get('role', null), own: DB.get('own', []), patch: DB.get('patch', {}), saved: DB.get('saved', []), cmp: [], reqs: DB.get('reqs', []), leases: DB.get('leases', []), revs: DB.get('revs', []), notes: DB.get('notes', []), utils: DB.get('utils', null), pro: DB.get('pro', null), orders: DB.get('orders', []), contracts: DB.get('contracts', []), draft: null };
/* Rol ro'yxatdan o'tishda bir marta tanlanadi va hisobga bog'lanadi. Mehmonda rol yo'q */
if (S.user && !S.user.role) S.user.role = S.role || 'ijarachi'; S.role = S.user?.role || null;
const idOk = u => !!(u && (u.jshshir || u.pass)), me = r => !r.ten || r.ten === S.user?.phone;
const save = (...k) => k.map(x => DB.set(x, S[x])).every(Boolean);
const DEMO_OWN = ['l1', 'l3'];
function listings() {
  return [...S.own, ...SEED].map(b => {
    const l = { region: 'Navoiy viloyati', ...b, ...(S.patch[b.id] || {}) };
    if (l.repairUntil) { if (left(l.repairUntil) <= 0 && l.status === 'Ta’mirda') l.status = l.after || 'Bo‘sh'; l.repairDays = left(l.repairUntil); }
    if (l.since && l.status === 'Bo‘sh') l.days = Math.max(0, Math.round((day(iso()) - day(l.since)) / 864e5));
    if (l.topUntil) l.top = left(l.topUntil) > 0 ? 1 : 0;
    return l;
  });
}
const L = id => listings().find(l => l.id === id);
const patch = (id, o) => { const i = S.own.findIndex(l => l.id === id); if (i >= 0) { Object.assign(S.own[i], o); save('own'); } else { S.patch[id] = { ...S.patch[id], ...o }; save('patch'); } };
const img = l => l.photo || `assets/${l.img}.webp`, src3d = l => l.photo || PHOTOS[l.img];
const revs = id => [...S.revs, ...SEED_REVIEWS.map(r => ({ ...r, d: addD(iso(), -r.days) }))].filter(r => r.lid === id);
const rating = l => { const r = S.revs.filter(x => x.lid === l.id); const b = l.rating ? 12 : 0; return r.length + b ? ((l.rating || 0) * b + r.reduce((a, x) => a + x.stars, 0)) / (r.length + b) : 0; };
const isOwn = l => S.own.some(o => o.id === l.id && (!o.phone || o.phone === S.user?.phone)) || DEMO_OWN.includes(l.id);
const mineReq = r => !S.own.some(o => o.id === r.lid) || isOwn({ id: r.lid }); // boshqa mulkdorning e'loniga kelgan so'rov ko'rsatilmaydi
const free = l => l.status === 'Bo‘sh' || l.status === 'Aksiya';
const since = n => n >= 60 ? t('{n} oydan beri', { n: Math.floor(n / 30) }) : n > 0 ? t('{n} kundan beri', { n }) : t('bugundan');
const stat = l => l.status === 'Bo‘sh' ? `<span><i class="dot"></i>${T('Bo‘sh')}</span><span class="dim">${esc(since(l.days))}</span>` : l.status === 'Ta’mirda' ? `<span><i class="dot r"></i>${T('Ta’mirda')}</span><span class="dim">${T('{n} kun qoldi', { n: l.repairDays || 0 })}</span>` : l.status === 'Aksiya' ? `<span><i class="dot a"></i>${T('Aksiya')}</span><span class="dim">${T('Birinchi oyga −15%')}</span>` : `<span><i class="dot b"></i>${T('Band')}</span><span class="dim">${T('Navbatga yozilish mumkin')}</span>`;
function note(text, to = 'all') { S.notes.unshift({ id: uid(), text, to, d: iso(), read: false }); S.notes = S.notes.slice(0, 60); save('notes'); top_(); if (document.hidden && window.Notification?.permission === 'granted') new Notification('JoyTop', { body: text }); }

/* ---------- tanlov ro'yxatlari ---------- */
const KINDS = ['Savdo', 'Ofis', 'Kafe / restoran', 'Ombor', 'Salon'], DIST = ['Navoiy shahri', 'Karmana', 'Konimex', 'Zarafshon', 'Qiziltepa', 'Xatirchi', 'Navbahor', 'Nurota', 'Tomdi', 'Uchquduq', 'G‘ozg‘on'];
const HEAT = ['Konditsioner', 'Issiq pol', 'Pechka', 'Mavjud emas'], AMEN = ['Wi-Fi', 'Elektr', 'Gaz', 'Parkovka', 'Resepshen', 'Uy hayvonlari', 'Sherikchilik', 'Kamera', 'SOS', 'Lyuks'], STAT = ['Bo‘sh', 'Aksiya', 'Ta’mirda', 'Band'], COLOR = ['Oq', 'Kulrang', 'Yog‘och', 'Bej', 'Qora'], STYLE = ['Minimalizm', 'Loft', 'Zamonaviy', 'Industrial', 'Klassik'], FURN = ['Mebelli', 'Qisman', 'Mebelsiz'];
const AL = { 'Lyuks': 'Lyuks toifa', 'Kamera': 'Videokuzatuv', 'SOS': 'Tashvish tugmasi (SOS)', 'Sherikchilik': 'Sherikchilik (50/50)', 'Uy hayvonlari': 'Uy hayvonlari ruxsat etilgan' };
const al = a => t(AL[a] || a);
const opt = (a, cur, all) => (all ? `<option value="">${esc(all)}</option>` : '') + a.map(x => `<option value="${esc(x)}" ${x === cur ? 'selected' : ''}>${T(x)}</option>`).join('');
const F = (label, inner) => `<label class="f">${T(label)}${inner}</label>`;
const inp = (n, label, a = '') => F(label, `<input name="${n}" ${a}>`), sel = (n, label, list, cur, all) => F(label, `<select name="${n}">${opt(list, cur, all)}</select>`);
const ck = (n, v, label, on) => `<label class="ck"><input type="checkbox" name="${n}" value="${esc(v)}" ${on ? 'checked' : ''}>${esc(label)}</label>`;
const seg = (n, list, cur) => `<div class="seg" role="radiogroup">${list.map(([v, l]) => `<label><input type="radio" name="${n}" value="${esc(v)}" ${v === cur ? 'checked' : ''} required><span>${T(l)}</span></label>`).join('')}</div>`;
const fd = f => { const d = new FormData(f), o = {}; for (const [k, v] of d) o[k] = v; o._all = k => d.getAll(k); return o; };

/* ---------- qobiq ---------- */
const logo = `<a class="logo" href="#/"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 29V14a11 11 0 0 1 22 0v15h-7V15a4 4 0 0 0-8 0v14z" fill="currentColor"/></svg>JoyTop</a>`;
const NAVS = {
  mehmon: [['joylar', 'Joylar'], ['ai', 'AI maslahatchi'], ['qoidalar', 'Qoidalar'], ['xizmatlar', 'Ustalar'], ['yordam', 'Yordam']],
  ijarachi: [['ijarachi', 'Kabinetim'], ['joylar', 'Joylar'], ['ai', 'AI maslahatchi'], ['shartnoma', 'Shartnoma'], ['kommunal', 'Kommunal to‘lovlar'], ['xizmatlar', 'Ustalar'], ['yordam', 'Yordam']],
  mulkdor: [['mulkdor', 'Kabinetim'], ['mulkdor/sorovlar', 'Kelgan so‘rovlar'], ['joylar', 'Joylar'], ['shartnoma', 'Shartnoma'], ['qoidalar', 'Qoidalar va jarimalar'], ['xizmatlar', 'Ustalar'], ['yordam', 'Yordam']],
};
const TABS = { mehmon: [['', 'Bosh sahifa', 'home'], ['joylar', 'Joylar', 'search'], ['ai', 'AI yordam', 'spark'], ['!auth', 'Kirish', 'user']], ijarachi: [['joylar', 'Joylar', 'search'], ['ai', 'AI yordam', 'spark'], ['ijarachi/sorovlar', 'So‘rovlar', 'talk'], ['ijarachi', 'Kabinet', 'user']], mulkdor: [['mulkdor', 'Kabinet', 'user'], ['mulkdor/sorovlar', 'So‘rovlar', 'talk'], ['yangi', 'E’lon', 'plus'], ['qoidalar', 'Qoidalar', 'doc']] };
const panel = () => S.role === 'mulkdor' ? '#/mulkdor' : '#/ijarachi';
/* Javob kutayotgan so'rovlar: menyudagi raqam shu */
const waiting = () => S.role === 'mulkdor' ? S.reqs.filter(r => r.status === 'new' && mineReq(r)).length : S.role ? S.reqs.filter(r => ['counter', 'ok'].includes(r.status) && me(r)).length : 0;
function top_() {
  const loc = location.hash.replace(/^#\//, ''), cur = loc.split('/')[0], who = S.role || 'mehmon', n = S.notes.filter(x => !x.read && (x.to === 'all' || x.to === S.role)).length, w = waiting(), on = (h, list) => h === loc || (h && h === cur && !list.some(x => x[0] === loc)), bdg = h => h.endsWith('/sorovlar') && w ? `<b class="cnt">${w}</b>` : '';
  $('#top').innerHTML = `<div class="in">${logo}<nav id="nav">${NAVS[who].map(([h, l]) => `<a href="#/${h}" class="${on(h, NAVS[who]) ? 'on' : ''}">${T(l)}${bdg(h)}</a>`).join('')}${S.user ? `<button class="navout" data-a="logout">${ic('out')}${T('Hisobdan chiqish')}</button>` : ''}</nav><div class="tools">
   <select id="lang" aria-label="${T('Til')}">${['uz', 'ru', 'en'].map(l => `<option value="${l}" ${l === lang ? 'selected' : ''}>${l.toUpperCase()}</option>`).join('')}</select>
   <button class="ico" data-a="theme" title="${T(theme === 'dark' ? 'Kunduzgi rejim' : 'Tungi rejim')}" aria-label="${T(theme === 'dark' ? 'Kunduzgi rejim' : 'Tungi rejim')}">${ic(theme === 'dark' ? 'sun' : 'moon')}</button>
   <a class="ico" href="#/bildirishnoma" title="${T('Bildirishnomalar')}" aria-label="${T('Bildirishnomalar')}">${ic('bell')}${n ? `<b>${n}</b>` : ''}</a>
   ${S.user ? `<a class="whoami" href="${panel()}/profil" title="${T('Profil')}"><span class="ava">${esc(S.user.name[0] || '')}</span><span class="wn">${esc(S.user.name.split(' ')[0])}<small>${T(S.role === 'mulkdor' ? 'Mulkdor' : 'Ijarachi')}</small></span></a>` : `<button class="btn sm" data-a="auth">${T('Kirish')}</button>`}
   <button class="ico burger" data-a="menu" aria-label="${T('Menyu')}">${ic('menu')}</button></div></div>`;
  $('#tabbar').innerHTML = TABS[who].map(([h, l, i]) => h === '!auth' ? `<button data-a="auth">${ic(i)}<span>${T(l)}</span></button>` : `<a href="#/${h}" class="${on(h, TABS[who]) || (!h && !loc) ? 'on' : ''}">${ic(i)}${bdg(h)}<span>${T(l)}</span></a>`).join('');
  solid();
}
const solid = () => $('#top').classList.toggle('solid', !!(location.hash.replace('#/', '')) || scrollY > (Journey.TOTAL + .9) * innerHeight);
addEventListener('scroll', solid, { passive: true });
const FLOWO = [['yangi', 'E’lon', 'E’lon joylang'], ['mulkdor/sorovlar', 'So‘rovlar', 'So‘rovga javob bering'], ['shartnoma', 'Shartnoma', 'Shartnomani tuzing'], ['qoidalar', 'Qoidalar', 'Jarimadan saqlaning'], ['xizmatlar', 'Ustalar', 'Usta chaqiring'], ['yordam', 'Yordam', 'Savol bering']];
const FLOW = [['joylar', 'Joylar', 'Joyni tanlang'], ['ai', 'AI maslahatchi', 'Mosligini tekshiring'], ['shartnoma', 'Shartnoma', 'Shartnomani tuzing'], ['qoidalar', 'Qoidalar', 'Jarimadan saqlaning'], ['kommunal', 'Kommunal', 'To‘lovni kuzating'], ['xizmatlar', 'Xizmatlar', 'Usta chaqiring']];
function foot() {
  const c = location.hash.split('/')[1] || '', FL = S.role === 'mulkdor' ? FLOWO : FLOW, k = S.role === 'mulkdor' ? { mulkdor: location.hash.endsWith('/sorovlar') ? 'mulkdor/sorovlar' : '' }[c] ?? c : { joy: 'joylar', ijarachi: '' }[c] ?? c, i = c && !k ? -9 : FL.findIndex(x => x[0] === k);
  $('#foot').innerHTML = `<nav class="flow" aria-label="${T('Keyingi qadam')}">${FL.map(([h, a, b], n) => `<a href="#/${h}" class="${n === i ? 'on' : n === i + 1 ? 'nx' : ''}" ${n === i ? 'aria-current="page"' : ''}><span>${n === i + 1 ? T('Keyingi qadam') : T(a)}</span><b>${T(b)}</b></a>`).join('')}</nav>
  <div class="ft"><div>${logo}<p class="dim small">${T('Xakaton loyihasi. Katalogdagi binolar, egalar va raqamlar namuna sifatida berilgan.')}</p></div><div class="row"><a href="#/yordam">${T('Yordam')}</a><a href="mailto:support@joytop.uz">support@joytop.uz</a><a href="tel:+998712004829">+998 71 200 48 29</a></div></div>`;
}

/* ---------- modal va kirish ---------- */
let locked = false;
function modal(title, html, lock = false) { locked = lock; $('#dlgB').innerHTML = `<div class="dh"><h2>${T(title)}</h2>${lock ? '' : `<button class="ico" data-a="close" aria-label="${T('Yopish')}">${ic('x')}</button>`}</div>${html}`; if (!$('#dlg').open) $('#dlg').showModal(); $('#dlg').scrollTop = 0; }
const close_ = () => { locked = false; $('#dlg').open && $('#dlg').close(); };
$('#dlg').addEventListener('cancel', e => locked && e.preventDefault()); $('#dlg').addEventListener('keydown', e => { if (locked && e.key === 'Escape') e.preventDefault(); }); $('#dlg').addEventListener('close', () => { if (locked) $('#dlg').showModal(); });
let pend = null, after = null;
const pick2 = (n, list, cur) => `<div class="pick" role="radiogroup">${list.map(([v, i, l, s]) => `<label><input type="radio" name="${n}" value="${v}" ${v === cur ? 'checked' : ''} required><span>${ic(i)}<b>${T(l)}</b><small>${T(s)}</small></span></label>`).join('')}</div>`;
function auth(mode = 'reg', role = 'ijarachi') {
  const reg = mode === 'reg';
  modal(reg ? 'Ro‘yxatdan o‘tish' : 'Hisobga kirish', `<form data-f="auth" data-mode="${mode}">${reg ? `<b>${T('Siz kimsiz?')}</b>${pick2('role', [['ijarachi', 'search', 'Joy qidiryapman', 'Biznesim uchun joyni ijaraga olaman'], ['mulkdor', 'key', 'Joyim bor', 'Binomni ijaraga beraman']], role)}<p class="dim small">${T('Keyin almashtirib bo‘lmaydi, shuning uchun to‘g‘risini tanlang.')}</p>
  ${inp('name', 'Ism va familiya', 'required minlength="3" maxlength="60" autocomplete="name"')}<div class="two">${inp('birth', 'Tug‘ilgan sana', `type="date" required max="${iso()}" autocomplete="bday"`)}${F('Fuqaroligingiz', `<select name="res">${opt(['O‘zbekiston rezidenti', 'Norezident'])}</select>`)}</div>` : `<p class="dim">${T('Ro‘yxatdan o‘tgan telefon raqamingizni yozing.')}</p>`}
  ${inp('phone', 'Telefon raqami', 'type="tel" required placeholder="+998 90 123 45 67" autocomplete="tel"')}<p id="ferr" class="note b" hidden></p>
  <button class="btn pri">${T('Davom etish')}</button></form>
  <p class="or">${T(reg ? 'Hisobingiz bormi?' : 'Hisobingiz yo‘qmi?')} <button class="lnk" data-a="auth" data-v="${reg ? 'in' : 'reg'}">${T(reg ? 'Kirish' : 'Ro‘yxatdan o‘tish')}</button></p>
  <div class="alt"><button class="btn" data-a="guest">${ic('eye')}${T('Mehmon bo‘lib ko‘rish')}</button><button class="btn" data-a="oneid">${ic('shield')}ONE ID</button></div>`);
}
/* JSHSHIR: 14 raqam, 2-7-raqamlari tug'ilgan sana. Kiritilmaguncha hisob ochilmaydi */
const jdate = j => { const c = { 1: 18, 2: 18, 3: 19, 4: 19, 5: 20, 6: 20 }[j[0]]; if (!/^\d{14}$/.test(j) || !c) return ''; const s = `${c}${j.slice(5, 7)}-${j.slice(3, 5)}-${j.slice(1, 3)}`; return iso(day(s)) === s ? s : ''; };
function idForm() {
  const u = S.user, nr = u.res === 'Norezident';
  modal(nr ? 'Pasport raqamingiz' : 'JSHSHIR raqamingiz', `<div class="idp"><span>1. ${T('Ma’lumotlar')}</span><span>2. ${T('Telefon')}</span><span class="on">3. ${T('Shaxsni tasdiqlash')}</span></div><form data-f="idn"><p>${T(nr ? 'Oxirgi qadam. Pasport raqamingizni kiriting.' : 'Oxirgi qadam. JSHSHIR pasport yoki ID-kartangizda yozilgan 14 xonali raqam.')}</p>
  ${nr ? inp('pass', 'Pasport raqami', 'required minlength="6" maxlength="14" pattern="[A-Za-z0-9 ]{6,14}" autocomplete="off" autofocus') : inp('jshshir', 'JSHSHIR (14 raqam)', 'class="big" inputmode="numeric" maxlength="14" required autocomplete="off" autofocus placeholder="00000000000000"') + `<div class="dots14" id="d14" aria-hidden="true">${'<i></i>'.repeat(14)}</div>`}
  <p id="ferr" class="note b" hidden></p><button class="btn pri">${T('Tasdiqlash va boshlash')}</button>${nr ? '' : `<button type="button" class="btn" data-a="idtest">${T('Sinov raqamini qo‘yish')}</button>`}
  <p class="note small">${T('Bu xakaton namunasi: raqam davlat bazasida tekshirilmaydi, serverga yuborilmaydi va faqat shu brauzerda saqlanadi. Sinab ko‘rayotgan bo‘lsangiz, haqiqiy raqamingizni yozmang.')}</p></form>
  <p class="or">${T('Hozir kiritmaysizmi?')} <button class="lnk" data-a="guest">${T('Mehmon bo‘lib ko‘rish')}</button></p>`, true);
}
const guestBar = () => `<section class="gst">${ic('eye')}<div><b>${T('Siz mehmon sifatida ko‘ryapsiz')}</b><p>${T('Joylar, narxlar, xarita, 3D ko‘rik va AI ochiq. Egasi bilan bog‘lanish uchun ro‘yxatdan o‘ting.')}</p></div><button class="btn pri" data-a="auth">${T('Ro‘yxatdan o‘tish')}</button></section>`;
const other = role => modal(role === 'mulkdor' ? 'Bu mulkdorlar uchun' : 'Bu ijarachilar uchun', `<p>${T(role === 'mulkdor' ? 'Siz joy qidiruvchi sifatida ro‘yxatdan o‘tgansiz. E’lon joylash uchun boshqa raqam bilan mulkdor hisobini oching.' : 'Siz mulkdor sifatida ro‘yxatdan o‘tgansiz. Joyni ijaraga olish uchun boshqa raqam bilan ijarachi hisobini oching.')}</p><div class="row" style="margin-top:16px"><button class="btn pri" data-a="close">${T('Tushunarli')}</button></div>`);
const need = (fn, role) => { if (S.user && !idOk(S.user)) return idForm(); if (S.user) return !role || S.role === role ? fn() : other(role); after = () => need(fn, role); auth('reg', role || 'ijarachi'); };

/* ---------- bosh sahifa ---------- */
function home() {
  const v = $('#view'), pan = (c, h, inner) => h ? `<a class="pan rv ${c}" href="#/${h}">${inner}</a>` : `<section class="pan ${c}">${inner}</section>`, tx = (a, b) => `<div class="tx"><h3>${T(a)}</h3><p>${T(b)}</p></div>`;
  v.innerHTML = `<div id="jr"></div><div class="deck">
  ${(S.user ? [[S.role === 'mulkdor' ? 'yangi' : 'joylar', 'p6', S.role === 'mulkdor' ? 'Yangi e’lon joylash' : 'Joy qidirish', S.role === 'mulkdor' ? 'Surat, narx va manzilni kiriting' : 'Narx, tuman va maydon bo‘yicha tanlang', S.role === 'mulkdor' ? 'E’lon joylash' : 'Joy tanlash'], [S.role, 'p5', 'Kabinetim', S.role === 'mulkdor' ? 'E’lonlaringiz va kelgan so‘rovlar shu yerda.' : 'So‘rovlaringiz, ijaralaringiz va to‘lovlar shu yerda.', 'Kabinetimga o‘tish']] : [['rol/ijarachi', 'p6', 'Ijaraga olmoqchiman', 'Biznesingizni ayting. Byudjet, hudud va o‘sish rejangizga mos joylarni ko‘ring.', 'Joy tanlash'], ['rol/mulkdor', 'p5', 'Ijaraga bermoqchiman', 'Hujjat bilan e’lon joylang, takliflarni bitta oynada qabul qiling. Birinchi e’lon bepul.', 'E’lon joylash']]).map(([h, i, a, b, c]) => `<a class="pan door w6" href="#/${h}"><img src="assets/${i}.webp" alt=""><div><h2>${T(a)}</h2><p>${T(b)}</p><span class="btn pri">${T(c)}</span></div></a>`).join('')}
  ${pan('w12 ask', '', `<div class="askt"><h2>${T('Qaysi biznesga qaysi joy?')}</h2><p class="dim">${T('Kelin ko‘ylaklari saloniga oq devor, onlayn jamoaga tinch ko‘cha, omborga esa o‘sish zaxirasi kerak. AI sababini ham tushuntiradi.')}</p></div>${aiForm(true)}<a class="live" id="live" aria-live="polite"></a>`)}
  ${pan('w12', '', `<div class="ph"><h2>${T('Hozir bo‘sh joylar')}</h2><a class="btn" href="#/joylar">${T('Barchasi')}</a></div><div class="grid">${listings().filter(free).sort((a, b) => (b.top || 0) - (a.top || 0)).slice(0, 4).map(card).join('')}</div>`)}
  ${pan('w12 how', '', `<h2>${T('JoyTop qanday ishlaydi?')}</h2><ol class="steps">${[['ai', 'Biznesingizni ayting', 'Turi, byudjeti, jamoa soni va 5–10 yillik rejasi. AI shunga mos binolarni foizda baholaydi.'], ['joylar', 'Joyni ichidan ko‘ring', 'Suratdan qurilgan 3D ko‘rik, quyosh tahlili, transport, kommunal va oldingi ijarachilar bahosi.'], ['shartnoma', 'Kelishing va imzolang', 'Narx yoki ta’mir shartini taklif qiling, tayyor shartnomani to‘ldirib chop eting.']].map(([h, a, b]) => `<li><a href="#/${h}"><h3>${T(a)}</h3><p>${T(b)}</p></a></li>`).join('')}</ol>`)}
  ${pan('w7 deal', S.role === 'mulkdor' ? 'mulkdor/sorovlar' : 'ijarachi/sorovlar', `<div class="viz bub" aria-hidden="true"><span>${T('Derazani almashtiring, 3 million beraman')}</span><span class="rpl">${T('Roziman, bir haftada almashtiraman')}</span><b>${T('Kelishildi')}: ${fmt(3)}</b></div>${tx('Narx va ta’mir savdosi', '«Derazani almashtiring, 3 million beraman» — taklif, javob va rozilik bitta suhbatda.')}`)}
  ${pan('w5', 'joy/l1', `<div class="viz sunv" aria-hidden="true">${MON.map((_, m) => `<i style="height:${Math.round(sunHours(40.09, 200, m) / 12 * 100)}%"></i>`).join('')}</div>${tx('Quyosh va atrof-muhit', 'Fasad yo‘nalishi bo‘yicha quyosh soatlari, avtobus bekati, oshxonalar va seysmik ball har bir bino sahifasida.')}`)}
  ${pan('w4', 'kommunal', `<div class="viz mtr" aria-hidden="true">${[['Elektr', 24, 1], ['Gaz', 70], ['Wi-Fi', 46]].map(([n, w, l]) => `<div><span>${T(n)}</span><div class="meter ${l ? 'low' : ''}"><i style="width:${w}%"></i></div></div>`).join('')}</div>${tx('Kommunal nazorat', 'Abonent raqamlari, qoldiq va limit. Pul tugashidan oldin ogohlantirish keladi.')}`)}
  ${pan('w4', 'shartnoma', `<div class="viz doc" aria-hidden="true"><div><i></i><i></i><i></i><i></i><b></b></div></div>${tx('Tayyor shartnoma', 'Maydonlarni to‘ldiring, hujjat o‘zi yig‘iladi. Chop eting yoki PDF saqlang.')}`)}
  ${pan('w4 finep', 'qoidalar', `<div class="viz num" aria-hidden="true"><b>${Rules.mln(5)}–${Rules.mln(10)}</b><span>${T('mln so‘m')}</span></div>${tx('Qoidalar va jarimalar', 'Shartnoma soliqda hisobga qo‘yilmasa shuncha jarima bor. Qoidalar va soliq hisobi bitta sahifada.')}`)}
  ${pan('w12 revs', '', `<div><h2>${T('Oldingi ijarachilar nima deydi')}</h2><p class="dim">${T('Ijarachi ketayotganda sababini belgilaydi. Salbiy sabablarni keyingi ijarachilar ko‘radi, mulkdorning o‘ziga esa ko‘rsatilmaydi.')}</p><p class="dim small">${T('Bu namuna sharhlar. Haqiqiylari ijara yakunlanganda qo‘shiladi.')}</p></div><div>${SEED_REVIEWS.map(r => revRow({ ...r, d: addD(iso(), -r.days) }, true)).join('')}</div>`)}</div>`;
  Journey.mount($('#jr'), { listing: L, t, fmt, night: theme === 'dark' ? 1 : 0, cta: S.role === 'mulkdor' ? [['mulkdor', 'Kabinetim'], ['joylar', 'Joylar']] : S.user ? [['joylar', 'Joy qidirish'], ['ijarachi', 'Kabinetim']] : [['rol/ijarachi', 'Ijaraga olmoqchiman'], ['rol/mulkdor', 'Ijaraga bermoqchiman']] }); live();
}
/* Formadagi har bir o'zgarish eng mos joyni shu zahoti ko'rsatadi */
function live() {
  const f = $('.ask [data-f=ai]'), e = $('#live'); if (!f || !e) return; const d = fd(f), x = rank({ biz: d.biz, dist: d.dist, budget: +d.budget || .1, area: +d.area || 1, grow: +d.grow, w: [] })[0];
  if (!x) return e.hidden = true; e.hidden = false; e.href = '#/joy/' + x.l.id; const im = $('img', e), src = img(x.l);
  if (!im) e.innerHTML = `<img alt=""><div></div>`; const n = $('img', e); if (n.getAttribute('src') !== src) n.src = src;
  $('div', e).innerHTML = `<b>${x.pc}%</b><h3>${T(x.l.title)}</h3><p>${fmt(x.l.price)} · ${nf(x.l.area)} m²</p><p>${esc((x.R.find(r => r[0]) || x.R[0])[1])}</p>`;
}
document.addEventListener('input', e => e.target.closest('.ask [data-f=ai]') && live());
const revRow = (r, withL) => `<div class="rev"><div class="row"><b>${'★'.repeat(r.stars)}<span class="dim">${'☆'.repeat(5 - r.stars)}</span></b><span class="dim small">${T(r.who)}, ${dmy(r.d)}</span>${r.neg ? `<span class="small" style="color:var(--bad)">${T('Salbiy sabab')}</span>` : ''}</div>${withL && L(r.lid) ? `<a href="#/joy/${r.lid}" class="small">${T(L(r.lid).title)}</a>` : ''}<p>${r.reasons.map(x => T(x)).join(', ')}. ${T(r.text)}</p></div>`;

/* ---------- katalog ---------- */
const NF = () => ({ q: '', kind: '', dist: '', max: 10, a0: '', a1: '', heat: '', sector: '', status: '', floor: '', color: '', style: '', furn: '', amen: [], sort: 'top', map: false, near: null, acc: 0 });
let flt = NF(), cmap = null;
function filtered() {
  const q = flt.q.toLowerCase().replace(/[‘’ʻ'`]/g, ''), norm = s => s.toLowerCase().replace(/[‘’ʻ'`]/g, '');
  const a = listings().filter(l => (!q || norm([l.title, t(l.title), l.addr, l.district, l.kind, t(l.kind), l.desc].join(' ')).includes(q)) && (!flt.kind || l.kind === flt.kind) && (!flt.dist || l.district === flt.dist) && (flt.max >= 10 || l.price <= flt.max) && (!flt.a0 || l.area >= +flt.a0) && (!flt.a1 || l.area <= +flt.a1) && (!flt.heat || l.heat.includes(flt.heat)) && (!flt.sector || l.sector === flt.sector) && (!flt.status || l.status === flt.status) && (!flt.floor || (flt.floor === '3' ? l.floor >= 3 : l.floor === +flt.floor)) && (!flt.color || l.color === flt.color) && (!flt.style || l.style === flt.style) && (!flt.furn || l.furn === flt.furn) && flt.amen.every(x => l.amen.includes(x)));
  const c = { top: (x, y) => (y.top || 0) - (x.top || 0) || rating(y) - rating(x), cheap: (x, y) => x.price - y.price, dear: (x, y) => y.price - x.price, area: (x, y) => y.area - x.area, rate: (x, y) => rating(y) - rating(x), days: (x, y) => (free(y) ? y.days : -1) - (free(x) ? x.days : -1), near: (x, y) => flt.near ? dist(x) - dist(y) : 0 };
  return a.sort(c[flt.sort]);
}
const dist = l => kmBetween(...flt.near, l.lat, l.lng);
const cheapest = () => listings().filter(free).sort((a, b) => a.price - b.price)[0]?.id;
const embS = l => l.sector === 'd' ? `<span class="em d">${ic('gov')}${T('Davlat sektori')}</span>` : `<span class="em">${ic('key')}${T('Xususiy')}</span>`;
function card(l) {
  return `<article class="card" data-tilt><a class="ph-img" href="#/joy/${esc(l.id)}"><img src="${esc(img(l))}" alt="${T(l.title)}" loading="lazy"></a><div class="emb">${embS(l)}${l.amen.includes('Lyuks') ? `<span class="em lx">${T('Lyuks')}</span>` : ''}${l.top ? `<span class="em t">TOP</span>` : ''}${l.id === cheapest() ? `<span class="em">${T('Eng arzon')}</span>` : ''}</div><button class="ico heart ${S.saved.includes(l.id) ? 'on' : ''}" data-a="save" data-v="${esc(l.id)}" aria-label="${T('Saqlash')}" aria-pressed="${S.saved.includes(l.id)}">${ic('heart')}</button>
  <div class="cb"><div class="pr">${fmt(l.price)} <small>/ ${T('oy')}</small></div><h3><a href="#/joy/${esc(l.id)}">${T(l.title)}</a></h3><div class="meta"><span>${T(l.district)}</span><span>${nf(l.area)} m²</span><span>${T('{n}-qavat', { n: l.floor })}</span><span>★ ${rating(l) ? rating(l).toFixed(1) : T('Yangi')}</span>${flt.near ? `<span>${nf(dist(l))} km</span>` : ''}</div><label class="ck small"><input type="checkbox" data-c="cmp" value="${esc(l.id)}" ${S.cmp.includes(l.id) ? 'checked' : ''}>${T('Solishtirish')}</label></div><div class="stl">${stat(l)}</div></article>`;
}
function catalog() {
  $('#view').innerHTML = `<div class="wrap page"><div class="ph"><div><h2>${T('Biznesingiz uchun joy')}</h2></div><div class="row"><button class="btn" data-a="cmp">${T('Solishtirish')}<span id="cmpn">${S.cmp.length}</span></button><button class="btn" data-a="geo">${T('Menga yaqin')}</button><button class="btn pri" data-a="mapt" id="mapt">${T(flt.map ? 'Ro‘yxat' : 'Xarita')}</button></div></div>
  ${S.user ? '' : guestBar()}${aiBox()}
  <div class="bar"><input id="q" type="search" value="${esc(flt.q)}" placeholder="${T('Nomi yoki ko‘chasi bo‘yicha qidirish')}" aria-label="${T('Qidirish')}"><select data-k="sort" aria-label="${T('Saralash')}">${[['top', 'Tavsiya etilganlar'], ['cheap', 'Avval arzon'], ['dear', 'Avval qimmat'], ['area', 'Maydoni katta'], ['rate', 'Reytingi yuqori'], ['days', 'Uzoq bo‘sh turgan'], ['near', 'Eng yaqin']].map(([v, l]) => `<option value="${v}" ${flt.sort === v ? 'selected' : ''}>${T(l)}</option>`).join('')}</select></div>
  <div class="chips" id="kinds">${kinds()}</div>
  <div class="cat" style="margin-top:20px"><details class="flt" ${innerWidth > 1120 ? 'open' : ''}><summary>${T('Filtrlar')}</summary>
   ${fs('dist', 'Tuman', DIST)}
   <label class="f"><span>${T('Oylik narx')}: <b id="pl"></b></span><input type="range" data-k="max" min="1" max="10" step=".5" value="${flt.max}"></label>
   <div class="two">${F('Maydon, m² dan', `<input type="number" min="0" data-k="a0" value="${esc(flt.a0)}">`)}${F('m² gacha', `<input type="number" min="0" data-k="a1" value="${esc(flt.a1)}">`)}</div>
   ${fs('status', 'Holati', STAT)}<details class="more" ${flt.heat || flt.floor || flt.sector || flt.color || flt.style || flt.furn || flt.amen.length ? 'open' : ''}><summary>${T('Qo‘shimcha shartlar')}</summary><div>${F('Sektor', `<select data-k="sector"><option value="">${T('Barchasi')}</option><option value="x" ${flt.sector === 'x' ? 'selected' : ''}>${T('Xususiy')}</option><option value="d" ${flt.sector === 'd' ? 'selected' : ''}>${T('Davlat / IT Park')}</option></select>`)}${fs('heat', 'Isitish tizimi', HEAT)}${F('Qavat', `<select data-k="floor"><option value="">${T('Barchasi')}</option>${[1, 2, 3].map(n => `<option value="${n}" ${flt.floor === '' + n ? 'selected' : ''}>${n}${n === 3 ? '+' : ''}</option>`).join('')}</select>`)}
   ${fs('color', 'Interyer rangi', COLOR)}${fs('style', 'Dizayn uslubi', STYLE)}${fs('furn', 'Mebel', FURN)}
   <div>${AMEN.map(a => `<label class="ck"><input type="checkbox" data-c="amen" value="${a}" ${flt.amen.includes(a) ? 'checked' : ''}>${esc(al(a))}</label>`).join('')}</div></div></details><button class="btn" data-a="reset">${T('Filtrlarni tozalash')}</button></details>
  <div><div class="conds" id="conds"></div><div class="dim" id="cnt" style="margin-bottom:14px"></div><div id="res"></div></div></div></div>`;
  results();
}
const kinds = () => ['', ...KINDS].map(k => `<button class="chip ${flt.kind === k ? 'on' : ''}" data-a="kind" data-v="${k}">${T(k || 'Barchasi')}</button>`).join('');
const fs = (k, label, list) => F(label, `<select data-k="${k}">${opt(list, flt[k], t('Barchasi'))}</select>`);
function results() {
  const a = filtered(), r = $('#res'); if (!r) return; $('#conds').innerHTML = active();
  $('#pl').textContent = flt.max >= 10 ? t('cheklovsiz') : t('{p} gacha', { p: fmt(flt.max) }); $('#cnt').textContent = t('{n} ta joy topildi', { n: a.length });
  if (flt.map) {
    if (!$('#cmap')) { r.innerHTML = `<form class="bar" data-f="place"><input name="q" placeholder="${T('Ko‘cha yoki mo‘ljal')}" aria-label="${T('Ko‘cha yoki mo‘ljal')}" required><button class="btn">${T('Topish')}</button></form><div id="cmap"></div><p class="dim small" style="margin-top:10px">${T('Xaritaga bosing: o‘sha nuqtadan har bir joygacha masofa hisoblanadi.')}</p><div class="grid" id="mg" style="margin-top:18px"></div>`; cmap = new JTMap($('#cmap'), { onPick: (x, y) => setNear(x, y) }); setTimeout(() => cmap.fit(a), 60); }
    cmap.me = flt.near; cmap.acc = flt.acc; cmap.set(a.map(l => ({ lat: l.lat, lng: l.lng, text: nf(l.price) + ' ' + t('mln so‘m').split(' ')[0], cls: l.sector === 'd' ? 'd' : '', href: '#/joy/' + l.id }))); $('#mg').innerHTML = a.map(card).join('');
  } else r.innerHTML = a.length ? `<div class="grid">${a.map(card).join('')}</div>` : `<div class="box"><h3>${T('Bu shartlarga mos joy yo‘q')}</h3><p class="dim">${T('Narx yoki maydon chegarasini kengaytiring, yoki filtrlarni tozalang.')}</p><button class="btn" data-a="reset">${T('Tozalash')}</button></div>`;
}
function setNear(a, b, acc = 0) { flt.near = [a, b]; flt.acc = acc; flt.sort = 'near'; const s = $('[data-k=sort]'); if (s) s.value = 'near'; results(); }
/* Joylashuv: avval aniq GPS, ulgurmasa Wi-Fi/tarmoq bo'yicha. Har bir xatoning o'z sababi aytiladi */
let finding = false;
async function locate() {
  if (finding) return; if (!navigator.geolocation) return geoHelp('Bu brauzer joylashuvni aniqlay olmaydi.');
  finding = true; const bs = () => $$('[data-a=geo]'), busy = on => bs().forEach(b => { b.disabled = on; b.classList.toggle('busy', on); }); busy(true); toast(t('Joylashuvingiz aniqlanmoqda…'));
  const ask = o => new Promise((y, n) => navigator.geolocation.getCurrentPosition(y, n, o));
  try {
    let p; try { p = await ask({ enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }); } catch (e) { if (e.code === 1) throw e; p = await ask({ enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }); }
    const { latitude: a, longitude: b, accuracy: c } = p.coords, far = Math.min(...listings().map(l => kmBetween(a, b, l.lat, l.lng))); setNear(a, b, c || 0); if (flt.map && cmap) cmap.go(a, b, c > 3000 ? 11 : 14);
    toast(far > 150 ? t('Siz eng yaqin joydan {n} km uzoqdasiz. Joylar yaqinligi bo‘yicha saralandi.', { n: nf(Math.round(far)) }) : c > 1000 ? t('Joylashuv taxminiy: ±{n} km. Aniqroq bo‘lishi uchun xaritada nuqtani bosing.', { n: nf(c / 1000) }) : t('Joylar sizga yaqinligi bo‘yicha saralandi. Aniqlik: ±{n} m', { n: Math.max(1, Math.round(c)) }));
  } catch (e) { if (flt.sort === 'near' && !flt.near) { flt.sort = 'top'; const s = $('[data-k=sort]'); if (s) s.value = 'top'; } geoHelp(e.code === 1 ? 'Brauzer joylashuvga ruxsat bermadi.' : e.code === 3 ? 'Joylashuvni aniqlash uzoq cho‘zildi.' : 'Qurilma joylashuvni aniqlay olmadi.', e.code === 1); }
  finally { finding = false; busy(false); }
}
const geoHelp = (why, perm) => modal('Joylashuv topilmadi', `<p>${T(why)}</p><ol class="plain">${(perm ? ['Manzil qatori yonidagi belgini bosing.', '«Joylashuv» (Location) ga ruxsat bering.', 'Sahifani yangilab, «Menga yaqin» ni qayta bosing.'] : ['Telefon sozlamalarida joylashuv (GPS) yoqilganini tekshiring.', 'Sayt Telegram yoki Instagram ichida ochilgan bo‘lsa, Chrome yoki Safari’da oching.', 'Qayta urinib ko‘ring yoki joyingizni xaritada o‘zingiz belgilang.']).map(x => `<li>${T(x)}</li>`).join('')}</ol><div class="row"><button class="btn pri" data-a="pick">${T('Xaritada o‘zim belgilayman')}</button><button class="btn" data-a="close">${T('Yopish')}</button></div>`);

/* ---------- AI filtr ---------- */
let aiF = null;
const AIEX = ['Kafe uchun 5 mln gacha, gazi bor', 'Atelye uchun oq devorli, 100 m² gacha', 'IT jamoaga tayyor mebelli ofis', 'Yuk mashinasi kiradigan katta ombor'];
const aiBox = () => `<section class="aif"><form data-f="aif"><label for="aiq"><span class="aii">${ic('spark')}</span><span><b>${T('Qanday joy kerak? O‘z so‘zingiz bilan yozing')}</b><small>${T('AI gapingizni tushunib, filtrlarni o‘zi qo‘yadi')}</small></span></label><div class="bar"><input id="aiq" name="text" required maxlength="300" autocomplete="off" value="${esc(aiF?.q || '')}" placeholder="${T('Masalan: kafe uchun joy, oyiga 5 mln gacha, gazi bor')}"><button class="btn pri" id="aib">${T('AI topsin')}</button></div></form><div id="aio" aria-live="polite">${aiOut()}</div></section>`;
const aiOut = () => aiF?.note ? `<p class="aisay">${esc(aiF.note)}</p>` : `<div class="chips">${AIEX.map(x => `<button class="chip" data-a="aifx" data-v="${esc(x)}">${T(x)}</button>`).join('')}</div>`;
/* AI bergan har bir qiymat ro'yxatdan tekshiriladi: notanish qiymat filtrga tushmaydi */
function cleanF(o) {
  const n = {}, one = (k, list) => { if (list.includes(o[k])) n[k] = o[k]; }, num = (k, lo, hi) => { const v = +o[k]; if (o[k] != null && v >= lo && v <= hi) n[k] = v; };
  one('kind', KINDS); one('dist', DIST); one('heat', HEAT); one('color', COLOR); one('style', STYLE); one('furn', FURN); one('status', STAT); one('sort', ['cheap', 'dear', 'area', 'rate', 'near']);
  num('max', .1, 1000); num('a0', 1, 1e5); num('a1', 1, 1e5); if (n.max) n.max = Math.max(1, Math.min(10, Math.ceil(n.max * 2) / 2)); if (n.a0 && n.a1 && n.a0 > n.a1) [n.a0, n.a1] = [n.a1, n.a0];
  if (['1', '2', '3'].includes(String(o.floor))) n.floor = String(o.floor); if (o.sector) n.sector = { davlat: 'd', xususiy: 'x' }[o.sector] || ''; if (Array.isArray(o.amen)) n.amen = [...new Set(o.amen.filter(x => AMEN.includes(x)))]; return n;
}
/* AI javob bermasa ham qidiruv to'xtamaydi: kalit so'zlar shu yerda o'qiladi */
function wordsF(q) {
  const s = q.toLowerCase().replace(/[‘’ʻ'`]/g, ''), o = { amen: [] }, has = r => r.test(s), num = x => +x.replace(',', '.');
  o.kind = has(/kafe|restoran|oshxona|choyxona|кафе|ресторан|cafe|restaurant/) ? KINDS[2] : has(/ombor|sklad|yuk|склад|warehouse/) ? KINDS[3] : has(/salon|atelye|sartarosh|shourum|салон|ателье/) ? KINDS[4] : has(/ofis|\bit\b|idora|oquv|офис|office/) ? KINDS[1] : has(/dokon|savdo|market|butik|магазин|shop|store/) ? KINDS[0] : '';
  o.dist = DIST.find(d => s.includes(d.toLowerCase().replace(/[‘’ʻ'`]/g, '').replace(' shahri', ''))) || ''; let m = s.match(/(\d+(?:[.,]\d+)?)\s*(?:mln|million|млн|миллион|m uzs)/); if (m) o.max = num(m[1]);
  m = s.match(/(\d+)\s*(?:m²|m2|kv|кв|м²|м2|sq)/); if (m) has(/gacha|до |up to|under/) && s.indexOf('gacha', m.index) >= 0 ? o.a1 = +m[1] : (o.a0 = m[1] * .8, o.a1 = m[1] * 1.3);
  m = s.match(/(\d)\s*-?\s*(?:qavat|этаж|floor)/); if (m) o.floor = m[1] > 3 ? '3' : m[1];
  if (has(/\boq\b|бел|white/)) o.color = 'Oq'; if (has(/mebelli|мебел|furnish/)) o.furn = 'Mebelli'; if (has(/davlat|государ/)) o.sector = 'davlat'; if (has(/arzon|дешев|cheap/)) o.sort = 'cheap';
  for (const [r, v] of [[/\bgaz|газ/, 'Gaz'], [/wi-?fi|internet|интернет/, 'Wi-Fi'], [/parkovka|mashina|парков|parking/, 'Parkovka'], [/kamera|камер/, 'Kamera'], [/sherik|50\/50|партн/, 'Sherikchilik'], [/lyuks|люкс|luxury/, 'Lyuks']]) if (has(r)) o.amen.push(v); return o;
}
const SOFT = ['style', 'color', 'heat', 'furn', 'floor', 'status', 'amen', 'sector', 'a1', 'a0', 'dist', 'max'], SN = { style: 'Dizayn uslubi', color: 'Interyer rangi', heat: 'Isitish tizimi', furn: 'Mebel', floor: 'Qavat', status: 'Holati', amen: 'Qulayliklar', sector: 'Sektor', a0: 'Maydon', a1: 'Maydon', dist: 'Tuman', max: 'Narx' };
async function aiFilter(q) {
  q = q.trim(); if (!q || aiF?.busy) return; aiF = { q, busy: true }; const b = $('#aib'), o = $('#aio'); b.disabled = true; b.classList.add('busy'); o.innerHTML = `<p class="aisay wait">${T('AI talabingizni o‘qiyapti…')}</p>`;
  let raw, note = '', ok = true; try { raw = JSON.parse(await stream([{ role: 'user', text: q }], null, () => {}, 'filter')); note = String(raw.note || '').slice(0, 240); } catch { ok = false; raw = wordsF(q); note = t('AI hozir javob bermadi, so‘zlaringiz bo‘yicha qidirildi.'); }
  const hint = wordsF(q); if (!raw.floor && hint.floor) raw.floor = hint.floor; if (raw.sector && !/davlat|давлат|xususiy|it.?park|государ|частн|public|state|private/i.test(q)) delete raw.sector; // aytilmagan sektor qo'shilmaydi
  const n = cleanF(raw), map = flt.map, near = flt.near, acc = flt.acc, any = Object.entries(n).some(([k, v]) => k !== 'sort' && (Array.isArray(v) ? v.length : v));
  if (any || n.sort) { const want = n.sort === 'near'; if (want && !near) delete n.sort; flt = { ...NF(), ...n, map, near, acc }; const drop = []; for (const k of SOFT) { if (filtered().length) break; const d = NF()[k]; if (JSON.stringify(flt[k]) !== JSON.stringify(d)) { flt[k] = d; drop.push(t(SN[k])); } }
    if (drop.length) note += ' ' + t('Aynan shunday joy yo‘q. Eng yaqin variantlar uchun olib tashlandi: {x}.', { x: [...new Set(drop)].join(', ') }); if (want && !near) setTimeout(locate, 300); }
  else if (!note || !ok) note = t('Talabni tushunmadim. Biznes turi, narx yoki maydonni yozib ko‘ring.');
  aiF = { q, note }; if (location.hash.startsWith('#/joylar')) catalog();
}
/* Qo'yilgan shartlar: har biri alohida olib tashlanadi */
function active() {
  const a = [], add = (k, text, v = '') => a.push(`<button class="cond" data-a="unf" data-v="${k}" data-s="${esc(v)}" aria-label="${T('Olib tashlash')}: ${esc(text)}">${esc(text)}${ic('x')}</button>`);
  if (flt.kind) add('kind', t(flt.kind)); if (flt.dist) add('dist', t(flt.dist)); if (flt.max < 10) add('max', t('{p} gacha', { p: fmt(flt.max) })); if (flt.a0 || flt.a1) add('area', flt.a0 && flt.a1 ? `${nf(flt.a0)}–${nf(flt.a1)} m²` : flt.a0 ? t('{n} m² dan katta', { n: nf(flt.a0) }) : t('{n} m² gacha', { n: nf(flt.a1) }));
  if (flt.sector) add('sector', t(flt.sector === 'd' ? 'Davlat / IT Park' : 'Xususiy')); for (const k of ['status', 'heat', 'color', 'style', 'furn']) if (flt[k]) add(k, `${t(SN[k])}: ${t(flt[k])}`); if (flt.floor) add('floor', t('{n}-qavat', { n: flt.floor + (flt.floor === '3' ? '+' : '') })); flt.amen.forEach(x => add('amen', al(x), x));
  return a.length ? a.join('') + `<button class="cond all" data-a="reset">${T('Hammasini tozalash')}</button>` : '';
}

function compare() {
  const a = S.cmp.map(L).filter(Boolean); if (a.length < 2) return toast(t('Kamida ikkita joyni belgilang'));
  const rows = [['Narxi', l => fmt(l.price)], ['1 m² narxi', l => som(l.price * 1e6 / l.area)], ['Maydon', l => nf(l.area) + ' m²'], ['Tuman', l => T(l.district)], ['Holati', l => T(l.status)], ['Isitish tizimi', l => l.heat.map(x => T(x)).join(', ')], ['Interyer rangi', l => T(l.color)], ['Avtobus bekati', l => l.bus ? l.bus[0] + ' m' : '—'], ['Seysmik ball', l => l.seis ? l.seis + ' / 10' : '—'], ['Reyting', l => rating(l) ? rating(l).toFixed(1) : '—'], ['Qulayliklar', l => l.amen.map(x => esc(al(x))).join(', ')]];
  modal('Solishtirish', `<div class="tw"><table><tr><th></th>${a.map(l => `<th><a href="#/joy/${esc(l.id)}">${T(l.title)}</a></th>`).join('')}</tr>${rows.map(([n, f]) => `<tr><td class="dim">${T(n)}</td>${a.map(l => `<td>${f(l)}</td>`).join('')}</tr>`).join('')}</table></div>`);
}

/* ---------- quyosh hisobi: Navoiy kengligi, fasad azimuti ---------- */
function sunHours(lat, face, month) {
  const N = Math.round(30.4 * month + 15), dec = 23.45 * Math.PI / 180 * Math.sin(2 * Math.PI * (284 + N) / 365), p = lat * Math.PI / 180; let h = 0;
  for (let m = 0; m < 1440; m += 10) {
    const H = (m / 4 - 180) * Math.PI / 180, al = Math.asin(Math.sin(p) * Math.sin(dec) + Math.cos(p) * Math.cos(dec) * Math.cos(H)); if (al < .087) continue;
    const az = (Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(p) - Math.tan(dec) * Math.cos(p)) * 180 / Math.PI + 180 + 360) % 360, d = Math.abs((az - face + 540) % 360 - 180); if (d < 80) h += 1 / 6;
  } return h;
}
const MON = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyn', 'Iyl', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];

/* ---------- bino sahifasi ---------- */
let tour = null;
const lvl = n => n == null ? '—' : t(n >= 70 ? 'Yuqori' : n >= 40 ? 'O‘rtacha' : 'Past') + ` (${n}/100)`;
const bigB = (cls, attr, i, a, b) => `<button class="act ${cls}" ${attr}>${ic(i)}<span><b>${T(a)}</b><small>${T(b)}</small></span></button>`;
function detail(id) {
  const l = L(id); if (!l) return notFound();
  const sh = MON.map((_, m) => sunHours(l.lat, l.face ?? 180, m)), avg = sh.reduce((a, b) => a + b) / 12, rs = revs(id), mine = S.role === 'mulkdor' && isOwn(l), q = `data-v="${esc(id)}"`, vis = mine ? rs.filter(r => !r.neg) : rs, open = !!S.user;
  $('#view').innerHTML = `<div class="wrap page"><div class="ph"><div><h2>${T(l.title)}</h2><p>${T(l.district)}, ${T(l.addr)}</p></div><div class="row">${embS(l)}<button class="btn" data-a="save" data-v="${esc(id)}">${T(S.saved.includes(id) ? 'Saqlangan' : 'Saqlash')}</button></div></div>
  <div class="det"><div><div class="tour" id="tour"><canvas></canvas><div class="ov"><span>${T('Ichkariga')}</span><input type="range" id="tgo" min="0" max="100" value="0" aria-label="${T('Xona ichiga yurish')}"><span>${T('Suring va atrofga qarang')}</span></div></div>
   <dl class="facts">${[['Maydon', nf(l.area) + ' m²'], ['Qavat', `${l.floor} / ${l.floors || l.floor}`], ['Isitish tizimi', l.heat.map(x => t(x)).join(', ')], ['Interyer rangi', t(l.color)], ['Dizayn uslubi', t(l.style)], ['Mebel', t(l.furn)], ['Turi', t(l.kind)], ['Ko‘chadagi tirbandlik', lvl(l.traffic)], ['Asosiy yo‘lga yaqinlik', lvl(l.road)]].map(([a, b]) => `<div><dt>${T(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
   <p style="max-width:66ch">${T(l.desc)}</p><div class="chips" style="margin:18px 0 26px">${l.amen.map(a => `<span class="chip">${esc(al(a))}</span>`).join('')}</div>
   ${l.photoFlag ? `<p class="note w">${T(l.photoFlag)}</p>` : ''}
   <div class="sec"><h3>${T('Quyosh qancha tushadi')}</h3><p class="dim">${T('Fasadga tik tushadigan quyosh, oylar bo‘yicha soat/kun. Yil o‘rtachasi {h} soat.', { h: nf(avg) })}</p><div class="sun">${sh.map((h, i) => `<div><span>${nf(h)}</span><i style="height:${h / 12 * 72}%"></i>${T(MON[i])}</div>`).join('')}</div><p class="small dim" style="margin-top:10px">${T('Kunduzgi yorug‘lik hisobiga taxminiy tejash: oyiga {k} kVt·soat (8 Vt/m² yoritish, derazaga yaqin 30% maydon). Atrofdagi binolar soyasi hisobga olinmagan.', { k: nf(Math.round(l.area * .3 * .008 * Math.min(avg, 8) * 26)) })}</p></div>
   <div class="sec cols"><div><h3>${T('Zilzilaga chidamliligi')}</h3>${l.seis ? `<p><b>${l.seis} / 10</b></p><p class="dim">${T(l.seis >= 8.5 ? 'Laboratoriya va aniq uskunalar uchun ham mos.' : 'Savdo va ofisga yetarli. Aniq uskunalar uchun mutaxassis xulosasini oling.')} ${T('Namuna qiymat, FVV tasdiqlamagan.')}</p>` : `<p class="dim">${T('Egasi FVV xulosasini hali yuklamagan.')}</p>`}</div><div><h3>${T('Transport va ovqatlanish')}</h3>${l.bus ? `<p>${T('Avtobus bekati {m} m, {n} ta yo‘nalish', { m: l.bus[0], n: l.bus[1] })}</p><p>${T('Oshxona va magazin: {n} ta, eng yaqini {m} m', { n: l.food[0], m: l.food[1] })}</p><p class="dim">${T(l.food[0] >= 4 ? '30–40 kishilik jamoa tushlikni yaqin atrofda hal qiladi.' : 'Katta jamoa uchun ovqat yetkazib berishni rejalashtiring.')}</p>` : `<p class="dim">${T('Ma’lumot kiritilmagan.')}</p>`}</div></div>
   <div class="sec"><h3>${T('Xavfsizlik va onlayn ko‘ruv')}</h3><div class="cols"><div class="note">${l.amen.includes('SOS') ? T('Tashvish tugmasi bor: bosilganda signal Milliy gvardiya qo‘riqlash pultiga boradi. Shartnomasi amaldaligini egasidan so‘rang.') : T('Tashvish tugmasi o‘rnatilmagan. Uni Milliy gvardiya qo‘riqlash bo‘linmasi bilan shartnoma asosida o‘rnatish mumkin.')}</div><div class="note">${l.amen.includes('Kamera') ? T('Videokuzatuv mavjud.') : T('Videokuzatuv yo‘q.')} <button class="btn sm" data-a="live" data-v="${esc(id)}" style="margin-top:8px">${T('Onlayn ko‘ruv')}</button></div></div></div>
   <div class="sec"><h3>${T('Joylashuvi')}</h3><div id="dmap" style="height:340px"></div></div>
   <div class="sec"><h3>${T('Ijara tarixi va baholar')}</h3>${vis.map(r => revRow(r)).join('') || `<p class="dim">${T('Hozircha baho yo‘q.')}</p>`}${mine && vis.length < rs.length ? `<p class="note">${T('Sizga ko‘rsatilmaydigan {n} ta izoh bor. Ijarachilar xavfsizligi uchun ular faqat boshqa foydalanuvchilarga ochiq.', { n: rs.length - vis.length })}</p>` : ''}</div></div>
  <aside class="side box"><div class="pr" style="font-size:28px">${fmt(l.price)} <small>/ ${T('oy')}</small></div><div class="row small" style="justify-content:space-between">${stat(l)}</div>
   ${S.role === 'mulkdor' ? mine ? `<a class="btn pri" href="#/mulkdor/elonlar">${T('E’lonni boshqarish')}</a><p class="dim small">${T('Bu sizning e’loningiz. Holatini kabinetdan o‘zgartirasiz.')}</p>` : `<p class="note">${T('Siz mulkdor sifatida kirgansiz. Joyni faqat ijarachilar so‘raydi.')}</p>` : l.status === 'Band' ? bigB('pri', `data-a="queue" ${q}`, 'bell', 'Bo‘shasa xabar bering', 'Hozir band. Bo‘shaganda bildirishnoma keladi') : l.status === 'Ta’mirda' ? bigB('pri', `data-a="queue" ${q}`, 'bell', 'Tayyor bo‘lsa xabar bering', 'Ta’mir tugaguncha ijara yopiq') : bigB('pri', `data-a="req" ${q}`, 'talk', 'Ijara so‘rovi yuborish', 'Egasiga murojaat qilasiz, hali pul to‘lamaysiz') + bigB('', `data-a="req" ${q} data-o="1"`, 'key', 'Narxni kelishish', 'O‘z narxingiz yoki shartingizni ayting') + (l.amen.includes('Sherikchilik') ? bigB('', `data-a="req" ${q} data-s="1"`, 'people', 'Sherik bilan yarmini olish', 'Joy va to‘lov ikki tadbirkorga teng bo‘linadi') : '')}
   <a class="act" href="#/ai/${esc(id)}">${ic('spark')}<span><b>${T('AI’dan so‘rash')}</b><small>${T('Bu joy biznesingizga mosmi, shuni aytadi')}</small></span></a>
   <div style="border-top:1px solid var(--line);padding-top:14px"><b>${T(l.owner)}</b><p class="dim small">${T(l.cadOk ? 'Kadastr hujjati tasdiqlangan' : S.own.some(o => o.id === id) ? 'Hujjat yuklangan, kadastr tekshiruvi kutilmoqda' : 'Namuna e’lon, hujjatlari tekshirilmagan')}</p>${open ? `<a href="tel:${esc(l.phone.replace(/\s/g, ''))}">${esc(l.phone)}</a>` : `<button class="btn sm" data-a="auth" style="margin-top:8px">${T('Raqamni ko‘rish uchun kiring')}</button>`}</div></aside></div></div>`;
  const m = new JTMap($('#dmap'), { lat: l.lat, lng: l.lng, z: 15 }); m.set([{ lat: l.lat, lng: l.lng, text: t(l.title) }]); startTour(l);
}
async function startTour(l) {
  const el = $('#tour'), cv = $('canvas', el); let eng; try { eng = new JT3D.Engine(cv); await eng.add(l.img && !l.photo ? l.img : 'photo', src3d(l)); } catch (e) { el.style.background = `url("${img(l)}") center/cover`; return; }
  if (!cv.isConnected) return eng.destroy();
  const nm = l.img && !l.photo ? l.img : 'photo', sc = Journey.SC.find(s => s.img === nm) || { from: [.5, .5], to: nm === 'p5' ? [.62, .62] : [.5, .47], go: .5 };
  const st = tour = { on: 1, yaw: 0, pit: 0, ty: 0, tp: 0, g: 0 }; let d = null;
  el.onpointerdown = e => { if (e.target.tagName !== 'INPUT') { d = [e.clientX, e.clientY, st.ty, st.tp]; el.setPointerCapture(e.pointerId); } }; el.onpointermove = e => { if (d) { st.ty = JT3D.clamp(d[2] + (e.clientX - d[0]) * .0012, -.22, .22); st.tp = JT3D.clamp(d[3] + (e.clientY - d[1]) * .0009, -.12, .12); } }; el.onpointerup = el.onpointercancel = () => d = null;
  const want = () => $('#tgo').value / 100, t0 = performance.now();
  (function f(n) { if (!st.on || !cv.isConnected) { eng.destroy(); return; } requestAnimationFrame(f); st.yaw += (st.ty - st.yaw) * .1; st.pit += (st.tp - st.pit) * .1; st.g += (want() - st.g) * .07; eng.resize(); eng.clear(); const v = eng.view(nm, { from: sc.from, to: sc.to, go: sc.go * st.g, mx: -st.yaw * .5, my: st.pit * .4, zoom: 1.16 }); v.rot = [-st.yaw, -st.pit]; eng.draw(nm, v, { night: theme === 'dark' ? .12 : 0, time: (n - t0) / 1000 || 0 }); })(t0);
}

/* ---------- so'rov va muzokara ---------- */
function reqForm(id, share, offer) {
  const l = L(id);
  modal('Ijara so‘rovi', `<form data-f="req" data-id="${esc(id)}"><p class="dim">${T(l.title)} · ${fmt(l.price)}</p>${inp('purpose', 'Nima ochmoqchisiz?', `required minlength="3" placeholder="${T('Masalan: kelin liboslari ateliyesi')}"`)}
  <div class="two">${inp('start', 'Kirish sanasi', `type="date" required min="${iso()}" value="${addD(iso(), 7)}"`)}${inp('months', 'Muddat, oy', 'type="number" min="1" max="120" value="11" required')}</div>
  ${inp('price', 'Taklif qilayotgan narxingiz, mln so‘m', `type="number" step="0.1" min="0.1" value="${l.price}" required`)}
  ${F('O‘zgartirish shartingiz (ixtiyoriy)', `<textarea name="change" placeholder="${T('Masalan: oynani yangilab bersangiz, 3 mln beraman')}" ${offer ? 'autofocus' : ''}></textarea>`)}
  ${F('Ta’mir', `<select name="repair" id="rsel"><option value="">${T('Ta’mir kerak emas')}</option><option value="egasi">${T('Egasi ta’mirlab beradi')}</option><option value="qisman">${T('O‘zim qisman ta’mirlayman')}</option><option value="toliq">${T('O‘zim to‘liq ta’mirlayman')}</option></select>`)}
  <div id="rbox" hidden>${inp('rmonths', 'Ta’mir muddati, oy', 'type="number" min="1" max="24" value="1"')}<p class="note w" style="margin-top:10px">${T('Ta’mir davrida joy qulflanadi: egasi boshqa ijarachi qo‘ya olmaydi, siz ham chiqib keta olmaysiz.')}</p></div>
  ${l.amen.includes('Sherikchilik') ? ck('share', '1', t('Sherikchilik: joyni boshqa tadbirkor bilan 50/50 bo‘laman'), share) : ''}<button class="btn pri">${T('Yuborish')}</button></form>`);
}
const RN = { egasi: 'egasi ta’mirlaydi', qisman: 'ijarachi qisman ta’mirlaydi', toliq: 'ijarachi to‘liq ta’mirlaydi' }, RS = { new: 'Javob kutilmoqda', counter: 'Egasi yangi shart taklif qildi', ok: 'Kelishildi', no: 'Rad etildi', signed: 'Shartnoma tuzilgan' };
function reqCard(r, role) {
  const l = L(r.lid); if (!l) return '';
  const turn = (role === 'mulkdor' && r.status === 'new') || (role === 'ijarachi' && r.status === 'counter');
  const at = { new: 0, counter: 1, ok: 2, signed: 3 }[r.status], own = role === 'mulkdor', tip = { new: own ? 'Ijarachi javobingizni kutyapti. Quyidagi uchta tugmadan birini bosing.' : 'Hozir hech narsa qilish shart emas. Egasi javob bersa, bildirishnoma keladi.', counter: own ? 'Siz yangi shart taklif qildingiz. Ijarachi javobini kuting.' : 'Egasi yangi shart taklif qildi. Quyidagi uchta tugmadan birini bosing.', ok: 'Ikkala tomon rozi. Endi shartnomani tuzib saqlang.', no: 'Bu so‘rov yopildi.', signed: 'Hammasi tayyor. Shartnoma va muddat kabinetingizda turadi.' }[r.status];
  return `<div class="box"><div class="row" style="justify-content:space-between"><h3><a href="#/joy/${esc(l.id)}">${T(l.title)}</a></h3><b class="st s-${r.status}">${T(RS[r.status])}</b></div>${r.status === 'no' ? '' : `<ol class="prog">${['So‘rov yuborildi', 'Javob keldi', 'Kelishildi', 'Shartnoma'].map((x, i) => `<li class="${i <= at ? 'ok' : ''}">${T(x)}</li>`).join('')}</ol>`}<p class="todo">${ic(turn || r.status === 'ok' ? 'go' : 'bell')}${T(tip)}</p><div class="meta"><span>${esc(r.purpose)}</span><span>${fmt(r.price)}</span><span>${T('{n} oy', { n: r.months })}, ${dmy(r.start)}</span>${r.repair ? `<span>${T(RN[r.repair])}, ${T('{n} oy', { n: r.rmonths })}</span>` : ''}${r.share ? `<span>50/50</span>` : ''}</div>
  <div class="talk">${r.log.map(m => `<div class="msg ${m.by === role ? 'me' : ''}">${esc(m.text)}</div>`).join('')}</div>
  ${turn ? `<div class="row"><button class="btn pri" data-a="rq" data-v="${r.id}" data-s="ok">${T('Roziman')}</button><button class="btn" data-a="rqc" data-v="${r.id}">${T('Boshqa narx aytaman')}</button><button class="btn bad" data-a="rq" data-v="${r.id}" data-s="no">${T('Rad etaman')}</button></div>` : ''}${r.status === 'ok' ? `<a class="btn pri" href="#/shartnoma/${r.id}">${T('Shartnoma tuzish')}</a>` : ''}
  ${['new', 'counter', 'ok'].includes(r.status) ? `<form data-f="say" data-id="${r.id}" data-role="${role}" class="bar" style="margin:0"><input name="text" required aria-label="${T('Xabar')}" placeholder="${T('Xabar yozing')}"><button class="btn">${T('Yuborish')}</button></form>` : ''}${!own && r.status === 'new' && SEED.some(x => x.id === l.id) ? `<p class="dim small">${T('Bu namuna e’lon, haqiqiy egasi yo‘q. Sinash uchun hisobdan chiqib, boshqa raqam bilan mulkdor hisobini oching va javob bering.')}</p>` : ''}</div>`;
}

/* ---------- panellar ---------- */
const ph = (h, p, extra = '') => `<div class="ph"><div><h2>${T(h)}</h2>${p ? `<p>${T(p)}</p>` : ''}</div>${extra}</div>`;
const gate = role => {
  if (S.user && (!role || S.role === role)) return true;
  const own = role === 'mulkdor', mis = !!S.user;
  $('#view').innerHTML = `<div class="wrap page"><section class="gate"><div><span class="gi">${ic(own ? 'key' : 'user')}</span><h2>${T(mis ? own ? 'Bu bo‘lim mulkdorlar uchun' : 'Bu bo‘lim ijarachilar uchun' : own ? 'Joyingizni ijaraga bering' : 'Bu bo‘lim ro‘yxatdan o‘tganlar uchun')}</h2><p>${T(mis ? 'Siz boshqa turdagi hisob bilan kirgansiz. O‘zingizga kerakli hamma narsa kabinetingizda turibdi.' : own ? 'Ro‘yxatdan o‘ting, joyingiz suratini yuklang va ijarachilardan so‘rov qabul qiling. Birinchi e’lon bepul.' : 'Ro‘yxatdan o‘tsangiz, egasiga so‘rov yuborasiz, shartnoma tuzasiz va to‘lovlarni kuzatasiz.')}</p><div class="row">${mis ? `<a class="btn pri" href="${panel()}">${T('Kabinetimga o‘tish')}</a>` : `<button class="btn pri" data-a="auth" data-r="${role || 'ijarachi'}">${T('Ro‘yxatdan o‘tish')}</button><button class="btn" data-a="auth" data-v="in">${T('Hisobim bor, kirish')}</button><a class="btn" href="#/joylar">${T('Mehmon bo‘lib ko‘rish')}</a>`}</div></div><img src="assets/${own ? 'p5' : 'p6'}.webp" alt=""></section></div>`;
  if (!mis) after = () => route(); return false;
};
const tabs = (base, list, cur) => `<div class="tabs">${list.map(([h, l]) => `<a class="chip ${h === cur ? 'on' : ''}" href="#/${base}${h ? '/' + h : ''}">${T(l)}</a>`).join('')}</div>`;
const none = (a, b, h, l) => `<div class="box"><h3>${T(a)}</h3><p class="dim">${T(b)}</p>${h ? `<div><a class="btn" href="${h}">${T(l)}</a></div>` : ''}</div>`;
function leaseCard(e, role) {
  const l = L(e.lid), lock = e.repairUntil && left(e.repairUntil) > 0; if (!l) return '';
  return `<div class="box"><div class="row" style="justify-content:space-between"><h3><a href="#/joy/${esc(l.id)}">${T(l.title)}</a></h3><b>${T(e.end ? 'Yakunlangan' : lock ? 'Ta’mirda' : 'Faol')}</b></div><div class="meta"><span>${dmy(e.start)} – ${dmy(e.until)}</span><span>${fmt(e.price)}</span><span>${esc(e.purpose)}</span></div>
  ${lock && !e.end ? `<p class="note w">${T('Joy ta’mir tufayli {d} gacha qulflangan. Shu sanagacha ijarani yakunlab bo‘lmaydi.', { d: dmy(e.repairUntil) })}</p>` : ''}
  <div class="row">${!e.end && role === 'ijarachi' ? `<button class="btn sm bad" data-a="leave" data-v="${e.id}" ${lock ? 'disabled' : ''}>${T('Ijarani yakunlash')}</button>` : ''}${e.end && role === 'mulkdor' && !e.tr ? `<button class="btn sm" data-a="ratet" data-v="${e.id}">${T('Ijarachini baholash')}</button>` : ''}${e.tr ? `<span>${T('Ijarachi bahosi')}: ${'★'.repeat(e.tr)}</span>` : ''}${e.cid ? `<button class="btn sm" data-a="pcon" data-v="${e.cid}">${T('Shartnomani chop etish')}</button>` : ''}</div></div>`;
}
/* Kabinet bosh sahifasi: hozirgi ish + katta tugmalar */
const tile = ([h, i, a, b, n]) => `<a class="tile" href="#/${h}"><span class="ti">${ic(i)}</span>${n ? `<b class="cnt">${n}</b>` : ''}<h3>${T(a)}</h3><p>${T(b)}</p><span class="tg">${ic('go')}</span></a>`;
const hubV = (now, tiles) => `<div class="wrap page"><section class="hello"><div><p class="hi">${T('Salom, {n}!', { n: S.user.name.split(' ')[0] })}</p><h2>${esc(now.h)}</h2><p>${esc(now.p)}</p>${now.a}</div><img src="assets/${now.img}.webp" alt=""></section><h3 class="hq">${T('Nima qilmoqchisiz?')}</h3><div class="tiles">${tiles.map(tile).join('')}</div></div>`;
const goA = (h, l) => `<a class="btn pri big" href="#/${h}">${T(l)}${ic('go')}</a>`;
function tenantHub() {
  const rr = S.reqs.filter(me), nm = r => t(L(r.lid)?.title || ''), c = rr.find(r => r.status === 'counter'), k = rr.find(r => r.status === 'ok'), w = rr.find(r => r.status === 'new'), act = S.leases.filter(e => !e.end && me(e)).length;
  const now = c ? { h: t('Egasi yangi shart taklif qildi'), p: t('«{t}». Rozi bo‘ling yoki o‘z narxingizni ayting.', { t: nm(c) }), a: goA('ijarachi/sorovlar', 'Javob berish'), img: 'p6' } : k ? { h: t('Kelishdingiz! Endi shartnoma tuzing'), p: t('«{t}». Shartnoma tayyor, faqat tekshirib saqlaysiz.', { t: nm(k) }), a: goA('shartnoma/' + k.id, 'Shartnomani ochish'), img: 'p1' } : w ? { h: t('So‘rovingiz yuborildi'), p: t('«{t}». Egasi javob berishi bilan shu yerda ko‘rinadi.', { t: nm(w) }), a: goA('ijarachi/sorovlar', 'So‘rovni ko‘rish'), img: 'p2' } : act ? { h: t('Ijarangiz faol'), p: t('To‘lovlarni kuzating, muammo bo‘lsa usta chaqiring.'), a: goA('kommunal', 'To‘lovlarni ko‘rish'), img: 'p3' } : { h: t('Biznesingizga joy topamiz'), p: t('Qanday joy kerakligini oddiy so‘z bilan yozing, AI mosini topadi.'), a: goA('joylar', 'Joy qidirishni boshlash'), img: 'p6' };
  $('#view').innerHTML = hubV(now, [['joylar', 'search', 'Joy qidirish', 'Narx, tuman va maydon bo‘yicha tanlang'], ['ai', 'spark', 'AI’dan maslahat', 'Biznesingizga qaysi joy mosligini aytadi'], ['ijarachi/sorovlar', 'talk', 'So‘rovlarim', 'Egalarning javobi va narx kelishuvi', waiting()], ['ijarachi/ijaralar', 'doc', 'Ijaralarim', 'Shartnoma va ijara muddati'], ['ijarachi/saqlangan', 'heart', 'Yoqqan joylarim', 'Yurakcha bosib saqlagan joylaringiz', S.saved.length], ['kommunal', 'bolt', 'Kommunal to‘lovlar', 'Elektr, gaz va internet necha kunga yetadi']]);
}
function ownerHub(my) {
  const q = S.reqs.filter(r => r.status === 'new' && mineReq(r)), k = S.reqs.find(r => r.status === 'ok' && mineReq(r)), own = my.filter(l => !DEMO_OWN.includes(l.id)).length;
  const now = q.length ? { h: t('Sizga {n} ta so‘rov keldi', { n: q.length }), p: t('«{t}»: {p}, {m}. Rozi bo‘ling yoki boshqa narx ayting.', { t: t(L(q[0].lid)?.title || ''), p: q[0].purpose, m: fmt(q[0].price) }), a: goA('mulkdor/sorovlar', 'Javob berish'), img: 'p1' } : k ? { h: t('Kelishdingiz! Endi shartnoma tuzing'), p: t('«{t}». Shartnoma tayyor, faqat tekshirib saqlaysiz.', { t: t(L(k.lid)?.title || '') }), a: goA('shartnoma/' + k.id, 'Shartnomani ochish'), img: 'p1' } : own ? { h: t('E’loningiz joylangan'), p: t('Ijarachi so‘rov yuborsa, shu yerda ko‘rinadi.'), a: goA('mulkdor/elonlar', 'E’lonlarimni ko‘rish'), img: 'p5' } : { h: t('Joyingizni e’longa qo‘ying'), p: t('Surat, narx, manzil va mulk hujjati kerak. Birinchi e’lon bepul.'), a: `<button class="btn pri big" data-a="newl">${T('E’lon joylash')}${ic('go')}</button>`, img: 'p5' };
  $('#view').innerHTML = hubV(now, [['yangi', 'plus', 'Yangi e’lon joylash', 'Surat, narx va manzilni kiriting'], ['mulkdor/elonlar', 'home', 'E’lonlarim', 'Holatini o‘zgartiring yoki tepaga chiqaring', my.length], ['mulkdor/sorovlar', 'talk', 'Kelgan so‘rovlar', 'Rozi bo‘ling, rad eting yoki narx ayting', q.length], ['mulkdor/ijarachilar', 'people', 'Ijarachilarim', 'Kim qachongacha ijarada turibdi'], ['qoidalar', 'doc', 'Soliq va jarimalar', 'Qancha soliq to‘lashni hisoblang'], ['mulkdor/pro', 'star', 'Ko‘proq e’lon (PRO)', 'Ikkinchi e’londan boshlab kerak bo‘ladi']]);
}
const back = () => `<a class="back" href="${panel()}">${ic('go')}${T('Kabinetim')}</a>`;
function tenant(tab = '') {
  if (!gate('ijarachi')) return; if (!tab) return tenantHub(); const u = S.user, rr = S.reqs.filter(r => r.status !== 'x' && me(r)), sv = S.saved.map(L).filter(Boolean);
  const [h, p, body] = { saqlangan: ['Yoqqan joylarim', 'Yurakcha bosib saqlagan joylaringiz.', () => sv.length ? `<div class="grid">${sv.map(card).join('')}</div>` : none('Saqlangan joy yo‘q', 'Yoqqan joydagi yurakchani bosing, u shu yerda turadi.', '#/joylar', 'Joy qidirish')],
    sorovlar: ['So‘rovlarim', 'Egasiga yuborgan so‘rovlaringiz va ularning javobi.', () => rr.map(r => reqCard(r, 'ijarachi')).join('') || none('So‘rov yuborilmagan', 'Joyni oching va «Ijara so‘rovi yuborish» tugmasini bosing.', '#/joylar', 'Joy qidirish')],
    ijaralar: ['Ijaralarim', 'Hozirgi va tugagan ijaralaringiz.', () => S.leases.filter(me).map(e => leaseCard(e, 'ijarachi')).join('') || none('Faol ijara yo‘q', 'Egasi rozi bo‘lib, shartnoma saqlangach ijara shu yerda paydo bo‘ladi.')], profil: ['Profilim', '', () => profile(u)] }[tab] || ['Sahifa topilmadi', '', () => ''];
  $('#view').innerHTML = `<div class="wrap page">${back()}${ph(h, p)}<div class="list">${body()}</div></div>`;
}
const mask = s => '•'.repeat(Math.max(0, s.length - 4)) + s.slice(-4);
const profile = u => `<form class="box" data-f="prof" style="max-width:620px"><div class="idc"><span class="ava lg">${esc(u.name[0] || '')}</span><div><b>${esc(u.name)}</b><p class="dim small">${T(u.role === 'mulkdor' ? 'Mulkdor: joyini ijaraga beradi' : 'Ijarachi: biznesiga joy qidiradi')}</p></div></div>${inp('name', 'Ism va familiya', `value="${esc(u.name)}" required minlength="3" maxlength="60"`)}<dl class="facts in"><div><dt>${T('Telefon raqami')}</dt><dd>${esc(u.phone)}</dd></div><div><dt>${T(u.jshshir ? 'JSHSHIR' : 'Pasport raqami')}</dt><dd>${esc(mask(u.jshshir || u.pass || ''))}</dd></div></dl><p class="dim small">${T('Bu raqam faqat shu brauzerda saqlanadi va shartnomaga qo‘yiladi. E’londa yoki reytingda ko‘rinmaydi.')}</p><div class="row"><button class="btn pri">${T('Saqlash')}</button><button type="button" class="btn bad" data-a="logout">${ic('out')}${T('Hisobdan chiqish')}</button></div></form>`;
const HOLAT = { 'Bo‘sh': 'Bo‘sh: ijaraga olish mumkin', 'Aksiya': 'Aksiya: chegirma bor', 'Ta’mirda': 'Ta’mirda: vaqtincha yopiq', 'Band': 'Band: ijarachi bor' };
function ownerV(tab = '') {
  if (!gate('mulkdor')) return; const my = listings().filter(isOwn); if (!tab) return ownerHub(my); const rq = S.reqs.filter(mineReq), ls = S.leases.filter(mineReq);
  const [h, p, body] = { elonlar: ['E’lonlarim', 'Har bir joyning holatini shu yerdan o‘zgartirasiz.', () => my.map(l => { const lk = S.leases.some(e => e.lid === l.id && !e.end), d = DEMO_OWN.includes(l.id); return `<div class="it own"><img src="${esc(img(l))}" alt=""><div><h3><a href="#/joy/${esc(l.id)}">${T(l.title)}</a></h3><p class="dim small">${fmt(l.price)} · ${nf(l.area)} m² · ${T(d ? 'Namuna e’lon' : l.cadOk ? 'Tasdiqlangan' : 'Hujjat tekshiruvda')}${l.topUntil && l.top ? ` · ${T('{d} gacha tepada', { d: dmy(l.topUntil) })}` : ''}</p>${F('Holati', `<select data-st="${esc(l.id)}" ${lk ? 'disabled' : ''}>${STAT.map(x => `<option value="${esc(x)}" ${x === l.status ? 'selected' : ''}>${T(HOLAT[x])}</option>`).join('')}</select>`)}${lk ? `<p class="dim small">${T('Ijara tugaguncha holat o‘zgarmaydi.')}</p>` : ''}</div><div class="acts"><button class="btn" data-a="top" data-v="${esc(l.id)}">${ic('star')}${T('Tepaga chiqarish')}</button><a class="btn" href="#/qoidalar/${esc(l.id)}">${ic('doc')}${T('Soliqni hisoblash')}</a>${d ? '' : `<button class="btn bad" data-a="del" data-v="${esc(l.id)}">${ic('x')}${T('E’lonni o‘chirish')}</button>`}</div></div>`; }).join('')],
    sorovlar: ['Kelgan so‘rovlar', 'Ijarachilar sizning joyingizni so‘ragan. Rozi bo‘ling yoki o‘z shartingizni ayting.', () => (rq.map(r => reqCard(r, 'mulkdor')).join('') || none('So‘rov kelmagan', 'Ijarachi so‘rov yuborganda bildirishnoma keladi.')) + `<p class="dim small">${T('Xakaton namunasi: katalogdagi namuna joylarga shu brauzerdan yuborilgan so‘rovlar ham shu yerda ko‘rinadi.')}</p>`],
    ijarachilar: ['Ijarachilarim', 'Kim, qaysi joyda va qachongacha turibdi.', () => ls.map(e => leaseCard(e, 'mulkdor')).join('') || none('Ijarachi yo‘q', 'Shartnoma saqlangach ijarachi shu yerda ko‘rinadi.')],
    pro: ['Ko‘proq e’lon (PRO)', '', () => `<div class="box" style="max-width:620px"><h3>Mulkdor PRO</h3><p>${T('1-faol e’lon bepul. 2-e’londan boshlab cheksiz joylash uchun PRO kerak.')}</p><div class="pr">49 999 ${T('so‘m')} <small>/ ${T('6 oy')}</small></div>${proOn() ? `<p class="note">${T('PRO {d} gacha faol.', { d: dmy(S.pro) })}</p>` : `<button class="btn pri" data-a="pro">${T('Sinov tariqasida yoqish')}</button>`}<p class="dim small">${T('To‘lov tizimi ulanmagan, pul yechilmaydi.')}</p></div>`], profil: ['Profilim', '', () => profile(S.user)] }[tab] || ['Sahifa topilmadi', '', () => ''];
  $('#view').innerHTML = `<div class="wrap page">${back()}${ph(h, p, tab === 'elonlar' ? `<button class="btn pri" data-a="newl">${ic('plus')}${T('Yangi e’lon')}</button>` : '')}<div class="list">${body()}</div></div>`;
}
const proOn = () => S.pro && left(S.pro) > 0;

/* ---------- e'lon joylash ---------- */
let up = null;
function newListing() {
  if (S.own.filter(l => isOwn(l) && l.status !== 'Band').length >= 1 && !proOn()) { location.hash = '#/mulkdor/pro'; return toast(t('Bepul e’lon ishlatilgan. Davom etish uchun PRO kerak.')); }
  location.hash = '#/yangi';
}
function newForm() {
  if (!gate('mulkdor')) return; if (S.own.filter(l => isOwn(l) && l.status !== 'Band').length >= 1 && !proOn()) { location.replace('#/mulkdor/pro'); return toast(t('Bepul e’lon ishlatilgan. Davom etish uchun PRO kerak.')); } up = { lat: 40.0951, lng: 65.3731 };
  $('#view').innerHTML = `<div class="wrap page">${ph('Yangi e’lon', 'Binoning sizga tegishli ekanini hujjat bilan tasdiqlaysiz.')}<form data-f="newl" class="cols"><div class="box">
  ${inp('title', 'Bino nomi', 'required minlength="4" maxlength="70"')}<div class="two">${sel('kind', 'Turi', KINDS)}${sel('district', 'Tuman', DIST)}</div>${inp('addr', 'Manzil', 'required')}
  <div class="two">${inp('price', 'Oylik narx, mln so‘m', 'type="number" step="0.1" min="0.1" required')}${inp('area', 'Maydon, m²', 'type="number" min="1" required')}</div><div class="two">${inp('floor', 'Qavat', 'type="number" min="1" value="1" required')}${inp('floors', 'Binodagi qavatlar', 'type="number" min="1" value="1" required')}</div>
  <div class="two">${sel('heat', 'Isitish tizimi', HEAT)}${sel('furn', 'Mebel', FURN)}</div><div class="two">${sel('color', 'Interyer rangi', COLOR)}${sel('style', 'Dizayn uslubi', STYLE)}</div>
  <div class="two">${F('Fasad qaysi tomonga qaragan', `<select name="face">${[['180', 'Janub'], ['90', 'Sharq'], ['270', 'G‘arb'], ['0', 'Shimol']].map(([v, l]) => `<option value="${v}">${T(l)}</option>`).join('')}</select>`)}${F('Sektor', `<select name="sector"><option value="x">${T('Xususiy')}</option><option value="d">${T('Davlat / IT Park')}</option></select>`)}</div>
  ${F('Tavsif', '<textarea name="desc" required minlength="10"></textarea>')}<div>${AMEN.map(a => ck('amen', a, al(a), ['Elektr'].includes(a))).join('')}</div>${inp('stream', 'Kamera oqimi havolasi (ixtiyoriy, https)', 'type="url" pattern="https://.*" placeholder="https://"')}</div>
  <div class="box"><label class="f">${T('Xona surati')}<input type="file" id="pfile" accept="image/*" required></label><div id="pprev"></div><p class="dim small">${T('Surat sun’iy intellekt belgisi va boshqa e’lonlar bilan takrorlanishga tekshiriladi.')}</p>
  ${inp('cad', 'Kadastr raqami', 'required pattern="[0-9:]{10,40}" placeholder="21:01:00:00:00:0000"')}<label class="f">${T('Mulk huquqi hujjati (PDF yoki surat)')}<input type="file" name="doc" accept="application/pdf,image/*" required></label><p class="dim small">${T('Fayl shu qurilmada qoladi. Kadastr agentligi bilan integratsiya ulanmaguncha e’lon «tekshiruvda» deb ko‘rsatiladi.')}</p>
  <b>${T('Xaritada aniq nuqtani bosing')}</b><div id="nmap" style="height:300px"></div>${ck('true', '1', t('Ma’lumot to‘g‘riligini tasdiqlayman. Soxta e’lon o‘chirilishini bilaman.')).replace('type="checkbox"', 'type="checkbox" required')}<div>${ck('rules', '1', t('Mulkdor qoidalari va jarimalar bilan tanishdim')).replace('type="checkbox"', 'type="checkbox" required')}<a class="small" href="#/qoidalar" target="_blank">${T('O‘qish')}</a></div><button class="btn pri">${T('E’lonni joylash')}</button></div></form></div>`;
  const m = new JTMap($('#nmap'), { lat: up.lat, lng: up.lng, z: 13, onPick: (a, b) => { up.lat = a; up.lng = b; mk(); } }), mk = () => m.set([{ lat: up.lat, lng: up.lng, text: t('Shu yerda') }]); mk();
}
async function hash(image) { const c = document.createElement('canvas'), W = 72, H = 64; c.width = W; c.height = H; const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(image, 0, 0, W, H); const d = x.getImageData(0, 0, W, H).data, g = new Float32Array(72); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const k = (j * W + i) * 4; g[(j >> 3) * 9 + (i >> 3)] += d[k] * .3 + d[k + 1] * .59 + d[k + 2] * .11; } let h = ''; for (let r = 0; r < 8; r++) for (let k = 0; k < 8; k++) h += g[r * 9 + k] > g[r * 9 + k + 1] ? 1 : 0; return h; }
const loadImg = s => new Promise((a, b) => { const i = new Image(); i.onload = () => a(i); i.onerror = b; i.src = s; });
async function checkPhoto(file) {
  const raw = new TextDecoder('latin1').decode(await file.slice(0, 3e6).arrayBuffer()), ai = /trainedAlgorithmicMedia|Midjourney|DALL[-·]?E|Stable ?Diffusion|Adobe Firefly|Made with Google AI|parameters\0|ComfyUI/i.test(raw);
  const u = URL.createObjectURL(file); try { const i = await loadImg(u), k = Math.min(1, 1100 / Math.max(i.width, i.height)), c = document.createElement('canvas'); c.width = i.width * k; c.height = i.height * k; c.getContext('2d').drawImage(i, 0, 0, c.width, c.height);
    const h = await hash(i); let dup = null; for (const l of listings()) { const o = await hash(await loadImg(src3d(l))); if ([...o].filter((b, n) => b !== h[n]).length <= 6) { dup = l; break; } }
    return { photo: c.toDataURL('image/webp', .78), ai, dup, small: Math.min(i.width, i.height) < 500 }; } finally { URL.revokeObjectURL(u); }
}

/* ---------- AI ---------- */
let aiOn = null, aiState = null; const chats = {};
const health = async () => { if (location.protocol === 'file:') return aiOn = false; try { aiOn = !!(await (await fetch('/api/health')).json()).ai; } catch { aiOn = false; } return aiOn; };
const BIZ = [['Savdo do‘koni', 'Savdo'], ['Kelin liboslari / atelye', 'Salon', 'Oq'], ['Kafe yoki restoran', 'Kafe / restoran'], ['Go‘zallik saloni', 'Salon', 'Oq'], ['IT yoki onlayn xizmat', 'Ofis', '', 1], ['Ofis', 'Ofis'], ['O‘quv markazi', 'Ofis'], ['Ombor / ishlab chiqarish', 'Ombor'], ['Laboratoriya', 'Ofis']];
function aiForm(short) {
  return `<form class="box" data-f="ai">${F('Biznes turi', `<select name="biz">${BIZ.map(b => `<option value="${esc(b[0])}">${T(b[0])}</option>`).join('')}</select>`)}<div class="two">${inp('budget', 'Byudjet, mln so‘m / oy', 'type="number" step="0.1" min="0.5" value="3" required')}${inp('area', 'Hozir kerakli maydon, m²', 'type="number" min="5" value="80" required')}</div>
  <div class="two">${sel('dist', 'Tuman', DIST, '', t('Farqi yo‘q'))}${F('O‘sish rejasi', `<select name="grow"><option value="1">${T('Maydon yetadi')}</option><option value="1.5">${T('5 yilda 1,5 barobar')}</option><option value="3">${T('10 yilda 3 barobar')}</option><option value="5">${T('10 yilda 5 barobar')}</option></select>`)}</div>
  ${short ? '' : `${inp('team', 'Jamoa soni', 'type="number" min="1" value="5"')}<div>${ck('w', 'bus', t('Avtobus bekati yaqin bo‘lsin'))}${ck('w', 'food', t('Yaqinda oshxonalar bo‘lsin'))}${ck('w', 'sun', t('Tabiiy yorug‘lik muhim'))}${ck('w', 'seis', t('Seysmik mustahkamlik muhim'))}</div>${F('Qo‘shimcha savol', `<textarea name="q" placeholder="${T('Masalan: birinchi yilda chiqim qancha bo‘ladi?')}"></textarea>`)}`}<button class="btn pri">${T('Mos joyni topish')}</button></form>`;
}
function rank(c) {
  const b = BIZ.find(x => x[0] === c.biz) || BIZ[0], need_ = c.area * c.grow, w = c.w || [];
  return listings().filter(free).map(l => {
    const R = []; let s = 0, m = 0; const add = (pts, k, text) => { m += pts; s += pts * k; R.push([k >= .6, text]); };
    const kin = l.kind === b[1] ? 1 : ['Savdo', 'Salon'].includes(l.kind) && ['Savdo', 'Salon'].includes(b[1]) ? .8 : .15; add(25, kin, kin >= .6 ? t('{k} turi biznesingizga to‘g‘ri keladi', { k: t(l.kind) }) : t('{k} uchun qurilgan, moslashtirish kerak', { k: t(l.kind) }));
    add(25, l.price <= c.budget ? 1 : Math.max(0, 1 - (l.price / c.budget - 1) * 2), l.price <= c.budget ? t('Byudjetga sig‘adi: {p}', { p: fmt(l.price) }) : t('Byudjetdan {p} qimmat', { p: fmt(l.price - c.budget) }));
    const ar = l.area >= c.area ? (l.area >= need_ ? 1 : .7) : l.area / c.area * .6; add(20, ar, l.area >= need_ ? (c.grow > 1 ? t('{a} m² — o‘sish rejangizga ham yetadi', { a: l.area }) : t('{a} m² — hozirgi ehtiyojga yetadi', { a: l.area })) : l.area >= c.area ? t('{a} m² hozirga yetadi, {n} m² ga o‘sganda torlik qiladi', { a: l.area, n: Math.round(need_) }) : t('{a} m² — kerakligidan kichik', { a: l.area }));
    if (c.dist) add(12, l.district === c.dist ? 1 : .1, l.district === c.dist ? t('Siz tanlagan tumanda') : t('Boshqa tumanda: {d}', { d: t(l.district) }));
    if (b[3]) add(10, l.traffic < 50 ? 1 : .6, t('Onlayn ishga gavjum yo‘l shart emas, tinchligi muhimroq')); else if (b[1] !== 'Ombor') add(12, (l.road || 50) / 100, (l.road || 50) >= 60 ? t('Mijoz oson topadi: asosiy yo‘lga yaqin') : t('Asosiy yo‘ldan chetroqda'));
    if (b[2]) add(8, l.color === b[2] ? 1 : .2, l.color === b[2] ? t('Devorlari oq: libos va yuz rangini buzmaydi') : t('Devor rangi {c}, bo‘yash kerak bo‘lishi mumkin', { c: t(l.color) }));
    if (b[1].startsWith('Kafe')) add(10, l.amen.includes('Gaz') ? 1 : 0, l.amen.includes('Gaz') ? t('Gaz ulangan') : t('Gaz yo‘q'));
    if (w.includes('bus') && l.bus) add(8, l.bus[0] <= 300 ? 1 : .2, t('Avtobus bekati {m} m', { m: l.bus[0] })); if (w.includes('food') && l.food) add(8, l.food[0] >= 4 ? 1 : .3, t('Yaqinda {n} ta oshxona va magazin', { n: l.food[0] }));
    if (w.includes('sun')) { const h = MON.reduce((a, _, i) => a + sunHours(l.lat, l.face ?? 180, i), 0) / 12; add(8, Math.min(1, h / 7), t('Kuniga o‘rtacha {h} soat quyosh', { h: nf(h) })); } if (w.includes('seis') && l.seis) add(8, l.seis >= 8.5 ? 1 : .4, t('Seysmik ball {s}', { s: l.seis }));
    return { l, pc: Math.round(s / m * 100), R };
  }).sort((a, b) => b.pc - a.pc).slice(0, 3);
}
const ctx = extra => JSON.stringify({ katalog: listings().map(l => ({ nom: l.title, tur: l.kind, tuman: l.district, narx_mln: l.price, m2: l.area, qavat: l.floor, rang: l.color, holat: l.status, qulaylik: l.amen, isitish: l.heat, tirbandlik: l.traffic, yol: l.road, avtobus_m: l.bus?.[0], oshxona: l.food?.[0], seysmik: l.seis, reyting: +rating(l).toFixed(1), fasad_azimut: l.face })), qoidalar: Rules.brief(), ...extra });
async function stream(messages, extra, on, mode) {
  const r = await fetch('/api/ai', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(mode ? { lang, messages, mode } : { lang, messages, context: ctx(extra) }) });
  if (!r.ok) { const e = await r.json().catch(() => ({})); throw Error({ no_key: 'AI kaliti serverga ulanmagan.', rate: 'So‘rovlar ko‘payib ketdi. Bir daqiqadan keyin urinib ko‘ring.' }[e.error] || 'AI xizmati javob bermadi. Birozdan keyin qayta urinib ko‘ring.'); }
  const rd = r.body.getReader(), d = new TextDecoder(); let b = '', out = '', fail = false;
  for (;;) { const { value, done } = await rd.read(); if (done) break; b += d.decode(value, { stream: true }); let i; while ((i = b.indexOf('\n\n')) >= 0) { const j = JSON.parse(b.slice(6, i)); b = b.slice(i + 2); if (j.reset) out = ''; if (j.text) { out += j.text; on(out); } if (j.error) fail = true; } }
  if (fail || !out) throw Error('AI xizmati javob bermadi. Birozdan keyin qayta urinib ko‘ring.'); return out;
}
function chatBox(id, extra, first) {
  chats[id] = { m: first || [], extra };
  return `<div class="box"><div class="chat" id="ch-${id}">${chats[id].m.filter(x => !x.hide).map(x => `<div class="msg ${x.role === 'user' ? 'me' : ''}">${esc(x.text)}</div>`).join('')}</div><form data-f="chat" data-id="${id}" class="bar" style="margin:0"><input name="text" required aria-label="${T('Savol')}" placeholder="${T('Savolingizni yozing')}"><button class="btn pri">${T('Yuborish')}</button></form></div>`;
}
async function chatSend(id, text, hide) {
  const c = chats[id], box = $('#ch-' + id); if (c.busy) return; c.busy = true; c.m.push({ role: 'user', text, hide }); if (!hide) box.insertAdjacentHTML('beforeend', `<div class="msg me">${esc(text)}</div>`);
  const e = document.createElement('div'); e.className = 'msg'; e.textContent = t('AI o‘ylayapti…'); box.append(e); box.scrollTop = 1e6;
  try { const out = await stream(c.m, c.extra, s => { e.textContent = s; box.scrollTop = 1e6; }); c.m.push({ role: 'model', text: out }); } catch (x) { e.textContent = t(x.message === 'Failed to fetch' ? 'AI xizmati javob bermadi. Birozdan keyin qayta urinib ko‘ring.' : x.message); c.m.pop(); } c.busy = false;
}
const aiNote = () => aiOn === false ? `<p class="note w">${T('Jonli AI hozir ulanmagan: server .env fayliga GEMINI_API_KEY yozilishi kerak. Quyidagi foizlar ochiq mezonlar bo‘yicha hisoblanadi, AI javobi emas.')}</p>` : '';
async function aiView(id) {
  await health(); if (!location.hash.startsWith('#/ai')) return; const l = id && L(id);
  $('#view').innerHTML = `<div class="wrap page">${ph('AI maslahatchi', 'Biznesingiz va rejangizni ayting. Katalogdagi bo‘sh joylar foizda baholanadi va sababi yoziladi.')}${aiNote()}<div class="cols" style="margin-top:18px">${aiForm()}<div class="list" id="aiR">${l ? `<h3>${T(l.title)}</h3>${chatBox('one', { tanlangan_bino: l.title })}` : `<img src="assets/p2.webp" alt="" style="border-radius:20px;aspect-ratio:4/3;object-fit:cover;width:100%">`}</div></div></div>`;
  if (aiState) { const c = aiState; aiState = null; runAI(c); }
}
function runAI(c) {
  const r = rank(c), box = $('#aiR');
  box.innerHTML = `<h3>${T('Eng mos 3 ta joy')}</h3>${r.map(x => `<div class="rk"><div class="pc">${x.pc}%</div><div><h3>${T(x.l.title)}</h3><ul>${x.R.map(([ok, s]) => `<li class="${ok ? '' : 'no'}">${esc(s)}</li>`).join('')}</ul><a class="btn sm" href="#/joy/${esc(x.l.id)}">${T('Joyni ochish')}</a></div></div>`).join('')}${aiOn ? chatBox('rec', { sorov: c, hisob: r.map(x => ({ nom: x.l.title, foiz: x.pc })) }) : ''}`;
  if (aiOn) chatSend('rec', `Menga mos 3 ta joyni tushuntir: qaysi biri va nega, qanday xavf bor, 5-10 yillik reja uchun qaysi biri. Biznes: ${c.biz}, byudjet ${c.budget} mln, ${c.area} m2, o'sish x${c.grow}, jamoa ${c.team || '-'}. ${c.q || ''}`, true);
  if (innerWidth < 1120) box.scrollIntoView({ behavior: 'smooth' });
}

/* ---------- shartnoma ---------- */
const CT = { ijara: 'Noturar joy ijarasi', sherik: '50/50 birgalikdagi ijara', tamir: 'Ta’mir sharti bilan ijara' };
function contractView(rid) {
  if (!gate()) return;
  const r = S.reqs.find(x => x.id === rid), l = r ? L(r.lid) : null, u = S.user || {};
  S.draft = { type: r?.repair ? 'tamir' : r?.share ? 'sherik' : 'ijara', a: S.role === 'mulkdor' ? u.name : l?.owner || '', aj: S.role === 'mulkdor' ? u.jshshir || '' : '', b: S.role === 'mulkdor' ? r?.tname || '' : u.name || '', bj: S.role === 'ijarachi' ? u.jshshir || '' : '', c: '', cj: '', addr: l ? `${l.region}, ${l.district}, ${l.addr}` : '', cad: l?.cad || '', area: l?.area || '', purpose: r?.purpose || '', price: r ? r.price : l?.price || '', start: r?.start || iso(), months: r?.months || 11, payday: 5, dep: 1, rm: r?.rmonths || 1, rby: r?.repair || 'qisman', change: r?.change || '', city: 'Navoiy', date: iso(), lid: l?.id, rid: r?.id };
  const cs = S.contracts.filter(c => S.user && (!c.by || c.by === S.user.phone)), d = S.draft, i = (n, lab, a = '') => inp(n, lab, `value="${esc(d[n])}" ${a}`);
  $('#view').innerHTML = `<div class="wrap page">${ph('Shartnoma tuzish', 'Maydonlarni to‘ldiring, hujjat o‘ng tomonda o‘zi yig‘iladi. Chop etish oynasida «PDF sifatida saqlash» ham bor.')}<div class="cols"><form class="box" data-f="con">
  ${F('Shablon', `<select name="type">${Object.entries(CT).map(([k, v]) => `<option value="${k}" ${k === d.type ? 'selected' : ''}>${T(v)}</option>`).join('')}</select>`)}
  <div class="two">${i('a', 'Ijaraga beruvchi F.I.Sh.', 'required')}${i('aj', 'Uning JSHSHIRi', 'pattern="[0-9]{14}" maxlength="14" inputmode="numeric"')}</div><div class="two">${i('b', 'Ijarachi F.I.Sh.', 'required')}${i('bj', 'Ijarachi JSHSHIRi', 'pattern="[0-9]{14}" maxlength="14" inputmode="numeric"')}</div>
  <div class="two" data-for="sherik">${i('c', 'Ikkinchi ijarachi F.I.Sh.')}${i('cj', 'Uning JSHSHIRi', 'pattern="[0-9]{14}" maxlength="14" inputmode="numeric"')}</div>${i('addr', 'Bino manzili', 'required')}<div class="two">${i('cad', 'Kadastr raqami')}${i('area', 'Maydon, m²', 'type="number" min="1" required')}</div>${i('purpose', 'Foydalanish maqsadi', 'required')}
  <div class="two">${i('price', 'Oylik narx, mln so‘m', 'type="number" step="0.1" min="0.1" required')}${i('payday', 'To‘lov kuni (har oy)', 'type="number" min="1" max="28" required')}</div><div class="two">${i('start', 'Boshlanish sanasi', 'type="date" required')}${i('months', 'Muddat, oy', 'type="number" min="1" max="120" required')}</div>${i('dep', 'Garov, oylik to‘lov soni', 'type="number" min="0" max="6"')}
  <div data-for="tamir" style="display:grid;gap:12px">${F('Ta’mirni kim qiladi', `<select name="rby">${Object.entries(RN).map(([k, v]) => `<option value="${k}" ${k === d.rby ? 'selected' : ''}>${T(v)}</option>`).join('')}</select>`)}${i('rm', 'Ta’mir muddati, oy', 'type="number" min="1" max="24"')}</div>${i('change', 'Qo‘shimcha kelishuv')}
  <div class="row"><button class="btn pri" name="go" value="print">${T('Chop etish / PDF')}</button>${r && r.status === 'ok' ? `<button class="btn" name="go" value="sign">${T('Shartnomani saqlab, ijarani boshlash')}</button>` : `<button class="btn" name="go" value="save">${T('Saqlash')}</button>`}</div><p class="dim small">${T('Shablon namunaviy, imzolashdan oldin yuristga ko‘rsating. Ijara shartnomasi soliq organida ro‘yxatdan o‘tkaziladi:')} <a href="https://ijara.soliq.uz" target="_blank" rel="noopener">ijara.soliq.uz</a></p></form><div class="side"><div id="lawn"></div><div class="paper" id="paper"></div></div></div>
  ${cs.length ? `<div class="sec" style="margin-top:34px"><h3>${T('Saqlangan shartnomalar')}</h3><div class="list">${cs.map(c => `<div class="it n"><div><b>${esc(t(CT[c.type]))}</b><p class="dim small">${esc(c.a)} — ${esc(c.b)}, ${dmy(c.date)}</p></div><button class="btn sm" data-a="pcon" data-v="${c.id}">${T('Chop etish / PDF')}</button></div>`).join('')}</div></div>` : ''}</div>`;
  paper();
}
function paperHTML(d) {
  const u = (v, w = 18) => v ? `<u>${esc(v)}</u>` : '_'.repeat(w), end = d.start && d.months ? addD(addM(d.start, d.months), -1) : '', sum = d.price ? nf(Math.round(d.price * 1e6)) : '', sh = d.type === 'sherik', rp = d.type === 'tamir', rend = rp && d.start ? addM(d.start, d.rm || 1) : ''; let n = 1;
  return `<h1>NOTURAR JOYNI IJARAGA BERISH SHARTNOMASI</h1><div style="display:flex;justify-content:space-between"><span>${esc(d.city)} shahri</span><span>${d.date ? dmy(d.date) : ''}</span></div>
  <p style="margin-top:12px">Bir tomondan ${u(d.a, 30)} (JSHSHIR: ${u(d.aj)}), keyingi o‘rinlarda «Ijaraga beruvchi», ikkinchi tomondan ${u(d.b, 30)} (JSHSHIR: ${u(d.bj)})${sh ? ` hamda ${u(d.c, 30)} (JSHSHIR: ${u(d.cj)})` : ''}, keyingi o‘rinlarda «${sh ? 'Ijarachilar' : 'Ijarachi'}», ushbu shartnomani tuzdilar.</p>
  <h4>${n++}. Shartnoma predmeti</h4><p>Ijaraga beruvchi ${u(d.addr, 40)} manzilidagi, maydoni ${u(d.area, 6)} m², kadastr raqami ${u(d.cad)} bo‘lgan noturar joyni ${u(d.purpose, 24)} maqsadida vaqtincha foydalanishga beradi. Joy topshirish-qabul qilish dalolatnomasi bilan topshiriladi.</p>
  <h4>${n++}. Muddat</h4><p>Shartnoma ${d.start ? u(dmy(d.start)) : u('')} dan ${end ? u(dmy(end)) : u('')} gacha, ${u(d.months, 3)} oyga tuziladi.</p>
  <h4>${n++}. Ijara haqi</h4><p>Oylik ijara haqi ${u(sum)} so‘m. To‘lov har oyning ${u(d.payday, 3)}-sanasigacha amalga oshiriladi.${+d.dep ? ` Garov summasi ${u(d.price ? nf(Math.round(d.price * 1e6 * d.dep)) : '')} so‘m, joy zararsiz qaytarilganda to‘liq qaytariladi.` : ''} Muddat davomida ijara haqi faqat ikkala tomonning yozma roziligi bilan o‘zgartiriladi.</p>
  ${sh ? `<h4>${n++}. Birgalikda foydalanish</h4><p>Ijarachilar maydon, ijara haqi va kommunal to‘lovlarni teng (50/50) ulushda bo‘ladi. Ulardan biri chiqsa, kamida 30 kun oldin yozma ogohlantiradi.</p>` : ''}
  ${rp ? `<h4>${n++}. Ta’mir</h4><p>Joyni ${esc(RN[d.rby] || '')}. Ta’mir muddati ${rend ? u(dmy(rend)) : u('')} gacha. Shu davrda Ijaraga beruvchi joyni boshqa shaxsga bera olmaydi, Ijarachi esa shartnomani bir tomonlama bekor qila olmaydi, qonunda belgilangan hollar bundan mustasno.</p>` : ''}
  <h4>${n++}. Tomonlarning majburiyatlari</h4><p>Ijaraga beruvchi joyga mulk huquqini tasdiqlaydi, uni yaroqli holatda topshiradi va muddat davomida uchinchi shaxsga bermaydi. Ijarachi joydan maqsadli foydalanadi, kommunal to‘lovlarni o‘z vaqtida to‘laydi va joyni saqlaydi.</p>
  ${d.change ? `<h4>${n++}. Qo‘shimcha kelishuv</h4><p>${esc(d.change)}</p>` : ''}
  <h4>${n++}. Bekor qilish va nizolar</h4><p>Tomonlar shartnomani bekor qilish haqida 30 kun oldin yozma xabar beradi. Nizolar muzokara yo‘li bilan, kelishilmasa O‘zbekiston Respublikasi qonunchiligiga muvofiq sudda hal qilinadi. Shartnoma bir xil yuridik kuchga ega ${sh ? 'uch' : 'ikki'} nusxada tuzildi.</p>
  <div class="sg"><div><b>Ijaraga beruvchi</b><br><br>______________<br>${esc(d.a)}</div><div><b>${sh ? 'Ijarachilar' : 'Ijarachi'}</b><br><br>______________<br>${esc(d.b)}${sh ? `<br><br>______________<br>${esc(d.c)}` : ''}</div></div>`;
}
function paper() { const f = $('[data-f=con]'); if (!f) return; Object.assign(S.draft, Object.fromEntries(new FormData(f))); $$('[data-for]', f).forEach(e => e.style.display = e.dataset.for === S.draft.type ? 'grid' : 'none'); $('#paper').innerHTML = paperHTML(S.draft); lawNote(S.draft); }
function lawNote(d) { const l = d.lid && L(d.lid), m = l ? Rules.minRent(+d.area || 0, l.district) : 0, a = [t('Shartnomani {d} gacha ijara.soliq.uz da hisobga qo‘ying. Aks holda jarima {a}–{b} mln so‘m.', { d: dmy(addD(d.date, 3)), a: Rules.mln(5), b: Rules.mln(10) })]; if (+d.months >= 12) a.push(t('Bir yil va undan uzoq shartnoma davlat ro‘yxatidan ham o‘tkaziladi.')); if (m && d.price * 1e6 < m) a.push(t('Narx eng kam stavkadan past: soliq {m} dan hisoblanadi.', { m: som(m) })); $('#lawn').innerHTML = `<div class="note w" style="margin-bottom:14px">${a.map(x => `<p>${esc(x)}</p>`).join('')}<a href="#/qoidalar">${T('Qoidalar va jarimalar')}</a></div>`; }
function printC(d) { $('#print').innerHTML = `<div class="paper">${paperHTML(d)}</div>`; print(); }

/* ---------- kommunal ---------- */
const UT = () => [{ n: 'Elektr', code: '', bal: 64000, lim: 450000, day: 14500, th: 3 }, { n: 'Gaz', code: '', bal: 210000, lim: 300000, day: 7000, th: 3 }, { n: 'Wi-Fi', code: '', bal: 22000, lim: 150000, day: 5000, th: 5 }].map(u => ({ ...u, paid: u.lim, d: iso() }));
function tick() { if (!S.utils) return; const now = iso(); for (const u of S.utils) { const n = Math.round((day(now) - day(u.d)) / 864e5); if (n > 0) { u.bal = Math.max(0, u.bal - n * u.day); u.d = now; } const low = u.day && u.bal / u.day <= u.th; if (low && u.warn !== now) { u.warn = now; note(t(u.bal <= 0 ? '{n}: balans tugadi. Biznes to‘xtab qolmasligi uchun to‘lov qiling.' : '{n}: pul taxminan {d} kunga yetadi. Uzilib qolmasidan to‘lab qo‘ying.', { n: t(u.n), d: Math.floor(u.bal / u.day) }), 'ijarachi'); } } save('utils'); }
function utilsV() {
  if (!gate('ijarachi')) return; if (!S.utils) S.utils = UT(); tick();
  $('#view').innerHTML = `<div class="wrap page">${ph('Kommunal xizmatlar', 'Abonent raqami, qoldiq va kunlik sarf. Pul tugashiga oz qolganda bildirishnoma keladi.', `<button class="btn" data-a="perm">${T('Brauzer bildirishnomasini yoqish')}</button>`)}<div class="list">${S.utils.map((u, i) => { const d = u.day ? Math.floor(u.bal / u.day) : 99, low = d <= u.th; return `<div class="box"><div class="row" style="justify-content:space-between"><h3>${T(u.n)}</h3><b style="${low ? 'color:var(--bad)' : ''}">${T('≈ {n} kunga yetadi', { n: d })}</b></div><div class="meter ${low ? 'low' : ''}"><i style="width:${Math.min(100, u.bal / u.lim * 100)}%"></i></div><div class="meta"><span>${T('Qoldiq')}: <b>${som(u.bal)}</b></span><span>${T('To‘langan')}: ${som(u.paid)}</span><span>${T('Limit')}: ${som(u.lim)}</span></div><form data-f="util" data-i="${i}" class="two" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr));align-items:end">${inp('code', 'Abonent raqami', `value="${esc(u.code)}" inputmode="numeric"`)}${inp('bal', 'Joriy qoldiq, so‘m', `type="number" min="0" value="${u.bal}"`)}${inp('day', 'Kunlik sarf, so‘m', `type="number" min="0" value="${u.day}"`)}${inp('lim', 'Oylik limit, so‘m', `type="number" min="1" value="${u.lim}"`)}${inp('add', 'Yangi to‘lov, so‘m', 'type="number" min="0" placeholder="0"')}<button class="btn">${T('Saqlash')}</button></form></div>`; }).join('')}
  <p class="dim small">${T('Boshlang‘ich raqamlar namuna. Ta’minotchilar tizimi ulanmagani uchun qoldiqni o‘zingiz kiritasiz, kunlik sarf avtomatik ayriladi. SMS yuborish ham hali ulanmagan.')}</p>
  <div class="box"><h3>${T('Tashvish tugmasi (SOS)')}</h3><p>${T('Binoga o‘rnatiladigan qurilma. Bosilganda signal Milliy gvardiya qo‘riqlash pultiga boradi va navbatchi guruh chiqadi. Shartnoma asosida o‘rnatiladi.')}</p><label class="ck"><input type="checkbox" data-c="sos" ${DB.get('sos', false) ? 'checked' : ''}>${T('Binomda tashvish tugmasi o‘rnatilgan')}</label><p class="dim small">${T('Bu sahifa signal yubormaydi. Xavf bo‘lsa, qo‘ng‘iroq qiling:')}</p><div class="row"><a class="btn bad" href="tel:102">102 ${T('Ichki ishlar')}</a><a class="btn" href="tel:101">101 ${T('Yong‘in')}</a><a class="btn" href="tel:103">103 ${T('Tez yordam')}</a><a class="btn" href="tel:104">104 ${T('Gaz avariyasi')}</a></div></div></div></div>`;
}

/* ---------- xizmatlar, yordam, bildirishnoma ---------- */
let mf = ['', ''];
function services() {
  const a = MASTERS.filter(m => (!mf[0] || m[0] === mf[0]) && (!mf[1] || m[1] === mf[1]));
  const ap = (k, h, p, o) => `<form class="box" data-f="order" data-k="${k}"><h3>${T(h)}</h3><p class="dim">${T(p)}</p>${inp('addr', 'Bino manzili', 'required')}<div class="two">${F('Turi', `<select name="type">${opt(o)}</select>`)}${inp('ppl', 'Kunlik odam soni', 'type="number" min="1" required')}</div>${inp('phone', 'Telefon raqami', `type="tel" required value="${esc(S.user?.phone || '')}"`)}<button class="btn pri">${T('Arizani saqlash')}</button></form>`;
  $('#view').innerHTML = `<div class="wrap page">${ph('Hududiy xizmatlar', 'Binoni ishga tushirish uchun ustalar, sotuv apparati va bankomat arizalari.')}<div class="box"><div class="two" style="max-width:560px">${F('Xizmat turi', `<select data-m="0">${opt(['Wi-Fi', 'Santexnik', 'Elektrik', 'Tozalash xizmati'], mf[0], t('Barchasi'))}</select>`)}${F('Tuman', `<select data-m="1">${opt(DIST, mf[1], t('Barchasi'))}</select>`)}</div>
  <div class="tw"><table>${a.map(m => `<tr><td><b>${T(m[2])}</b></td><td>${T(m[0])}</td><td>${T(m[1])}</td><td>★ ${m[4]}</td><td>${S.user ? `<a href="tel:${m[3].replace(/\s/g, '')}">${m[3]}</a>` : `<button class="btn sm" data-a="auth">${T('Raqamni ko‘rish')}</button>`}</td></tr>`).join('') || `<tr><td>${T('Bu tumanda usta hali yo‘q. Boshqa tumanni tanlang.')}</td></tr>`}</table></div></div>
  <div class="cols" style="margin-top:12px">${ap('vending', 'Sotuv apparati (vending)', 'Binoga qahva, suv yoki shirinlik apparati qo‘yish uchun ariza.', ['Qahva', 'Suv va ichimlik', 'Shirinlik'])}${ap('bankomat', 'Bankomat', 'Bankka yuboriladigan ariza ma’lumotlarini tayyorlang.', ['Bankomat', 'To‘lov terminali'])}</div>${S.orders.length ? `<div class="sec"><h3>${T('Arizalarim')}</h3>${S.orders.map(o => `<p>${dmy(o.d)} · ${T(o.type)} · ${esc(o.addr)}</p>`).join('')}</div>` : ''}</div>`;
}
const FAQ = [['Mehmon sifatida nimani ko‘raman?', 'Barcha binolar, narxlar va 3D ko‘rik ochiq. Egasining raqami va so‘rov yuborish ro‘yxatdan o‘tgandan keyin ochiladi.'], ['Salbiy bahoni mulkdor ko‘radimi?', 'Yo‘q. Unga faqat nechta yashirin izoh borligi aytiladi. Boshqa foydalanuvchilar esa to‘liq ko‘radi.'], ['Ta’mir davrida chiqib ketsam bo‘ladimi?', 'Kelishilgan ta’mir sanasigacha ijara ikki tomonga ham qulflanadi. Sana o‘tgach tugma ochiladi.'], ['Davlat sektori belgisi nimani bildiradi?', 'Bino davlat tashkiloti yoki IT Park tomonidan belgilangan narxda beriladi. Xususiy binolarda kalit belgisi turadi.']];
async function help() { await health(); if (!location.hash.startsWith('#/yordam')) return; $('#view').innerHTML = `<div class="wrap page">${ph('Yordam', '')}<div class="cols"><div class="box faq">${FAQ.map(([q, a]) => `<details class="rev"><summary style="cursor:pointer;font-weight:600;min-height:32px">${T(q)}</summary><p class="dim">${T(a)}</p></details>`).join('')}<div class="rev"><p><a href="mailto:support@joytop.uz">support@joytop.uz</a></p><p><a href="tel:+998712004829">+998 71 200 48 29</a></p></div></div><div class="box">${aiOn ? `<h3>${T('AI bilan suhbat')}</h3>${chatBox('help', {})}` : `<p class="note w">${T('AI suhbat uchun serverni GEMINI_API_KEY bilan ishga tushiring.')}</p>`}</div></div></div>`; }
function notesV() { const a = S.notes.filter(n => n.to === 'all' || n.to === S.role); $('#view').innerHTML = `<div class="wrap page">${ph('Bildirishnomalar', '')}<div class="list">${a.map(n => `<div class="it n"><div><p style="font-weight:${n.read ? 400 : 600}">${esc(n.text)}</p><p class="dim small">${dmy(n.d)}</p></div></div>`).join('') || none('Yangilik yo‘q', 'So‘rovlar javobi va kommunal ogohlantirishlar shu yerga keladi.')}</div></div>`; a.forEach(n => n.read = true); save('notes'); top_(); }
const notFound = () => $('#view').innerHTML = `<div class="wrap page">${ph('Sahifa topilmadi', '')}<a class="btn pri" href="#/joylar">${T('Katalogga o‘tish')}</a></div>`;

/* ---------- yakunlash va baholash ---------- */
const WHY = [['Boshqa joyga ko‘chyapman', 0], ['Boshqa viloyatga ko‘chib o‘tdim', 0], ['Biznesni to‘xtatdim', 0], ['Joy yaxshi edi', 0], ['Shartnoma shartlari buzildi', 1], ['Ijara narxi kelishuvsiz oshirildi', 1], ['Joy boshqaga qimmatroq berildi', 1], ['Kommunal yoki ta’mir muammolari', 1]];
const starsI = `<fieldset class="seg" style="border:0;margin:0">${[1, 2, 3, 4, 5].map(n => `<label><input type="radio" name="stars" value="${n}" required><span>${n} ★</span></label>`).join('')}</fieldset>`;
const leaveForm = id => modal('Ijarani nega tark etyapsiz?', `<form data-f="leave" data-id="${id}"><div>${WHY.map(([w, n]) => ck('why', w, t(w))).join('')}</div><b>${T('Joy va egasiga baho')}</b>${starsI}${F('Izoh', '<textarea name="text"></textarea>')}<p class="note">${T('Salbiy sabablar mulkdorga ko‘rsatilmaydi, lekin keyingi ijarachilar ularni ko‘radi.')}</p><button class="btn pri">${T('Yakunlash')}</button></form>`);

/* ---------- amallar ---------- */
const A = {
  theme() { theme = theme === 'dark' ? 'light' : 'dark'; DB.set('theme', theme); document.documentElement.dataset.theme = theme; Journey.setNight(theme === 'dark' ? 1 : 0); top_(); },
  menu() { $('#nav').classList.toggle('open'); }, close: close_, auth(e) { $('#nav')?.classList.remove('open'); auth(e.v || 'reg', e.r || 'ijarachi'); },
  guest() { after = null; pend = null; if (S.user) { S.user = null; S.role = null; save('user', 'role'); } close_(); toast(t('Mehmon rejimi yoqildi')); if (location.hash === '#/joylar') route(); else location.hash = '#/joylar'; },
  idtest() { const u = S.user, b = u.birth || '1995-05-15', [y, m, d] = b.split('-'), i = $('[name=jshshir]'); i.value = (y < '2000' ? '3' : '5') + d + m + y.slice(2) + '0000000'; i.dispatchEvent(new Event('input', { bubbles: true })); },
  oneid() { modal('ONE ID', `<p>${T('ONE ID orqali kirish uchun loyiha egov.uz da rasmiy hamkor sifatida ro‘yxatdan o‘tishi kerak. Ulangach, shaxs va yosh avtomatik tasdiqlanadi. Hozircha SMS kod bilan kiring.')}</p><div class="row" style="margin-top:16px"><button class="btn pri" data-a="auth">${T('SMS bilan davom etish')}</button></div>`); },
  save(e) { const i = S.saved.indexOf(e.v); i < 0 ? S.saved.push(e.v) : S.saved.splice(i, 1); save('saved'); const on = i < 0; $$(`[data-a=save][data-v="${CSS.escape(e.v)}"]`).forEach(b => { if (b.classList.contains('heart')) { b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); } else b.textContent = t(on ? 'Saqlangan' : 'Saqlash'); }); toast(t(on ? 'Saqlandi' : 'Saqlanganlardan olindi')); },
  kind(e) { flt.kind = e.v; $('#kinds').innerHTML = kinds(); results(); }, reset() { const m = flt.map; flt = NF(); flt.map = m; aiF = null; catalog(); }, mapt() { flt.map = !flt.map; $('#res').innerHTML = ''; $('#mapt').textContent = t(flt.map ? 'Ro‘yxat' : 'Xarita'); results(); }, cmp: compare, lux() { flt = NF(); flt.amen = ['Lyuks']; if (location.hash === '#/joylar') catalog(); else location.hash = '#/joylar'; },
  geo() { locate(); }, pick() { close_(); if (!location.hash.startsWith('#/joylar')) location.hash = '#/joylar'; setTimeout(() => { if (!flt.map) A.mapt(); $('#cmap')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); toast(t('Xaritada turgan joyingizni bosing')); }, 350); },
  aifx(e) { const i = $('#aiq'); if (!i) return; i.value = t(e.v); aiFilter(i.value); }, unf(e) { if (e.v === 'area') flt.a0 = flt.a1 = ''; else if (e.v === 'amen') flt.amen = flt.amen.filter(x => x !== e.s); else flt[e.v] = NF()[e.v]; catalog(); },
  req(e) { need(() => reqForm(e.v, e.s, e.o), 'ijarachi'); }, queue(e) { need(() => { const q = DB.get('queue', []); if (!q.includes(e.v)) DB.set('queue', [...q, e.v]); toast(t('Joy bo‘shaganda bildirishnoma keladi')); }); },
  live(e) { const l = L(e.v); modal('Onlayn ko‘ruv', l.stream && /^https:\/\//.test(l.stream) ? `<video src="${esc(l.stream)}" controls autoplay muted playsinline style="width:100%;border-radius:14px"></video>` : `<p>${T('Egasi bu binoning kamera oqimini hali ulamagan. Yuqoridagi 3D ko‘rik suratdan qurilgan. Jonli ko‘rsatishni so‘rashingiz mumkin.')}</p><div class="row" style="margin-top:16px"><button class="btn pri" data-a="asklive" data-v="${esc(e.v)}">${T('Jonli ko‘rsatishni so‘rash')}</button></div>`); },
  asklive(e) { need(() => { note(t('«{t}» uchun jonli video ko‘rsatish so‘raldi', { t: t(L(e.v).title) }), 'mulkdor'); close_(); toast(t('So‘rov yuborildi')); }); },
  rq(e) { const r = S.reqs.find(x => x.id === e.v), by = r.status === 'new' ? 'mulkdor' : 'ijarachi'; r.status = e.s; if (e.s === 'ok' && r.offer) r.price = r.offer; r.log.push({ by, text: t(e.s === 'ok' ? 'Ha, to‘g‘ri keladi.' : 'Yo‘q, to‘g‘ri kelmaydi.') }); save('reqs'); note(t(e.s === 'ok' ? '«{t}»: kelishildi. Endi shartnoma tuzing.' : '«{t}»: taklif rad etildi.', { t: t(L(r.lid).title) }), by === 'mulkdor' ? 'ijarachi' : 'mulkdor'); route(); },
  rqc(e) { const r = S.reqs.find(x => x.id === e.v); modal('Boshqa shart bilan', `<form data-f="counter" data-id="${r.id}">${inp('price', 'Sizning narxingiz, mln so‘m', `type="number" step="0.1" min="0.1" value="${r.offer || r.price}" required`)}${F('Shart', '<textarea name="text" required></textarea>')}<button class="btn pri">${T('Yuborish')}</button></form>`); },
  leave(e) { leaveForm(e.v); }, ratet(e) { modal('Ijarachini baholash', `<form data-f="ratet" data-id="${e.v}"><p>${T('Joyni toza saqladimi, to‘lovni vaqtida qildimi?')}</p>${starsI}<button class="btn pri">${T('Saqlash')}</button></form>`); },
  newl() { need(newListing, 'mulkdor'); }, pro() { S.pro = addM(iso(), 6); save('pro'); toast(t('PRO sinov tariqasida yoqildi')); route(); },
  top(e) { modal('TOP ga qadash', `<p class="dim" style="margin-bottom:14px">${T('E’lon katalog tepasida ko‘rinadi. To‘lov tizimi ulanmagan, pul yechilmaydi.')}</p><div class="plans">${[[1, '5 500'], [3, '12 900'], [7, '19 900'], [14, '29 999']].map(([d, p]) => `<button class="btn" data-a="topd" data-v="${esc(e.v)}" data-s="${d}"><b>${T('{n} kun', { n: d })}</b><span class="small">${p} ${T('so‘m')}</span></button>`).join('')}</div>`); },
  topd(e) { patch(e.v, { topUntil: addD(iso(), +e.s) }); close_(); toast(t('E’lon TOP ga qadaldi')); route(); }, del(e) { modal('E’lonni o‘chirish', `<p>${T('E’lon va surati butunlay o‘chadi.')}</p><div class="row" style="margin-top:16px"><button class="btn bad" data-a="delok" data-v="${esc(e.v)}">${T('O‘chirish')}</button><button class="btn" data-a="close">${T('Bekor qilish')}</button></div>`); }, delok(e) { S.own = S.own.filter(l => l.id !== e.v); save('own'); close_(); route(); },
  pcon(e) { const c = S.contracts.find(x => x.id === e.v); c && printC(c); }, logout() { S.user = null; S.role = null; save('user', 'role'); after = null; toast(t('Hisobdan chiqdingiz')); if (/^(#\/)?$/.test(location.hash)) route(); else location.hash = '#/'; },
  async perm() { if (!window.Notification) return toast(t('Brauzer bildirishnomani qo‘llamaydi')); toast(t(await Notification.requestPermission() === 'granted' ? 'Bildirishnomalar yoqildi' : 'Ruxsat berilmadi')); },
};
const keep = () => { S.accounts = [...S.accounts.filter(a => a.phone !== S.user.phone), S.user]; save('user', 'role', 'accounts'); };
const enter = () => { close_(); top_(); toast(t('Xush kelibsiz, {n}', { n: S.user.name.split(' ')[0] })); const f = after; after = null; f ? f() : location.hash === panel() ? route() : location.hash = panel(); };
const SUB = {
  auth(d, f) {
    const err = m => { const e = $('#ferr'); e.hidden = false; e.textContent = t(m); }, phone = '+' + d.phone.replace(/\D/g, ''); if (phone.length < 10) return err('Telefon raqamini to‘liq kiriting.');
    if (f.dataset.mode === 'reg') { if (addM(d.birth, 216) > iso()) return err('JoyTop dan 18 yoshdan foydalanish mumkin. Ota-onangiz yoki vasiyingiz nomidan ro‘yxatdan o‘ting.'); if (S.accounts.some(a => a.phone === phone)) return err('Bu raqam ro‘yxatdan o‘tgan. Pastdagi «Kirish» ni bosing.'); pend = { name: d.name.trim(), phone, res: d.res, role: d.role, birth: d.birth }; }
    else { const u = S.accounts.find(a => a.phone === phone); if (!u) return err('Bu raqam ro‘yxatdan o‘tmagan.'); pend = { ...u, role: u.role || 'ijarachi' }; }
    modal('Telefonni tasdiqlang', `<form data-f="code"><p>${T('SMS xizmati hali ulanmagan. Sinov kodi: 4829')}</p>${inp('code', 'Kod', 'inputmode="numeric" maxlength="4" required autocomplete="one-time-code" autofocus')}<p id="ferr" class="note b" hidden></p><button class="btn pri">${T('Tasdiqlash')}</button></form>`);
  },
  code(d) { if (d.code !== '4829') { const e = $('#ferr'); e.hidden = false; e.textContent = t('Kod noto‘g‘ri.'); return; } S.user = pend; S.role = pend.role; pend = null; keep(); top_(); idOk(S.user) ? enter() : idForm(); },
  idn(d) {
    const u = S.user, err = m => { const e = $('#ferr'); e.hidden = false; e.textContent = t(m); };
    if (u.res === 'Norezident') { const p = d.pass.replace(/\s/g, '').toUpperCase(); if (!/^[A-Z0-9]{6,14}$/.test(p)) return err('Pasport raqamini to‘liq kiriting.'); u.pass = p; }
    else { const j = d.jshshir.replace(/\D/g, ''), b = jdate(j); if (j.length !== 14) return err('JSHSHIR 14 ta raqamdan iborat bo‘lishi kerak.'); if (!b || (u.birth && b !== u.birth)) return err('JSHSHIR tug‘ilgan sanangizga mos kelmadi. Raqamni qayta tekshiring.'); if (addM(b, 216) > iso()) return err('JoyTop dan 18 yoshdan foydalanish mumkin. Ota-onangiz yoki vasiyingiz nomidan ro‘yxatdan o‘ting.'); if (S.accounts.some(a => a.phone !== u.phone && a.jshshir === j && a.role === u.role && !/0{7}$/.test(j))) return err('Bu JSHSHIR boshqa hisobda ishlatilgan.'); u.jshshir = j; }
    delete u.birth; keep(); enter();
  },
  prof(d) { S.user.name = d.name.trim(); keep(); toast(t('Saqlandi')); route(); },
  req(d, f) { const l = L(f.dataset.id), r = { id: uid(), lid: l.id, purpose: d.purpose.trim(), start: d.start, months: +d.months, price: +d.price, change: d.change.trim(), repair: d.repair, rmonths: d.repair ? +d.rmonths || 1 : 0, share: !!d.share, status: 'new', log: [], ten: S.user.phone, tname: S.user.name }; r.log.push({ by: 'ijarachi', text: `${r.purpose}. ${fmt(r.price)}.${r.change ? ' ' + r.change : ''}` }); S.reqs.unshift(r); save('reqs'); note(t('«{t}» uchun yangi so‘rov: {p}, {m}', { t: t(l.title), p: r.purpose, m: fmt(r.price) }), 'mulkdor'); close_(); toast(t('So‘rov egasiga yuborildi')); location.hash = '#/ijarachi/sorovlar'; },
  counter(d, f) { const r = S.reqs.find(x => x.id === f.dataset.id), by = r.status === 'new' ? 'mulkdor' : 'ijarachi'; r.offer = +d.price; if (by === 'ijarachi') r.price = r.offer; r.status = by === 'mulkdor' ? 'counter' : 'new'; r.log.push({ by, text: `${fmt(+d.price)}. ${d.text}` }); if (d.text) r.change = [r.change, d.text].filter(Boolean).join('; '); save('reqs'); note(t('«{t}»: yangi shart keldi, {p}', { t: t(L(r.lid).title), p: fmt(+d.price) }), by === 'mulkdor' ? 'ijarachi' : 'mulkdor'); close_(); route(); },
  say(d, f) { const r = S.reqs.find(x => x.id === f.dataset.id), by = f.dataset.role; r.log.push({ by, text: d.text }); save('reqs'); note(t('Yangi xabar: {x}', { x: d.text.slice(0, 80) }), by === 'mulkdor' ? 'ijarachi' : 'mulkdor'); route(); },
  ai(d) { const c = { ...d, budget: +d.budget, area: +d.area, grow: +d.grow, w: d._all('w') }; delete c._all; if (location.hash.startsWith('#/ai')) runAI(c); else { aiState = c; location.hash = '#/ai'; } }, chat(d, f) { f.reset(); chatSend(f.dataset.id, d.text); },
  aif(d) { aiFilter(d.text); },
  async place(d) { try { const r = await (await fetch('https://nominatim.openstreetmap.org/search?' + new URLSearchParams({ format: 'json', limit: 5, countrycodes: 'uz', viewbox: '61.5,43.6,66.8,39.4', bounded: 1, q: d.q }))).json(); r.sort((a, b) => (a.addresstype === 'state') - (b.addresstype === 'state')); if (!r[0]) return toast(t('Navoiy viloyatidan bunday manzil topilmadi')); setNear(+r[0].lat, +r[0].lon); cmap.go(+r[0].lat, +r[0].lon, 14); } catch { toast(t('Manzil qidiruvi ishlamadi. Internetni tekshiring.')); } },
  newl(d) { if (!up.photo) return toast(t('Avval suratni yuklang')); if (+d.floor > +d.floors) return toast(t('Qavat binodagi qavatlardan katta bo‘lmasin')); const l = { id: 'u' + uid(), title: d.title.trim(), kind: d.kind, district: d.district, addr: d.addr, price: +d.price, area: +d.area, floor: +d.floor, floors: +d.floors, heat: [d.heat], furn: d.furn, color: d.color, style: d.style, face: +d.face, sector: d.sector, desc: d.desc, amen: d._all('amen'), stream: d.stream, cad: d.cad, status: 'Bo‘sh', since: iso(), days: 0, owner: S.user.name, phone: S.user.phone, lat: up.lat, lng: up.lng, photo: up.photo, photoFlag: up.flag || '' }; S.own.unshift(l); if (!save('own')) { S.own.shift(); return; } toast(t('E’lon joylandi')); location.hash = '#/joy/' + l.id; },
  con(d, f, btn) { paper(); const go = btn?.value || 'print', c = { ...S.draft }; if (go === 'print') return printC(c); c.id = uid(); c.by = S.user.phone; S.contracts.unshift(c); save('contracts');
    if (go === 'sign') { const r = S.reqs.find(x => x.id === c.rid), ru = c.type === 'tamir' ? addM(c.start, c.rm || 1) : null; r.status = 'signed'; S.leases.unshift({ id: uid(), lid: r.lid, start: c.start, until: addD(addM(c.start, c.months), -1), price: +c.price, purpose: c.purpose, repairUntil: ru, cid: c.id, ten: r.ten }); save('reqs', 'leases'); patch(r.lid, ru ? { status: 'Ta’mirda', repairUntil: ru, after: 'Band' } : { status: 'Band', repairUntil: null }); note(t('«{t}» bo‘yicha ijara boshlandi', { t: t(L(r.lid).title) })); note(t('Shartnomani {d} gacha ijara.soliq.uz da hisobga qo‘ying. Aks holda jarima {a}–{b} mln so‘m.', { d: dmy(addD(c.date, 3)), a: Rules.mln(5), b: Rules.mln(10) }), 'mulkdor'); toast(t('Ijara boshlandi')); location.hash = S.role === 'mulkdor' ? '#/mulkdor/ijarachilar' : '#/ijarachi/ijaralar'; } else { toast(t('Shartnoma saqlandi')); contractView(); } },
  util(d, f) { const u = S.utils[+f.dataset.i], add = +d.add || 0; Object.assign(u, { code: d.code, bal: +d.bal + add, day: +d.day, lim: +d.lim || 1, d: iso() }); u.paid += add; if (u.day && u.bal / u.day > u.th) delete u.warn; save('utils'); toast(t('Saqlandi')); utilsV(); },
  order(d, f) { S.orders.unshift({ k: f.dataset.k, type: d.type, addr: d.addr, ppl: d.ppl, phone: d.phone, d: iso() }); save('orders'); toast(t('Ariza shu qurilmada saqlandi. Bank yoki yetkazuvchiga avtomatik yuborilmaydi.')); services(); },
  leave(d, f) { const e = S.leases.find(x => x.id === f.dataset.id), why = d._all('why'); if (!why.length) return toast(t('Kamida bitta sababni belgilang')); if (e.repairUntil && left(e.repairUntil) > 0) return; e.end = iso(); S.revs.unshift({ lid: e.lid, who: S.user.name.split(' ')[0], stars: +d.stars, reasons: why, text: d.text, neg: +d.stars <= 2 || why.some(w => WHY.find(x => x[0] === w)[1]), d: iso() }); save('leases', 'revs'); patch(e.lid, { status: 'Bo‘sh', since: iso(), repairUntil: null }); if (DB.get('queue', []).includes(e.lid)) { note(t('«{t}» bo‘shadi. Birinchilardan bo‘lib so‘rov yuboring.', { t: t(L(e.lid).title) })); DB.set('queue', DB.get('queue', []).filter(x => x !== e.lid)); } note(t('«{t}»: ijara yakunlandi. Ijarachini baholang.', { t: t(L(e.lid).title) }), 'mulkdor'); close_(); toast(t('Ijara yakunlandi, baho saqlandi')); route(); },
  ratet(d, f) { S.leases.find(x => x.id === f.dataset.id).tr = +d.stars; save('leases'); close_(); route(); },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) { if (b.tagName === 'BUTTON') e.preventDefault(); A[b.dataset.a]?.({ ...b.dataset }); } else if (!e.target.closest('#top')) $('#nav')?.classList.remove('open'); if (e.target === $('#dlg') && !locked) close_(); if (e.target.closest('#dlg a[href^="#/"]')) close_(); });
document.addEventListener('submit', e => { const f = e.target, h = SUB[f.dataset.f]; if (!h) return; e.preventDefault(); h(fd(f), f, e.submitter); });
document.addEventListener('input', e => { const x = e.target; if (x.name === 'jshshir' && $('#d14')) { x.value = x.value.replace(/\D/g, '').slice(0, 14); $$('#d14 i').forEach((i, n) => i.classList.toggle('on', n < x.value.length)); } if (x.id === 'q') { flt.q = x.value; results(); } else if (x.dataset.k && x.type !== 'checkbox') { flt[x.dataset.k] = x.type === 'range' ? +x.value : x.value; if (x.dataset.k === 'sort' && x.value === 'near' && !flt.near) A.geo(); results(); } else if (x.closest('[data-f=con]')) paper(); });
document.addEventListener('change', async e => {
  const x = e.target;
  if (x.id === 'lang') { lang = x.value; DB.set('lang', lang); document.documentElement.lang = lang; foot(); route(); }
  else if (x.dataset.c === 'amen') { flt.amen = $$('[data-c=amen]:checked').map(i => i.value); results(); } else if (x.dataset.c === 'cmp') { const i = S.cmp.indexOf(x.value); if (i < 0) { if (S.cmp.length > 2) { x.checked = false; return toast(t('Bir vaqtda 3 tagacha joy solishtiriladi')); } S.cmp.push(x.value); } else S.cmp.splice(i, 1); const n = $('#cmpn'); if (n) n.textContent = S.cmp.length; }
  else if (x.dataset.c === 'sos') DB.set('sos', x.checked); else if (x.id === 'rsel') $('#rbox').hidden = !x.value; else if (x.dataset.st) { patch(x.dataset.st, x.value === 'Ta’mirda' ? { status: x.value, repairUntil: addD(iso(), 30), after: 'Bo‘sh' } : { status: x.value, repairUntil: null, ...(x.value === 'Bo‘sh' ? { since: iso() } : {}) }); toast(t('Holat yangilandi')); } else if (x.dataset.m) { mf[+x.dataset.m] = x.value; services(); }
  else if (x.id === 'pfile' && x.files[0]) { const p = $('#pprev'); p.textContent = t('Surat tekshirilmoqda…'); try { const r = await checkPhoto(x.files[0]); if (r.dup) { up.photo = null; x.value = ''; p.innerHTML = `<p class="note b">${T('Bu surat «{t}» e’lonida ishlatilgan. O‘z binongiz suratini yuklang.', { t: t(r.dup.title) })}</p>`; return; } up.photo = r.photo; up.flag = r.ai ? 'Suratda sun’iy intellekt yaratgani haqida belgi topildi. Joyni borib ko‘ring.' : ''; p.innerHTML = `<img src="${r.photo}" alt="" style="border-radius:14px;margin-bottom:10px"><p class="note ${r.ai ? 'b' : ''}">${T(r.ai ? 'Suratda sun’iy intellekt yaratgani haqida belgi topildi. E’londa ogohlantirish chiqadi.' : r.small ? 'Surat kichik. Kattaroq surat 3D ko‘rikda tiniqroq chiqadi.' : 'Sun’iy intellekt belgisi va takror topilmadi. Bu to‘liq kafolat emas.')}</p>`; } catch { p.textContent = t('Surat ochilmadi. JPG yoki PNG yuklang.'); } }
});
if (matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) { document.addEventListener('pointermove', e => { const c = e.target.closest?.('[data-tilt]'); if (tiltC && tiltC !== c) { tiltC.style.removeProperty('--rx'); tiltC.style.removeProperty('--ry'); } tiltC = c; if (!c) return; const r = c.getBoundingClientRect(); c.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 9 + 'deg'); c.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * 7 + 'deg'); }, { passive: true }); } var tiltC = null;

/* ---------- yo'naltirish ---------- */
let lastH = null;
function route() {
  const [p, a] = location.hash.replace(/^#\//, '').split('/').map(decodeURIComponent); if (tour) { tour.on = 0; tour = null; } const same = lastH === location.hash; lastH = location.hash;
  if (p) Journey.unmount(); if (location.hash && !location.hash.startsWith('#/')) return;
  const R = { '': home, joylar: catalog, joy: () => detail(a), ai: () => aiView(a), shartnoma: () => contractView(a), kommunal: utilsV, qoidalar: () => Rules.view(a), xizmatlar: services, yordam: help, bildirishnoma: notesV, ijarachi: () => tenant(a), mulkdor: () => ownerV(a), yangi: newForm, rol: () => location.replace(a === 'mulkdor' ? '#/mulkdor' : '#/joylar') };
  (R[p || ''] || notFound)(); top_(); foot(); document.body.classList.toggle('home', !p); if (S.user && !idOk(S.user) && !$('#dlg').open) idForm(); if (!same) scrollTo(0, 0);
  const io = new IntersectionObserver(es => es.forEach(x => x.isIntersecting && (x.target.classList.add('in'), io.unobserve(x.target))), { threshold: .12 }); $$('.rv').forEach(e => io.observe(e));
}
document.documentElement.dataset.theme = theme; document.documentElement.lang = lang; addEventListener('hashchange', () => { // sahifalar orasida silliq o'tish
  if (!document.startViewTransition || document.hidden || location.hash && !location.hash.startsWith('#/') || matchMedia('(prefers-reduced-motion: reduce)').matches) return route();
  const x = document.startViewTransition(route); x.ready.catch(() => {}); x.finished.catch(() => {});
}); foot(); tick(); route(); health();
