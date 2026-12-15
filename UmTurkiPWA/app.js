'use strict';
const SHOP_WA = '966535070907';
const SUPA = 'https://zwzquykdodfesidfvknx.supabase.co';
const KEY = 'sb_publishable_a3TgAM8OObiWgHsCwfXUbw_5FaJ-QT_';
const CATS = [
  ['SAUDI', 'الأكلات السعودية والخليجية', '🍚'], ['MAIN', 'الأطباق الرئيسية', '🍗'],
  ['SOUP', 'الشوربات', '🍲'], ['SALAD', 'السلطات والمقبلات', '🥗'],
  ['DESSERT', 'الحلويات', '🍰'], ['PASTRY', 'المعجنات والمخبوزات', '🥐'],
  ['DRINK', 'العصائر والمشروبات', '🍹'], ['FAST', 'الأكلات السريعة', '🍝']
];
const catLabel = k => (CATS.find(c => c[0] === k) || CATS[0])[1];

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtPrice = p => Number.isInteger(p) ? String(p) : p.toFixed(2);
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

function norm(r) {
  return {
    id: +r.id, title: r.title || '', emoji: r.emoji || '🍲', category: r.category || 'SAUDI',
    prepMin: r.prep_min ?? 0, cookMin: r.cook_min ?? 0, servings: r.servings ?? 4,
    difficulty: r.difficulty || 'سهل', views: r.views ?? 0, featured: !!r.featured,
    description: r.description || '', ingredients: r.ingredients || [], steps: r.steps || [],
    tip: r.tip || '', imageUrl: r.image_url || null, price: r.price ?? null
  };
}
const total = r => r.prepMin + r.cookMin;

const S = { recipes: [], favs: new Set(load('favs', [])), cart: load('cart', {}), form: { name: '', phone: '', note: '', err: '' }, q: '', cat: null };
const byId = id => S.recipes.find(r => r.id === id);
const cartCount = () => Object.values(S.cart).reduce((a, b) => a + b, 0);

function toast(t) {
  const el = $('#toast'); el.textContent = t; el.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(() => el.hidden = true, 1600);
}
function toggleFav(id) {
  S.favs.has(id) ? S.favs.delete(id) : S.favs.add(id);
  save('favs', [...S.favs]);
}
function setQty(id, q) {
  if (q <= 0) delete S.cart[id]; else S.cart[id] = Math.min(q, 50);
  save('cart', S.cart);
}

/* ---------- data ---------- */
async function boot() {
  const cached = load('recipes_cache', null);
  if (cached && cached.length) S.recipes = cached.map(norm);
  else {
    try { S.recipes = (await (await fetch('recipes.json')).json()).map(norm); } catch {}
  }
  render();
  setTimeout(() => $('#splash').classList.add('hide'), 1400);
  refresh();
}
async function refresh() {
  try {
    const c = new AbortController(); const t = setTimeout(() => c.abort(), 10000);
    const res = await fetch(`${SUPA}/rest/v1/recipes?select=*&order=id.asc`, { headers: { apikey: KEY }, signal: c.signal });
    clearTimeout(t);
    if (!res.ok) return;
    const list = await res.json();
    if (Array.isArray(list) && list.length) { S.recipes = list.map(norm); save('recipes_cache', list); render(true); }
  } catch {}
}

/* ---------- views ---------- */
function img(r, size) {
  const im = r.imageUrl ? `<img src="${esc(r.imageUrl)}" alt="" loading="lazy" onload="this.classList.add('ok')" onerror="this.remove()">` : '';
  return `<span>${esc(r.emoji)}</span>${im}`;
}
const favBtn = id => `<button class="fav ${S.favs.has(id) ? 'on' : ''}" data-fav="${id}" aria-label="مفضلة">${S.favs.has(id) ? '♥' : '♡'}</button>`;
function rowCard(r) {
  let meta = `⏱ ${total(r)} دقيقة  •  ${esc(r.difficulty)}`;
  if (r.price != null) meta += `  •  ${fmtPrice(r.price)} ر.س`;
  return `<a class="row" href="#/r/${r.id}"><div class="img">${img(r)}</div><div class="b"><b>${esc(r.title)}</b><p>${esc(r.description)}</p><small>${meta}</small></div>${favBtn(r.id)}</a>`;
}
const smallCard = r => `<a class="card" href="#/r/${r.id}"><div class="img">${img(r)}</div><div class="t"><b>${esc(r.title)}</b><small>⏱ ${total(r)} د</small></div></a>`;
const empty = (e, t) => `<div class="empty"><i>${e}</i><p>${esc(t)}</p></div>`;
const listOf = (arr, emptyText) => arr.length ? `<div class="list">${arr.map(rowCard).join('')}</div>` : empty('🍽️', emptyText);

function home() {
  const rs = S.recipes;
  const day = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 864e5);
  const today = rs.length ? rs[day % rs.length] : null;
  const strip = (t, a) => a.length ? `<h2 class="sec">${t}</h2><div class="hscroll">${a.map(smallCard).join('')}</div>` : '';
  return `<a class="search" href="#/search">🔍 <span>ابحث عن وصفة أو مكوّن...</span></a>
  ${today ? `<a class="hero" href="#/r/${today.id}"><div class="img" style="width:100%;height:100%;--es:96px">${img(today)}</div><div class="cap"><small>وصفة اليوم</small><b>${esc(today.title)}</b></div></a>` : ''}
  <h2 class="sec">التصنيفات</h2>
  <div class="cats">${CATS.map(c => `<a class="cat" href="#/cat/${c[0]}"><i>${c[2]}</i>${esc(c[1])}</a>`).join('')}</div>
  ${strip('أحدث الوصفات', [...rs].sort((a, b) => b.id - a.id).slice(0, 8))}
  ${strip('الأكثر مشاهدة', [...rs].sort((a, b) => b.views - a.views).slice(0, 8))}
  ${strip('وصفات مميزة', rs.filter(r => r.featured))}`;
}
function categories() {
  return `<div class="grid">${CATS.map(c => `<a class="gcat" href="#/cat/${c[0]}"><i>${c[2]}</i><b>${esc(c[1])}</b><small>${S.recipes.filter(r => r.category === c[0]).length} وصفات</small></a>`).join('')}</div>`;
}
function searchView() {
  return `<div style="padding:8px 16px"><input id="q" class="field big" placeholder="ابحث باسم الوصفة أو المكونات" value="${esc(S.q)}" autocomplete="off"></div>
  <div class="chips" id="chips"></div><div id="results"></div>`;
}
function searchResults() {
  const t = S.q.trim();
  const res = S.recipes.filter(r => (!S.cat || r.category === S.cat) && (!t || r.title.includes(t) || r.ingredients.some(i => i.includes(t))));
  $('#chips').innerHTML = `<button class="chip ${!S.cat ? 'on' : ''}" data-chip="">الكل</button>` +
    CATS.map(c => `<button class="chip ${S.cat === c[0] ? 'on' : ''}" data-chip="${c[0]}">${c[2]} ${esc(c[1])}</button>`).join('');
  $('#results').innerHTML = res.length ? `<div class="list">${res.map(rowCard).join('')}</div>` : empty('🔍', 'لا توجد نتائج مطابقة لبحثك');
}
function about() {
  return `<div class="about"><img src="icons/logo.png" alt="">
  <h1>طبخ أم تركي</h1><div style="color:var(--gold)">مطبخ البيت الأصيل</div>
  <p>تطبيق يجمع وصفات البيت من الأكلات السعودية والخليجية والأطباق الشعبية والحلويات والمعجنات، بخطوات واضحة ونصائح من مطبخ أم تركي.</p>
  <h2 style="margin:12px 0 0;color:var(--brown)">للتواصل</h2>
  <a class="wa" href="https://wa.me/${SHOP_WA}" target="_blank" rel="noopener"><i>✆</i><span>واتساب: ${SHOP_WA}</span></a>
  <div id="installBox"></div>
  <small style="color:var(--brown)">الإصدار 1.0</small></div>`;
}
function detail(id) {
  const r = byId(id);
  if (!r) return empty('🍽️', 'الوصفة غير موجودة');
  return `<div class="img dimg">${img(r)}</div><div class="dbody">
  <h1>${esc(r.title)}</h1><div>${esc(r.description)}</div>
  ${r.price != null ? `<div class="price">السعر: ${fmtPrice(r.price)} ر.س</div>` : ''}
  <div class="info"><div><b>${r.prepMin} د</b><small>التحضير</small></div><div><b>${r.cookMin} د</b><small>الطبخ</small></div><div><b>${r.servings}</b><small>الأشخاص</small></div><div><b>${esc(r.difficulty)}</b><small>الصعوبة</small></div></div>
  <div class="acts"><button class="btn" data-fav="${r.id}">${S.favs.has(r.id) ? '♥ في المفضلة' : '♡ للمفضلة'}</button>
  <button class="btn" data-share="${r.id}">⤴ مشاركة</button><button class="btn" data-copy="${r.id}">⧉ نسخ</button></div>
  <button class="btn gold" data-add="${r.id}">🛒 أضف إلى السلة</button>
  <h2>المكونات</h2><ul>${r.ingredients.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
  <h2>طريقة التحضير</h2>${r.steps.map((s, i) => `<div class="step"><i>${i + 1}</i><div>${esc(s)}</div></div>`).join('')}
  ${r.tip ? `<div class="tip"><b>💡 نصيحة أم تركي</b>${esc(r.tip)}</div>` : ''}</div>`;
}

/* ---------- router ---------- */
function route() {
  const h = location.hash.replace(/^#/, '') || '/';
  const p = h.split('/').filter(Boolean);
  const [a, b] = p;
  if (!a) return { tab: 'home', html: home(), home: true };
  if (a === 'recipes') return { tab: 'recipes', title: 'جميع الوصفات', html: listOf(S.recipes, 'لا توجد وصفات') };
  if (a === 'categories') return { tab: 'categories', title: 'التصنيفات', html: categories() };
  if (a === 'favs') return { tab: 'favs', title: 'المفضلة', html: listOf(S.recipes.filter(r => S.favs.has(r.id)), 'لم تضف أي وصفة إلى المفضلة بعد') };
  if (a === 'about') return { tab: 'about', title: 'عن أم تركي', html: about() };
  if (a === 'search') return { title: 'البحث', back: true, html: searchView(), after: searchResults };
  if (a === 'cat') return { tab: 'categories', title: catLabel(b), back: true, html: listOf(S.recipes.filter(r => r.category === b), 'لا توجد وصفات هنا') };
  if (a === 'r') return { title: byId(+b)?.title || 'وصفة', back: true, html: detail(+b), bar: true };
  return { tab: 'home', html: home(), home: true };
}
let lastHash = null;
function render(keepScroll) {
  const r = route();
  const cart = `<button class="ibtn" data-cart aria-label="السلة">🛒${cartCount() ? `<span class="badge">${cartCount()}</span>` : ''}</button>`;
  $('#top').innerHTML = r.home
    ? `<div class="brand"><img src="icons/logo.png" alt=""><div><b>طبخ أم تركي</b><small>أهلاً بك في مطبخ أم تركي</small></div></div>${cart}`
    : `${r.back ? '<button class="ibtn" data-back aria-label="رجوع">➜</button>' : ''}<div class="ttl">${esc(r.title)}</div>${cart}`;
  const y = window.scrollY;
  $('#view').innerHTML = r.html;
  if (r.after) r.after();
  document.querySelectorAll('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.tab === r.tab));
  if (!keepScroll || lastHash !== location.hash) window.scrollTo(0, 0); else window.scrollTo(0, y);
  lastHash = location.hash;
  if (r.after === searchResults && !keepScroll && !S.q) {}
  if (location.hash.startsWith('#/about')) renderInstall();
}
window.addEventListener('hashchange', () => { closeSheet(); render(); });

/* ---------- cart sheet ---------- */
function cartLines() {
  return Object.entries(S.cart).map(([id, q]) => [byId(+id), q]).filter(x => x[0]).sort((a, b) => a[0].id - b[0].id);
}
function cartTotal(ls) {
  return ls.length && ls.every(x => x[0].price != null) ? ls.reduce((s, [r, q]) => s + r.price * q, 0) : null;
}
function openSheet() { drawSheet(); $('#sheet').hidden = false; document.body.classList.add('sheet-open'); }
function closeSheet() { $('#sheet').hidden = true; document.body.classList.remove('sheet-open'); }
function drawSheet() {
  const ls = cartLines(), t = cartTotal(ls);
  const head = `<div class="phead"><span>سلة الطلبات</span><button class="ibtn" data-close aria-label="إغلاق">✕</button></div>`;
  if (!ls.length) { $('#sheet').innerHTML = `<div class="panel">${head}${empty('🛒', 'السلة فارغة')}</div>`; return; }
  $('#sheet').innerHTML = `<div class="panel">${head}
  ${ls.map(([r, q]) => `<div class="crow"><div class="img">${img(r)}</div><div class="b"><b>${esc(r.title)}</b>${r.price != null ? `<small>${fmtPrice(r.price)} ر.س</small>` : ''}</div>
  <div class="qty"><button data-q="${r.id}:${q - 1}">−</button><b>${q}</b><button data-q="${r.id}:${q + 1}">+</button><button data-q="${r.id}:0" style="color:#d92d20">🗑</button></div></div>`).join('')}
  <div class="total">${t != null ? `الإجمالي: ${fmtPrice(t)} ر.س` : 'سيتم تأكيد السعر معك عند التواصل'}</div>
  <h3 style="color:var(--brown);margin:8px 0">بيانات الطلب</h3>
  <div class="form"><input class="field" id="fName" placeholder="الاسم" value="${esc(S.form.name)}" autocomplete="name">
  <input class="field" id="fPhone" type="tel" inputmode="tel" placeholder="رقم الجوال" value="${esc(S.form.phone)}" autocomplete="tel">
  <textarea class="field" id="fNote" rows="2" placeholder="ملاحظات (اختياري)">${esc(S.form.note)}</textarea>
  <div class="err">${esc(S.form.err)}</div>
  <button class="btn wa" data-send>إرسال الطلب عبر واتساب</button></div></div>`;
}
const normDigits = s => s.replace(/[\u0660-\u0669]/g, d => d.charCodeAt(0) - 0x660).replace(/[\u06F0-\u06F9]/g, d => d.charCodeAt(0) - 0x6F0);
function sendOrder() {
  const n = S.form.name.trim();
  const p = normDigits(S.form.phone).replace(/[\s-]/g, '');
  const nt = S.form.note.trim();
  if (n.length < 2) { S.form.err = 'اكتب اسمك'; return drawSheet(); }
  if (!/^(\+|00)?[0-9]{9,15}$/.test(p)) { S.form.err = 'اكتب رقم جوال صحيحاً'; return drawSheet(); }
  S.form.err = '';
  const ls = cartLines(), t = cartTotal(ls);
  let text = `طلب جديد - طبخ أم تركي\nالاسم: ${n}\nالجوال: ${p}\nالطلبات:\n`;
  for (const [r, q] of ls) text += `- ${r.title} × ${q}${r.price != null ? ` (${fmtPrice(r.price * q)} ر.س)` : ''}\n`;
  if (t != null) text += `الإجمالي: ${fmtPrice(t)} ر.س\n`;
  if (nt) text += `ملاحظات: ${nt}\n`;
  const url = `https://wa.me/${SHOP_WA}?text=${encodeURIComponent(text.trim())}`;
  S.cart = {}; save('cart', S.cart); S.form.note = '';
  closeSheet(); render(true);
  location.href = url;
}

/* ---------- share / copy ---------- */
function shareText(r) {
  return `${r.title} - طبخ أم تركي\n\nالمكونات:\n${r.ingredients.map(i => '• ' + i).join('\n')}\n\nطريقة التحضير:\n${r.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\nنصيحة: ${r.tip}`;
}
async function copy(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch {
    const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch {} a.remove(); return ok;
  }
}

/* ---------- events ---------- */
document.addEventListener('click', async e => {
  const t = e.target.closest('[data-fav],[data-cart],[data-back],[data-close],[data-add],[data-share],[data-copy],[data-q],[data-send],[data-chip],[data-install]');
  if (!t) { if (e.target.id === 'sheet') closeSheet(); return; }
  const d = t.dataset;
  if ('fav' in d) { e.preventDefault(); e.stopPropagation(); toggleFav(+d.fav); render(true); }
  else if ('cart' in d) openSheet();
  else if ('back' in d) { history.length > 1 ? history.back() : (location.hash = '#/'); }
  else if ('close' in d) closeSheet();
  else if ('add' in d) { setQty(+d.add, (S.cart[d.add] || 0) + 1); render(true); toast('تمت الإضافة إلى السلة'); }
  else if ('copy' in d) { const r = byId(+d.copy); toast(await copy(r.ingredients.map(i => '• ' + i).join('\n')) ? 'تم نسخ المكونات' : 'تعذر النسخ'); }
  else if ('share' in d) {
    const r = byId(+d.share), text = shareText(r);
    if (navigator.share) { try { await navigator.share({ title: r.title, text }); } catch {} }
    else toast(await copy(text) ? 'تم نسخ الوصفة' : 'تعذرت المشاركة');
  }
  else if ('q' in d) { const [id, q] = d.q.split(':'); setQty(+id, +q); drawSheet(); render(true); }
  else if ('send' in d) sendOrder();
  else if ('chip' in d) { S.cat = d.chip || null; searchResults(); }
  else if ('install' in d) installApp();
});
document.addEventListener('input', e => {
  if (e.target.id === 'q') { S.q = e.target.value; searchResults(); }
  else if (e.target.id === 'fName') S.form.name = e.target.value;
  else if (e.target.id === 'fPhone') S.form.phone = e.target.value;
  else if (e.target.id === 'fNote') S.form.note = e.target.value;
});

/* ---------- install ---------- */
let deferred = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; renderInstall(); });
window.addEventListener('appinstalled', () => { deferred = null; renderInstall(); });
const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone;
function renderInstall() {
  const box = $('#installBox'); if (!box) return;
  if (standalone()) { box.innerHTML = ''; return; }
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  box.innerHTML = deferred
    ? `<button class="btn gold" data-install style="width:100%;max-width:360px">⬇ تثبيت التطبيق على جهازك</button>`
    : ios ? `<div class="install">لتثبيت التطبيق على الآيفون: اضغط زر المشاركة ⤴ في سفاري ثم «إضافة إلى الشاشة الرئيسية».</div>` : '';
}
async function installApp() { if (!deferred) return; deferred.prompt(); await deferred.userChoice; deferred = null; renderInstall(); }

/* ---------- start ---------- */
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
boot();
