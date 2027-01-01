const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const CODES = ['es','en','pt','fr','de'];
const LANGS = ['Español','English','Português','Français','Deutsch'];
let L = 0, cat = null, group = -1, query = '';
try { const s = CODES.indexOf(localStorage.getItem('r420_lang')); if (s >= 0) L = s;
      else if (!/bot|crawl|spider|lighthouse|facebookexternalhit|whatsapp/i.test(navigator.userAgent)) { const n = CODES.indexOf((navigator.language||'es').slice(0,2)); if (n >= 0) L = n; } } catch(e){}
const t = k => T[CODES[L]][k];
const tx = v => Array.isArray(v) ? (v[L] || v[1] || v[0]) : (v || '');   // sin traducción: inglés, luego español
const clp = n => '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ico = n => `<span class="ico" style="--i:var(--i-${n})" aria-hidden="true"></span>`;
const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const esName = i => Array.isArray(i.n) ? i.n[0] : i.n;
const dishPhoto = i => PHOTOS[esName(i) + '|' + i.p[0]] || PHOTOS[esName(i)];
const photo = (i, icon, label) => `<div class="photo">${dishPhoto(i) ? `<img src="${dishPhoto(i)}" alt="${esc(tx(i.n))}">` : ico(icon) + (label ? `<em>${t('photo')}</em>` : '')}</div>`;
const count = c => c.groups.reduce((a,g) => a + g.items.length, 0);

function priceHTML(item, cols){
  if (!cols) return `<span class="price">${clp(item.p[0])}</span>`;
  return `<span class="prices">${item.p.map((p,k) => `<span><small>${tx(cols[k])}</small>${clp(p)}</span>`).join('')}</span>`;
}
function dishHTML(c, g, item, key){
  const cols = g.cols || c.cols;
  return `<button class="dish" data-dish="${key}">${photo(item, c.icon, true)}<span class="dbody">
   <span class="drow"><span class="dname">${esc(tx(item.n))}</span>${cols ? '' : priceHTML(item)}</span>
   ${cols ? priceHTML(item, cols) : ''}
   ${item.d ? `<span class="desc">${tx(item.d)}</span>` : ''}
   ${item.x ? `<span class="extra">${tx(item.x)}</span>` : ''}</span></button>`;
}
/* Cartas con ingredientes: tarjetas grandes. Listas de bebidas: tarjetas compactas. */
function gridHTML(c, ci, g, gi, items){
  const rich = items.some(([i]) => i.d) && !(c.id === 'especiales' || c.id === 'vinos');
  return `<div class="grid${rich ? '' : ' compact'}">${items.map(([i,k]) => dishHTML(c, g, i, `${ci}.${gi}.${k}`)).join('')}</div>`;
}

function renderRail(){
  const sel = !query && cat !== null;
  $('#cartabar').classList.toggle('mini', sel);
  $('#rail').classList.toggle('mini', sel);
  $('#back').hidden = !sel;
  $('#back').setAttribute('aria-label', t('back'));
  $('#q').placeholder = t(sel && innerWidth < 520 ? 'search_short' : 'search');
  $('#rail').innerHTML = MENU.map((c,i) => `<button class="cat" role="tab" data-cat="${i}" aria-selected="${!query && cat === i}">${ico(c.icon)}<span><b>${tx(c.name)}</b><small>${count(c)} ${t(count(c) > 1 ? 'items' : 'item')}</small></span></button>`).join('');
}
function renderPanel(){
  const box = $('#panel');
  if (query) {
    const q = norm(query); let html = '';
    MENU.forEach((c,ci) => c.groups.forEach((g,gi) => {
      const hits = g.items.map((i,k) => [i,k]).filter(([i]) => norm([esName(i), tx(i.n), tx(i.d), tx(g.name)].join(' ')).includes(q));
      if (hits.length) html += `<h4 class="gname">${tx(c.name)}${g.name ? ' / ' + tx(g.name) : ''}</h4>` + gridHTML(c, ci, g, gi, hits);
    }));
    box.innerHTML = `<div class="panel pine"><div class="phead"><h3 class="block-face">${t('results')}</h3></div>${html || `<p class="empty">${t('noresult')}</p>`}</div>`;
    return;
  }
  if (cat === null) { box.innerHTML = ''; return; }
  const c = MENU[cat];
  const chips = c.groups.length > 1 ? `<div class="chips">${[-1, ...c.groups.keys()].map(k => `<button data-group="${k}" aria-pressed="${group === k}"><span>${k < 0 ? t('all') : tx(c.groups[k].name)}</span></button>`).join('')}</div>` : '';
  const body = c.groups.map((g,gi) => (group >= 0 && group !== gi) ? '' :
    (g.name ? `<h4 class="gname">${tx(g.name)}</h4>` : '') + gridHTML(c, cat, g, gi, g.items.map((i,k) => [i,k]))).join('');
  box.innerHTML = `<div class="panel ${c.theme}" role="tabpanel"><div class="phead"><div><h3 class="${c.face}-face">${tx(c.name)}</h3>${c.note ? `<p>${tx(c.note)}</p>` : ''}</div>${ico(c.icon)}</div>${chips}${body}</div>`;
}
function renderPosts(){
  $('#posts').innerHTML = POSTS.map((p,i) => `<button class="post" data-post="${i}"><div class="photo">${ico(p.ic || p.icon)}</div><span class="dbody">
   <span class="tag">${t('example')}</span><time>${new Date(p.date+'T12:00').toLocaleDateString(CODES[L],{day:'numeric',month:'long'})}</time>
   <h4>${tx(p.t)}</h4><span class="more">${t('read')}</span></span></button>`).join('');
}
function renderReviews(){
  const g = CONFIG.google, link = (href, key, alt) => `<a class="btn${alt ? ' alt' : ''}" href="${href}" target="_blank" rel="noopener">${t(key)}</a>`;
  const num = g.rating.toLocaleString(CODES[L], {minimumFractionDigits:1});
  const date = new Date(g.date+'T12:00').toLocaleDateString(CODES[L], {day:'numeric', month:'long', year:'numeric'});
  $('#reviews').innerHTML = `<article class="rcard"><h3>Google</h3>
     <div class="score"><b>${num}</b><span class="stars" role="img" aria-label="${num} / 5"><i style="width:${g.rating * 20}%"></i></span></div>
     <p>${t('rev_count')(g.count, date)}</p><div class="cta">${link(g.url,'rev_read')}${link(g.write,'rev_write',true)}</div></article>`;
}
function renderHours(){
  const now = new Date().getDay();
  const h = (map, d) => CONFIG.openDays.includes(d) ? (map[d] || t('tbc')) : t('closed');
  $('#hours').innerHTML = `<li class="head"><span></span><span>${t('h_local')}</span><span>${t('h_kitchen')}</span></li>`
    + [1,2,3,4,5,6,0].map(d => `<li class="${d === now ? 'now' : ''}"><span>${t('days')[d]}</span><span>${h(CONFIG.hoursLocal, d)}</span><span>${h(CONFIG.hoursKitchen, d)}</span></li>`).join('');
  const on = CONFIG.openDays.includes(now);
  $('#today').textContent = on ? t('today_open').replace('{a}', CONFIG.hoursLocal[now].split(' – ')[0]).replace('{b}', CONFIG.hoursLocal[now].split(' – ')[1]) : t('today_closed');
  $('#dot').classList.toggle('on', on);
}
const piece = (url, name) => `<div class="torn">${url ? `<img src="${url}" alt="${esc(name)}">` : ico('citrus') + `<em>${t('photo')}</em>`}</div>`;
function renderHome(){
  $('#trio').innerHTML = LOCAL.map(x => `<figure>${piece(x.photo, tx(x.t))}<figcaption><h3>${tx(x.t)}</h3><p>${tx(x.d)}</p></figcaption></figure>`).join('');
  $('#friends').innerHTML = FRIENDS.map(x => `<figure>${piece(x.photo, tx(x.name))}<figcaption><h3>${tx(x.name)}</h3><p>${tx(x.text)}</p></figcaption></figure>`).join('');
  const row = (k, v) => `<div><b>${t(k)}</b>${v}</div>`;
  $('#contactbox').innerHTML = row('email', CONFIG.email ? `<a href="mailto:${CONFIG.email}">${esc(CONFIG.email)}</a>` : t('tbc'))
    + row('phone', CONFIG.phone ? `<a href="tel:${CONFIG.phone.replace(/ /g,'')}">${esc(CONFIG.phone)}</a>` : t('tbc'))
    + `<div><b>Instagram</b><a href="${CONFIG.instagram}" target="_blank" rel="noopener">@420restobar</a></div>`;
}
function openEvent(){
  const m = $('#modal');
  openModal(`<div class="mbody" style="padding-top:34px"><h3>${t('ev_title')}</h3><p class="preview"><b>${t('ev_note')}</b></p>
   <form class="form" id="eform">
    <label>${t('ev_date')}<input type="date" name="d" required></label>
    <label>${t('ev_people')}<input type="number" name="p" min="1" value="10"></label>
    <label class="full">${t('ev_type')}<input name="k"></label>
    <label class="full">${t('ev_desc')}<textarea name="c" rows="4"></textarea></label>
    <label class="full">${t('r_name')}<input name="n" autocomplete="name"></label>
   </form>
   <a class="btn" id="ewa" target="_blank" rel="noopener">${t('r_wa')}</a>
   <p class="hint">${t('r_privacy')} <a href="privacidad.html">${t('f_privacy')}</a></p></div>`);
  const up = () => {
    const v = Object.fromEntries(new FormData($('#eform')));
    const msg = [t('ev_msg'), `${t('ev_date')}: ${v.d}`, `${t('ev_people')}: ${v.p}`, `${t('ev_type')}: ${v.k}`, v.c, `${t('r_name')}: ${v.n}`, t('ev_note')].join('\n');
    $('#ewa').href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
  };
  $('#eform').addEventListener('input', up);
  $('#eform').addEventListener('submit', e => e.preventDefault());
  up();
}
function renderAbout(){
  const pic = url => `<div class="photo">${url ? `<img src="${url}" alt="">` : ico('citrus') + `<em>${t('photo')}</em>`}</div>`;
  const story = b => `<article class="story">${pic(b.photo)}<div><h2>${tx(b.title)}</h2>${(tx(b.text) || t('text_soon')).split('\n\n').map(p => `<p>${p}</p>`).join('')}</div></article>`;
  const [first, ...more] = NOSOTROS.blocks;
  // histoire : titre sur toute la largeur, puis photo et texte de même hauteur
  $('#about').innerHTML = story(first).replace(/(<article class="story">)([\s\S]*?)(<h2>[\s\S]*?<\/h2>)/, '$1$3$2');
  $('#about-more').innerHTML = more.map(b => b.photos
    ? `<article class="place"><h2>${tx(b.title)}</h2><p>${tx(b.text) || t('text_soon')}</p><div class="gallery">${b.photos.map(pic).join('')}</div></article>`
    : story(b)).join('');
  $('#gallery').innerHTML = NOSOTROS.gallery.map(pic).join('');
}
function renderLegal(box){
  const doc = LEGAL[box.dataset.doc], c = CONFIG.legal;
  const date = new Date(LEGAL_DATE+'T12:00').toLocaleDateString(CODES[L], {day:'numeric', month:'long', year:'numeric'});
  const id = `<dl>${['name','rut','address','email'].map(k => `<div><dt>${t('l_'+k)}</dt><dd>${c[k] ? esc(c[k]) : t('l_pending')}</dd></div>`).join('')}</dl>`;
  box.innerHTML = `<h2>${tx(doc.title)}</h2><p class="sub">${t('l_version')(date)}</p>${c.draft ? `<p class="notice">${t('l_draft')}</p>` : ''}
    ${doc.sections.map(s => `<h3>${tx(s.h)}</h3>${s.p[0] === 'ID' ? id : s.p.map(p => `<p>${tx(p)}</p>`).join('')}`).join('')}`;
}
function render(){
  document.documentElement.lang = CODES[L];
  $$('[data-t]').forEach(el => el.innerHTML = t(el.dataset.t));
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.lang === L));
  $('.langcur').textContent = CODES[L].toUpperCase();
  $('.langbtn').setAttribute('aria-label', `Idioma / Language: ${LANGS[L]}`);
  if ($('#carta')) {
    $('#q').setAttribute('aria-label', t('search'));
    renderHome(); renderRail(); renderPanel(); renderPosts(); renderReviews(); renderHours();
  }
  if ($('#about')) renderAbout();
  if ($('#legal')) renderLegal($('#legal'));
  $('.burger').setAttribute('aria-label', t('menu_btn'));
}

function openModal(html){
  const m = $('#modal');
  m.innerHTML = `<button class="close" data-close aria-label="${t('close')}">&times;</button>${html}`;
  if (!m.open) m.showModal();
  m.scrollTop = 0;
}
function openDish(key){
  const [ci,gi,k] = key.split('.').map(Number), c = MENU[ci], g = c.groups[gi], i = g.items[k];
  openModal(`${photo(i, c.icon, true)}<div class="mbody"><h3>${esc(tx(i.n))}</h3>${priceHTML(i, g.cols || c.cols)}
   ${i.d ? `<p>${tx(i.d)}</p>` : ''}${i.x ? `<p><b>${tx(i.x)}</b></p>` : ''}${c.id === 'hamburguesas' || c.id === 'pizzas' ? `<p class="hint">${tx(c.note)}</p>` : ''}</div>`);
}
function openPost(n){
  const p = POSTS[n];
  openModal(`<div class="photo">${ico(p.ic || p.icon)}</div><div class="mbody"><span class="tag">${t('example')}</span><h3>${tx(p.t)}</h3><p>${tx(p.b)}</p><button class="btn" data-book>${t('book_table')}</button></div>`);
}
function openPromo(){
  const m = $('#promo');
  m.innerHTML = `<button class="close" data-close aria-label="${t('close')}">&times;</button><div class="photo">${ico(PROMO.icon)}</div>
   <div class="mbody"><h3>${tx(PROMO.t)}</h3><p>${tx(PROMO.b)}</p><button class="btn" data-book>${t('p_cta')}</button></div>`;
  if (!m.open) m.showModal();
}
function openBooking(){
  $('#promo').close();
  const iso = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  const d = new Date(); let guard = 0;
  while (!CONFIG.openDays.includes(d.getDay()) && guard++ < 7) d.setDate(d.getDate()+1);
  openModal(`<div class="mbody" style="padding-top:34px"><h3>${t('r_title')}</h3>
   <form class="form" id="bform">
    <label>${t('r_date')}<input type="date" name="d" value="${iso(d)}" min="${iso(new Date())}" required></label>
    <label>${t('r_time')}<select name="t"></select></label>
    <label>${t('r_people')}<input type="number" name="p" min="1" max="30" value="2" required></label>
    <label>${t('r_name')}<input name="n" autocomplete="name"></label>
    <label class="full">${t('r_note')}<input name="c"></label>
   </form>
   <p class="warn" id="bwarn" hidden>${t('r_closed')}</p>
   <p class="preview" id="bprev"></p>
   <a class="btn" id="bwa" target="_blank" rel="noopener">${t('r_wa')}</a>
   <p class="hint">${t('r_privacy')} <a href="privacidad.html">${t('f_privacy')}</a></p>
   ${CONFIG.toteatUrl ? `<a class="btn alt" href="${CONFIG.toteatUrl}" target="_blank" rel="noopener">${t('r_toteat')}</a>` : ''}</div>`);
  $('#bform').addEventListener('input', updateBooking);
  $('#bform').addEventListener('submit', e => e.preventDefault());
  updateBooking();
}
// Horas reservables: desde la apertura hasta 30 minutos antes del cierre de la cocina
function fillTimes(){
  const f = $('#bform'), day = new Date((f.d.value || '') + 'T12:00').getDay(), open = CONFIG.hoursLocal[day], close = CONFIG.hoursKitchen[day];
  if (!open || !close || f.t.dataset.day === String(day)) return;
  const [from, to] = [open.split(' – ')[0], close].map(x => { const [h, m] = x.split(':'); return h*60 + +m; });
  const times = []; for (let m = from; m <= to - 30; m += 30) times.push(`${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`);
  const keep = times.includes(f.t.value) ? f.t.value : times.includes('20:00') ? '20:00' : times[times.length-1];
  f.t.innerHTML = times.map(h => `<option${h === keep ? ' selected' : ''}>${h}</option>`).join('');
  f.t.dataset.day = day;
}
function updateBooking(){
  fillTimes();
  const v = Object.fromEntries(new FormData($('#bform')));
  const day = v.d ? new Date(v.d+'T12:00') : null;
  const bad = !day || !CONFIG.openDays.includes(day.getDay());
  $('#bwarn').hidden = !bad;
  const msg = t('r_msg')({...v, d: day ? day.toLocaleDateString(CODES[L],{weekday:'long',day:'numeric',month:'long'}) : '...', n: v.n || '...'});
  $('#bprev').textContent = msg;
  const a = $('#bwa');
  if (bad) { a.removeAttribute('href'); a.style.opacity = .4; }
  else { a.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`; a.style.opacity = 1; }
}

function setMenu(open){
  $('#menu').classList.toggle('open', open);
  $('.burger').setAttribute('aria-expanded', open);
  document.documentElement.classList.toggle('menu-open', open);
}
function setLangs(open){
  $('.langlist').hidden = !open;
  $('.langbtn').setAttribute('aria-expanded', open);
}
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  setMenu(false);
  if (!$('.langlist').hidden) { setLangs(false); $('.langbtn').focus(); }
});
document.addEventListener('focusin', e => { if (!e.target.closest('.langs')) setLangs(false); });
matchMedia('(min-width:901px)').addEventListener('change', () => setMenu(false));

document.addEventListener('click', e => {
  const el = s => e.target.closest(s); let x;
  if (el('.langbtn')) { setMenu(false); return setLangs($('.langlist').hidden); }
  if (!el('.langlist')) setLangs(false);
  if (el('.burger')) return setMenu(!$('#menu').classList.contains('open'));
  if (el('#menu a, .brand, [data-book]')) setMenu(false);
  if (e.target.tagName === 'DIALOG') {
    const r = e.target.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.target.close();
    return;
  }
  if (el('[data-close]')) return el('dialog').close();
  if (el('[data-event]')) { setMenu(false); return openEvent(); }
  if (el('[data-book]')) return openBooking();
  if (x = el('[data-lang]')) { L = +x.dataset.lang; try { localStorage.setItem('r420_lang', CODES[L]); } catch(e){} render(); setLangs(false); return $('.langbtn').focus(); }
  if (el('[data-back]')) {
    cat = null; group = -1; renderRail(); renderPanel(); $('#rail').scrollLeft = 0;
    return $('#carta').scrollIntoView({behavior:'smooth'});
  }
  if (x = el('[data-cat]')) {
    const n = +x.dataset.cat;
    cat = (!query && cat === n) ? null : n; group = -1; query = ''; $('#q').value = '';
    renderRail(); renderPanel();
    const rail = $('#rail'), on = rail.querySelector('[aria-selected=true]');
    if (on) {
      rail.scrollLeft += on.getBoundingClientRect().left - rail.getBoundingClientRect().left - (rail.clientWidth - on.offsetWidth) / 2;
      $('#panel').firstElementChild.scrollIntoView({behavior:'smooth', block:'start'});
    }
    return;
  }
  if (x = el('[data-group]')) {
    group = +x.dataset.group; const sl = x.parentNode.scrollLeft; renderPanel(); const c = $('.chips'); c.scrollLeft = sl; return;
  }
  if (x = el('[data-dish]')) return openDish(x.dataset.dish);
  if (x = el('[data-post]')) return openPost(+x.dataset.post);
});
const mapUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('420 Restobar Villa Cerro Castillo');
$$('[data-map]').forEach(a => a.href = mapUrl);
if ($('#carta')) {
  const step = dir => $('#rail').scrollBy({left: dir * $('#rail').clientWidth * .8, behavior:'smooth'});
  $('#prev').onclick = () => step(-1);
  $('#next').onclick = () => step(1);
  $('#q').addEventListener('input', e => { query = e.target.value.trim(); renderRail(); renderPanel(); });
  $('#again').onclick = openPromo;
  if (CONFIG.heroPhoto) $('#inicio').style.setProperty('--heroPhoto', `url("${CONFIG.heroPhoto}")`);
}
render();
if (CONFIG.promo && $('#carta')) {
  let seen = false; try { seen = sessionStorage.getItem('r420_promo'); } catch(e){}
  if (!seen) setTimeout(() => { if (!$('#modal').open) { openPromo(); try { sessionStorage.setItem('r420_promo','1'); } catch(e){} } }, 900);
}
