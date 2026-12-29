/* Iso Motors: language, vinyl colours, showroom, booking. Content comes from data.js and /admin. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var H = document.documentElement, R = H.dataset.r || '', RM = matchMedia('(prefers-reduced-motion: reduce)').matches, D = window.ISO;
  var ar = function () { return H.lang === 'ar'; }, tr = function (e, a) { return ar() ? a : e; }, tx = function (o) { return (o && (ar() ? o.ar || o.en : o.en || o.ar)) || ''; };
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var get = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, put = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };
  var track = function (n, p) { if (window.va) window.va('event', { name: n, data: p }); };
  var url = function (i) { return /^(https?:|data:)/.test(i) ? i : R + i; }, mod = function (m) { return m === 'MORE' ? tr('More', 'غيرهم') : m; };
  var list = function () { return D.menu.filter(function (m) { return !m.hidden && (m.img || m.tt); }); };
  var Q = new URLSearchParams(location.search);

  /* vinyl colours */
  var CO = [['#ffd21a', 'Yellow', 'أصفر'], ['#ff2a2a', 'Red', 'أحمر'], ['#ff7a14', 'Orange', 'برتقالي'], ['#ff4fae', 'Pink', 'زهر'], ['#2a78ff', 'Blue', 'أزرق'], ['#12c95a', 'Green', 'أخضر'], ['#9b5cff', 'Purple', 'بنفسجي']];
  var col = CO.find(function (c) { return c[0] === get('iso-vinyl'); }) || CO[0];
  var lum = function (h) { return [1, 3, 5].reduce(function (s, i, n) { var v = parseInt(h.substr(i, 2), 16) / 255; v = v <= .04 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); return s + v * [.2126, .7152, .0722][n]; }, 0); };
  function setCol(c, go) {
    var old = col; col = c; put('iso-vinyl', c[0]); H.style.setProperty('--vt', lum(c[0]) > .19 ? '#0c0d0f' : '#ffffff');
    $$('.vy').forEach(function (v) { v.style.setProperty('--o', old[0]); v.style.setProperty('--c', c[0]); if (go) { v.classList.remove('go'); v.offsetWidth; v.classList.add('go'); } });
    H.style.setProperty('--v', c[0]); $$('#sw button').forEach(function (b) { var on = b.dataset.c === c[0]; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; }); $$('#pkn').forEach(function (e) { e.textContent = tr(c[1], c[2]); }); if (bk) card();
  }
  function swatches() {
    var S = $('#sw'); if (!S) return; S.innerHTML = CO.map(function (c) { return '<button type="button" role="radio" data-c="' + c[0] + '" style="--c:' + c[0] + '" aria-label="' + tr(c[1], c[2]) + '"></button>'; }).join('');
    S.onclick = function (e) { var b = e.target.closest('[data-c]'); if (b && b.dataset.c !== col[0]) { setCol(CO.find(function (c) { return c[0] === b.dataset.c; }), true); track('pick_vinyl', { colour: col[1] }); } };
    S.onkeydown = function (e) { var d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); if (ar() && /Left|Right/.test(e.key)) d = -d; setCol(CO[(CO.indexOf(col) + d + CO.length) % CO.length], true); $('#sw [aria-checked=true]').focus(); };
  }

  /* showroom */
  var PLAY = '<i class="go"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5l11 7-11 7z"/></svg></i>';
  var shot = function (m, i) { return '<button type="button" class="sc" data-v="' + esc(m.id) + '" style="--i:' + i + '">' + (m.img ? '<img src="' + esc(url(m.img)) + '" alt=""' + (i > 3 ? ' loading="lazy"' : '') + '>' : /^\d{8,25}$/.test(m.tt || '') ? '<iframe tabindex="-1" aria-hidden="true" loading="lazy" src="https://www.tiktok.com/player/v1/' + m.tt + '?autoplay=0&controls=0&progress_bar=0&play_button=0&volume_control=0&fullscreen_button=0&timestamp=0&music_info=0&description=0&rel=0&native_context_menu=0"></iframe>' : '') + (m.tt ? PLAY : '') + '<span><b>' + esc(mod(m.model)) + '</b>' + esc(tx(m.title)) + '</span></button>'; };
  var at = (Q.get('bike') || 'ALL').toUpperCase();
  function room() {
    if (!$('#pl')) return; var L = list(), M = ['ALL'].concat(D.cats.models); if (M.indexOf(at) < 0) at = 'ALL';
    $('#pl').innerHTML = M.map(function (m) { var n = m === 'ALL' ? L.length : L.filter(function (x) { return x.model === m; }).length; return '<button type="button" role="tab" data-m="' + esc(m) + '" aria-selected="' + (m === at) + '">' + (m === 'ALL' ? tr('All', 'الكل') : esc(mod(m))) + ' <small>' + (n || tr('soon', 'قريباً')) + '</small></button>'; }).join('');
    var X = at === 'ALL' ? L : L.filter(function (x) { return x.model === at; });
    $('#gr').innerHTML = X.map(shot).join('') + (X.length ? '' : '<div class="emp"><h2>' + tr('The first ' + esc(at === 'MORE' ? 'one' : at) + ' could be yours.', 'أول ' + esc(at === 'MORE' ? 'موتوسيكل' : at) + ' ممكن يكون إلك.') + '</h2><p>' + tr('We have not put one up here yet. Bring yours in and see it on this page after.', 'بعد ما حطّينا واحد هون. جيب موتوسيكلك وبتشوفو عهالصفحة بعدين.') + '</p><a class="btn big" href="' + R + 'book/?bike=' + encodeURIComponent(at) + '">' + tr('Book your ' + esc(at === 'MORE' ? 'bike' : at), 'احجز لـ' + esc(at === 'MORE' ? 'موتوسيكلك' : 'لـ ' + at)) + '</a></div>');
  }
  function view(id) {
    var L = $('#pl') && at !== 'ALL' ? list().filter(function (x) { return x.model === at; }) : list(), i = Math.max(0, L.findIndex(function (m) { return m.id === id; })), last = document.activeElement, w = document.createElement('div'); w.className = 'vw'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true');
    document.body.appendChild(w); document.body.style.overflow = 'hidden';
    function draw() {
      var m = L[i], tt = /^\d{8,25}$/.test(m.tt || ''); w.innerHTML = '<div><b class="wm" dir="ltr">' + esc(mod(m.model)) + '</b><button type="button" class="x" aria-label="' + tr('Close', 'سكّر') + '">×</button></div><div class="st">' + (tt ? '<iframe src="https://www.tiktok.com/player/v1/' + m.tt + '?autoplay=1&rel=0&music_info=0&description=0" allow="autoplay; fullscreen; encrypted-media" allowfullscreen title="' + esc(tx(m.title) || m.model) + '"></iframe>' : '<img src="' + esc(url(m.img)) + '" alt="' + esc(tx(m.title)) + '">') + '</div><div class="bt"><p>' + esc(tx(m.title)) + '</p><button type="button" class="ar" data-g="-1" aria-label="' + tr('Previous', 'يلي قبلو') + '">‹</button><a class="btn" href="' + R + 'book/?bike=' + encodeURIComponent(m.model) + '&service=vinyl">' + tr('I want this on my bike', 'بدّي متلو لموتوسيكلي') + '</a><button type="button" class="ar" data-g="1" aria-label="' + tr('Next', 'يلي بعدو') + '">›</button></div>';
      if (L.length < 2) $$('.ar', w).forEach(function (b) { b.style.visibility = 'hidden'; }); track('showroom_view', { id: m.id });
    }
    var move = function (d) { i = (i + d + L.length) % L.length; draw(); $('[data-g="' + d + '"]', w).focus(); }, shut = function () { w.remove(); document.body.style.overflow = ''; removeEventListener('keydown', key); if (last) last.focus(); };
    function key(e) { if (e.key === 'Escape') shut(); else if (/^Arrow(Left|Right)$/.test(e.key)) move((e.key === 'ArrowRight') !== ar() ? 1 : -1); else if (e.key === 'Tab') { var f = $$('button,a,iframe', w), a = document.activeElement; if (e.shiftKey && a === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } } }
    w.onclick = function (e) { var g = e.target.closest('[data-g]'); if (g) move(+g.dataset.g); else if (e.target.closest('.x')) shut(); }; addEventListener('keydown', key); draw(); $('.x', w).focus();
  }
  document.addEventListener('click', function (e) {
    var v = e.target.closest('[data-v]'), m = e.target.closest('[data-m]'); if (v) return view(v.dataset.v);
    if (m) { at = m.dataset.m; room(); $('#pl [data-m="' + at + '"]').focus({ preventScroll: true }); try { history.replaceState(null, '', at === 'ALL' ? location.pathname : '?bike=' + at); } catch (x) {} track('showroom_model', { model: at }); if (innerWidth < 861) { var t = $('#gr').getBoundingClientRect().top; if (t > innerHeight * .75) scrollBy({ top: t - innerHeight * .4, behavior: 'smooth' }); } }
  });

  /* home and services */
  var SV = function () { return D.cats.services.filter(function (s) { return !s.hidden; }); }, pr = function (s) { return s.price ? /^\d/.test(s.price) ? tr('From $', 'من $') + s.price : s.price : ''; };
  function home() {
    if ($('#og')) { var L = list(), P = ['tmax-grey', 'nmax-orange', 'nmax-yellow'].map(function (i) { return L.find(function (m) { return m.id === i; }); }).filter(Boolean); L.forEach(function (m) { if (P.length < 3 && P.indexOf(m) < 0) P.push(m); }); $('#og').innerHTML = P.slice(0, 3).map(shot).join(''); $('#mods').innerHTML = D.cats.models.map(function (m) { return '<a class="' + (L.some(function (x) { return x.model === m; }) ? 'y' : '') + '" href="showroom/?bike=' + encodeURIComponent(m) + '">' + esc(mod(m)) + '</a>'; }).join(''); }
    if ($('#svl')) $('#svl').innerHTML = SV().map(function (s) { return '<li><a href="book/?service=' + esc(s.id) + '"><h3>' + esc(tx(s.name)) + '</h3><p>' + esc(tx(s.desc)) + '</p><span class="ar">' + (pr(s) ? esc(pr(s)) : tr('Book', 'احجز')) + '</span></a></li>'; }).join('');
    if ($('#svf')) $('#svf').innerHTML = SV().map(function (s) { return '<article class="sr"><div><h2>' + esc(tx(s.name)) + '</h2><p>' + esc(tx(s.desc)) + ' <span class="pr">' + (pr(s) ? esc(pr(s)) : tr('Price on WhatsApp.', 'السعر عالواتساب.')) + '</span></p></div><a class="btn big" href="../book/?service=' + esc(s.id) + '">' + tr('Book this', 'احجزها') + '<span class="vh"> ' + esc(tx(s.name)) + '</span></a></article>'; }).join('');
  }

  /* booking */
  var bk = $('#bk'), st = { m: '', s: [], d: '', t: '' }, TM = [['am', 'Morning', 'الصبح'], ['pm', 'Afternoon', 'بعد الضهر'], ['ev', 'Evening', 'المسا']];
  var chip = function (n, v, l, on, multi) { return '<label><input type="' + (multi ? 'checkbox' : 'radio') + '" name="' + n + '" value="' + esc(v) + '"' + (on ? ' checked' : '') + '><span>' + l + '</span></label>'; };
  var iso = function (d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };
  function days() { var L = [], n = new Date(), late = n.getHours() >= 18; for (var i = late ? 1 : 0; L.length < 7; i++) { var d = new Date(n.getFullYear(), n.getMonth(), n.getDate() + i, 12); L.push([iso(d), i === 0 ? tr('Today', 'اليوم') : i === 1 ? tr('Tomorrow', 'بكرا') : d.toLocaleDateString(ar() ? 'ar-LB' : 'en-GB', { weekday: 'short' }), ar() ? d.getDate() + '/' + (d.getMonth() + 1) : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })]); } return L; }
  function bform() {
    if (!bk) return; $('#bm').innerHTML = D.cats.models.map(function (m) { return chip('m', m, esc(m === 'MORE' ? tr('Another bike', 'غير موديل') : m), st.m === m); }).join(''); $('#bs').innerHTML = SV().map(function (s) { return chip('s', s.id, esc(tx(s.name)), st.s.indexOf(s.id) > -1, true); }).join('');
    $('#bd').innerHTML = days().map(function (d) { return chip('d', d[0], esc(d[1]) + '<small>' + esc(d[2]) + '</small>', st.d === d[0]); }).join(''); $('#bt').innerHTML = TM.map(function (t) { return chip('t', t[0], tr(t[1], t[2]), st.t === t[0]); }).join(''); card();
  }
  function sum() { var d = days().find(function (x) { return x[0] === st.d; }), t = TM.find(function (x) { return x[0] === st.t; }), o = bk.other.value.trim(); return { bike: st.m === 'MORE' ? o : st.m, serv: SV().filter(function (s) { return st.s.indexOf(s.id) > -1; }).map(function (s) { return tx(s.name); }).join(tr(', ', '، ')), day: d ? d[1] + ' ' + d[2] : '', time: t ? tr(t[1], t[2]) : '' }; }
  function card() {
    var x = sum(), vy = st.s.indexOf('vinyl') > -1; $('#ob').hidden = st.m !== 'MORE'; $('#bc').hidden = !vy;
    $('#jd').innerHTML = [[tr('Bike', 'الموديل'), esc(x.bike)], [tr('Service', 'الخدمة'), esc(x.serv)]].concat(vy ? [[tr('Vinyl', 'الفينيل'), '<i></i>' + esc(tr(col[1], col[2]))]] : [], [[tr('Day', 'النهار'), esc(x.day)], [tr('Time', 'الوقت'), esc(x.time)]]).map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + (r[1] || '<span style="opacity:.5">' + tr('Not picked yet', 'بعد ما نقّيت') + '</span>') + '</dd></div>'; }).join('');
  }
  if (bk) {
    var qb = (Q.get('bike') || '').toUpperCase(), qs = Q.get('service'); if (D.cats.models.indexOf(qb) > -1) st.m = qb; if (D.cats.services.some(function (s) { return s.id === qs; })) st.s = [qs];
    ['n', 'p'].forEach(function (k) { var v = get('iso-' + k); if (v) bk[k].value = v; });
    bk.oninput = function (e) { var i = e.target; $('#er').textContent = ''; if (i.name === 's') st.s = $$('[name=s]:checked', bk).map(function (x) { return x.value; }); else if (/^[mdt]$/.test(i.name)) st[i.name] = i.value; card(); };
    bk.onsubmit = function (e) {
      e.preventDefault(); var x = sum(), n = bk.n.value.trim(), p = bk.p.value.trim(), no = function (m, s) { var f = $(s, bk); if (f) { f.focus(); if (f.type !== 'text' && f.type !== 'tel') f.closest('fieldset').scrollIntoView({ block: 'center', behavior: RM ? 'auto' : 'smooth' }); } $('#er').textContent = m; };
      if (!st.m) return no(tr('Pick your bike first.', 'نقّي موتوسيكلك أول شي.'), '[name=m]'); if (!x.bike) return no(tr('Write which bike you have.', 'اكتب أي موتوسيكل عندك.'), '[name=other]'); if (!st.s.length) return no(tr('Pick what you need done.', 'نقّي شو بدّك تعمل.'), '[name=s]'); if (!st.d) return no(tr('Pick a day.', 'نقّي نهار.'), '[name=d]'); if (!st.t) return no(tr('Pick a time.', 'نقّي وقت.'), '[name=t]'); if (n.length < 2) return no(tr('Write your name.', 'اكتب اسمك.'), '[name=n]'); if (p.replace(/\D/g, '').length < 7) return no(tr('Write a phone number we can call.', 'اكتب رقم فينا ندقّلك عليه.'), '[name=p]');
      put('iso-n', n); put('iso-p', p); var o = bk.o.value.trim();
      var m = [tr('Hi Iso Motors! I want to book:', 'مرحبا Iso Motors! بدّي احجز:'), '', tr('Bike: ', 'الموديل: ') + x.bike, tr('Service: ', 'الخدمة: ') + x.serv].concat(st.s.indexOf('vinyl') > -1 ? [tr('Vinyl colour: ', 'لون الفينيل: ') + tr(col[1], col[2])] : [], [tr('Day: ', 'النهار: ') + x.day, tr('Time: ', 'الوقت: ') + x.time, tr('Name: ', 'الاسم: ') + n, tr('Phone: ', 'الرقم: ') + p], o ? [tr('Note: ', 'ملاحظة: ') + o] : []).join('\n');
      track('send_booking', { bike: x.bike, services: st.s.join(',') }); var U = wa(m), b = $('.jc .btn span'); b.textContent = tr('Opening WhatsApp...', 'عم يفتح الواتساب...'); window.open(U, '_blank') || (location.href = U); setTimeout(words, 3000);
    };
  }

  /* contact, language, pages */
  var wa = function (t) { return 'https://wa.me/' + String(D.info.wa).replace(/\D/g, '') + '?text=' + encodeURIComponent(t); };
  function info() {
    $$('[data-wa]').forEach(function (a) { a.href = wa(tr('Hi Iso Motors! I have a question about my bike: ', 'مرحبا Iso Motors! عندي سؤال عن موتوسيكلي: ')); }); $$('[data-tel]').forEach(function (a) { a.href = 'tel:+' + String(D.info.wa).replace(/\D/g, ''); $('bdi', a).textContent = D.info.phone; }); $$('[data-map]').forEach(function (a) { a.href = D.info.map; }); $$('[data-tt]').forEach(function (a) { a.href = 'https://www.tiktok.com/@' + D.info.tiktok; }); $$('[data-addr]').forEach(function (a) { a.textContent = tx(D.info.addr); });
    var h = $('#hrs'); if (h) { h.textContent = tx(D.info.hours); h.hidden = !h.textContent; } $('#nt').textContent = tx(D.info.note); $('#nt').hidden = !tx(D.info.note);
  }
  document.addEventListener('click', function (e) { [['[data-wa]', 'whatsapp_click'], ['[data-tel]', 'call_click'], ['[data-map]', 'map_click'], ['[data-tt]', 'tiktok_click']].forEach(function (x) { if (e.target.closest(x[0])) track(x[1]); }); });
  function words() { $$('[data-en]').forEach(function (e) { e.textContent = ar() ? e.dataset.ar : e.dataset.en; }); }
  function paint() { words(); swatches(); home(); room(); bform(); info(); setCol(col); $('#lang').textContent = ar() ? 'EN' : 'عربي'; $('#lang').setAttribute('aria-label', ar() ? 'English' : 'العربية'); }
  $('#lang').onclick = function () { var a = !ar(), f = function () { H.lang = a ? 'ar' : 'en'; H.dir = a ? 'rtl' : 'ltr'; put('iso-lang', H.lang); paint(); }; if (document.startViewTransition && !RM) document.startViewTransition(f); else f(); track('language', { to: a ? 'ar' : 'en' }); };
  var N = $('#nv'), B = $('#mn'), nav = function (o) { N.classList.toggle('on', o); B.setAttribute('aria-expanded', o); }; B.onclick = function () { nav(!N.classList.contains('on')); }; addEventListener('keydown', function (e) { if (e.key === 'Escape') nav(false); }); document.addEventListener('click', function (e) { if (!e.target.closest('.hd')) nav(false); });
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (E) { E.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px' }) : null; $$('.rv').forEach(function (x) { io ? io.observe(x) : x.classList.add('in'); });
  var hr = $('.hero'), W = $('#wa'); if (hr) { var fl = function () { W.classList.toggle('wait', innerWidth < 861 && scrollY < hr.offsetHeight * .5); }; fl(); addEventListener('scroll', fl, { passive: true }); }
  document.addEventListener('click', function (e) { var a = e.target.closest('a[href]'); if (!a || RM || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target || a.origin !== location.origin || (a.pathname === location.pathname && a.search === location.search)) return; e.preventDefault(); H.classList.remove('rolled'); var P = $('#roll'); P.offsetWidth; P.classList.add('go'); try { sessionStorage.setItem('iso-roll', '1'); } catch (x) {} setTimeout(function () { location.href = a.href; }, 390); });
  addEventListener('pageshow', function (e) { if (e.persisted) { $('#roll').classList.remove('go'); nav(false); try { sessionStorage.removeItem('iso-roll'); } catch (x) {} } });
  function use(d) { if (!d) return; if (Array.isArray(d.menu)) D.menu = d.menu; if (d.cats && d.cats.models) D.cats = d.cats; if (d.info) D.info = Object.assign({}, D.info, d.info); }
  try { use(JSON.parse(get('iso-live'))); } catch (e) {}
  paint();
  fetch('https://uzlgaitfdvprzfphberr.supabase.co/rest/v1/rpc/client_public', { method: 'POST', headers: { apikey: 'sb_publishable_BR8Z7UgQWWT9h4SrDeAiIw_vnrzltJC', 'Content-Type': 'application/json' }, body: '{"p_site":"isomotors"}' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) { if (!d) return; var s = JSON.stringify(d); if (s === '{}' || s === get('iso-live')) return; put('iso-live', s); use(d); paint(); }).catch(function () {});
})();
