/* بلدية القصبة — منطق الواجهة: الخدمات، المشاريع، إرسال الرسائل وتتبعها، تبديل اللغة */
'use strict';

/* ===== بيانات الخدمات والمشاريع (عدّلها ببيانات البلدية الرسمية عند النشر) ===== */
const ICONS = {
  id: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M5.5 17c.7-1.6 2-2.4 3.5-2.4S11.8 15.4 12.5 17M15 9h4M15 13h4"/>',
  doc: '<path d="M6 2h9l4 4v16H6z"/><path d="M14 2v5h5M9 12h7M9 16h7"/>',
  home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/>',
  build: '<path d="M4 21V5a1 1 0 0 1 1-1h9l5 5v12"/><path d="M14 4v6h6M9 21v-4h4v4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
  shop: '<path d="M4 9l1-5h14l1 5M4 9h16v11H4zM9 20v-6h6v6"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M12 7v10M15 9.2c-.6-.8-1.7-1.2-3-1.2-1.7 0-3 .9-3 2.1 0 2.9 6 1.6 6 4 0 1.2-1.3 2.1-3 2.1-1.3 0-2.4-.4-3-1.2"/>',
  chat: '<path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5z"/>'
};
const svg = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;

const SERVICES = [
  { icon: 'doc',   title: 'الحالة المدنية', desc: 'شهادات الميلاد والوفاة والزواج، الدفتر العائلي، وتسجيل المواليد الجدد.', meta: ['حضوري / عبر الرسائل', 'نفس اليوم غالباً'] },
  { icon: 'id',    title: 'بطاقة التعريف الوطنية', desc: 'طلبات الإصدار والتجديد والاستبدال لبلدية الإقامة، مع تتبّع حالة الملف.', meta: ['ملف كامل مطلوب', 'ردّ خلال 48 ساعة'] },
  { icon: 'globe', title: 'جواز السفر البيومتري', desc: 'إيداع طلبات جوازات السفر وأخذ البصمات والصورة، وإعلامكم بوصول الجواز.', meta: ['موعد مسبق', 'حسب الولاية'] },
  { icon: 'home',  title: 'شهادة الإقامة والسكن', desc: 'شهادات الإقامة، شهادات السكن الجماعي، وشهادات عدم الملكية العقارية للمستفيدين.', meta: ['معاينة عند الحاجة'] },
  { icon: 'build', title: 'رخص البناء والتعمير', desc: 'رخص البناء والتهيئة والهدم داخل النسيج العتيق، بالتنسيق مع مصالح التراث والولاية.', meta: ['دراسة مفصلة', 'وفق مخطط حماية المواقع'] },
  { icon: 'shop',  title: 'النشاطات التجارية والحرفية', desc: 'تصاريح المحلات والأسواق، تجديد الأنشطة، وشهادات مزاولة النشاط الحرفي.', meta: ['تجارة وحرف'] },
  { icon: 'coin',  title: 'الرسوم والغرامات المحلية', desc: 'تسديد الرسوم البلدية وغرامات المخالفات العمرانية والبيئية، والحصول على وصل التسديد.', meta: ['عبر مصلحة المالية'] },
  { icon: 'chat',  title: 'شكوى أو تبليغ عن خطر', desc: 'تسرّب مياه، انهيار جزئي، إنارة معطّلة، نظافة الشارع… بلّغنا وسنتدخل في أقرب أجل.', meta: ['معالجة نفس اليوم للخطر'] }
];

const PROJECTS = [
  { title: 'ترميم أدراج وأزقة القصبة السفلى', desc: 'إصلاح الدرجات الحجرية وتصريف مياه الأمطار في الأزقة التاريخية الأكثر تضرراً، بمواد تقليدية تحفظ الطابع العثماني.', pct: 100, status: 'منجز', badge: 'badge-green' },
  { title: 'تأهيل شبكتي المياه والصرف الصحي', desc: 'استبدال القنوات القديمة ومعالجة التسربات التي تهدد أساسات البيوت العتيقة والسكان معاً.', pct: 85, status: 'قيد الإنجاز', badge: '' },
  { title: 'إنارة عمومية ذكية LED', desc: 'تركيب إنارة موفّرة للطاقة بأجهزة استشعار في المحاور الرئيسية والأدراج، لرفع الأمن الليلي وخفض الفاتورة.', pct: 70, status: 'قيد الإنجاز', badge: '' },
  { title: 'رقمنة مصلحة الحالة المدنية', desc: 'أرشفة الوثائق وربط الشباك بمنصة الولاية: طلبات عبر الموقع، رقم متابعة، وردّ خلال 48 ساعة.', pct: 100, status: 'منجز', badge: 'badge-green' },
  { title: 'تهيئة محيط ساحة الشهداء والمداخل', desc: 'إعادة تهيئة المداخل الرئيسية للقصبة، اللافتات الإرشادية بالعربية والفرنسية والإنجليزية، ومناطق انتظار نظيفة.', pct: 55, status: 'قيد الإنجاز', badge: '' },
  { title: 'ترميم مساجد ومعالم مصنّفة', desc: 'ترميم القباب والواجهات بالشراكة مع مديرية الشؤون الدينية والوكالة الوطنية لحماية التراث الثقافي.', pct: 40, status: 'قيد الإنجاز', badge: 'badge-gold' }
];

/* ===== عرض الخدمات والمشاريع ===== */
const grid = document.getElementById('servicesGrid');
function renderServices(filter = '') {
  const q = filter.trim();
  const list = SERVICES.filter(s => !q || (s.title + s.desc).includes(q));
  grid.innerHTML = list.map(s => `
    <article class="service-card">
      <div class="service-ic">${svg(ICONS[s.icon])}</div>
      <h3>${s.title}</h3><p>${s.desc}</p>
      <div class="service-meta">${s.meta.map(m => `<span class="chip">${m}</span>`).join('')}</div>
      <button class="btn btn-green btn-sm" data-service="${s.title}">اطلب الخدمة</button>
    </article>`).join('');
  document.getElementById('noResult').hidden = list.length > 0;
  grid.querySelectorAll('[data-service]').forEach(btn =>
    btn.addEventListener('click', () => requestService(btn.dataset.service)));
}
renderServices();

document.getElementById('projectsGrid').innerHTML = PROJECTS.map(p => `
  <article class="project-card reveal visible">
    <div class="project-top"><h3>${p.title}</h3><span class="badge ${p.badge}">${p.status}</span></div>
    <div class="body"><p>${p.desc}</p>
      <div class="progress" role="progressbar" aria-valuenow="${p.pct}" aria-valuemin="0" aria-valuemax="100"><span style="width:${p.pct}%"></span></div>
      <div class="progress-row"><span>نسبة التقدّم</span><strong>${p.pct}%</strong></div>
    </div>
  </article>`).join('');

/* ===== طلب خدمة / روابط تصنيف مسبقة ===== */
function requestService(title) {
  const subject = document.querySelector('#messageForm [name="subject"]');
  const category = document.getElementById('categorySelect');
  if (title.includes('شكوى')) category.value = 'شكوى'; else category.value = 'طلب خدمة';
  subject.value = 'طلب: ' + title;
  document.getElementById('citizen').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => subject.focus({ preventScroll: true }), 600);
}
document.querySelectorAll('[data-category-link]').forEach(a =>
  a.addEventListener('click', () => {
    document.getElementById('categorySelect').value = a.dataset.categoryLink;
  }));

/* بحث الخدمات */
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', () => renderServices(searchInput.value));
document.getElementById('heroSearch').addEventListener('submit', (e) => {
  e.preventDefault();
  renderServices(searchInput.value);
  document.getElementById('services').scrollIntoView({ behavior: 'smooth' });
});

/* ===== إرسال رسالة مواطن إلى الخادم (مع بديل محلي عند فتح الملف مباشرة) ===== */
const form = document.getElementById('messageForm');
const formMsg = document.getElementById('formMsg');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  formMsg.className = 'form-msg';
  if (!data.name.trim() || !data.contact.trim() || !data.subject.trim() || data.message.trim().length < 10) {
    formMsg.classList.add('err');
    formMsg.textContent = 'يرجى ملء جميع الحقول، وكتابة رسالة لا تقل عن 10 أحرف.';
    return;
  }
  const payload = { name: data.name, contact: data.contact, category: data.category,
    subject: data.subject, message: data.message, location: data.location, _hp: data._hp };
  try {
    const res = await fetch('/api/messages', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
    });
    const json = await res.json();
    if (!res.ok || !json.ok) throw new Error(json.error || 'تعذّر الإرسال');
    showSuccess(json.code);
    formMsg.classList.add('ok'); formMsg.textContent = 'شكراً! وصلت رسالتك إلى مكتب استقبال المواطنين.';
  } catch (err) {
    // وضع عدم الاتصال (مثال: فتح index.html مباشرة): تُحفظ محلياً في المتصفح
    const code = 'CAS-LOCAL-' + Math.random().toString(16).slice(2, 8).toUpperCase();
    const saved = JSON.parse(localStorage.getItem('casbah_local_messages') || '[]');
    saved.unshift({ ...payload, code, status: 'جديدة', createdAt: new Date().toISOString() });
    localStorage.setItem('casbah_local_messages', JSON.stringify(saved));
    showSuccess(code);
    formMsg.classList.add('ok');
    formMsg.textContent = 'تم حفظ رسالتك محلياً (الخادم غير متصل الآن). شغّل «node server.js» لاستقبال الرسائل مركزياً.';
  }
  form.reset();
});
function showSuccess(code) {
  document.getElementById('trackingCode').textContent = code;
  document.getElementById('successBox').hidden = false;
  document.getElementById('trackInput').value = code;
}
document.getElementById('copyCode').addEventListener('click', async () => {
  const code = document.getElementById('trackingCode').textContent;
  try { await navigator.clipboard.writeText(code); } catch { /* تجاهل */ }
});

/* ===== تتبّع حالة رسالة ===== */
const trackResult = document.getElementById('trackResult');
document.getElementById('trackForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const code = document.getElementById('trackInput').value.trim().toUpperCase();
  trackResult.innerHTML = '<p>جارٍ البحث…</p>';
  try {
    const res = await fetch('/api/messages/' + encodeURIComponent(code));
    const json = await res.json();
    if (!res.ok || !json.ok) throw new Error(json.error || 'غير موجود');
    trackResult.innerHTML = `
      <p><strong>${json.subject}</strong><br><span class="muted">${json.category} • ${new Date(json.createdAt).toLocaleDateString('ar-DZ')}</span></p>
      <p>الحالة: <span class="status-pill">${json.status}</span></p>
      ${json.reply ? `<div class="reply"><strong>ردّ البلدية:</strong><br>${json.reply.replace(/</g, '&lt;')}</div>` : '<p class="muted">لم يصل ردّ بعد — نعدك بالرد خلال يومي عمل.</p>'}`;
  } catch {
    const saved = JSON.parse(localStorage.getItem('casbah_local_messages') || '[]');
    const m = saved.find(x => x.code === code);
    trackResult.innerHTML = m
      ? `<p><strong>${m.subject}</strong></p><p>الحالة: <span class="status-pill">${m.status}</span></p><p class="muted">رسالة محفوظة محلياً في متصفحك (وضع عدم الاتصال).</p>`
      : '<p style="color:#b3261e">لم يتم العثور على رسالة بهذا الرقم. تحقق من الرقم وحاول مجدداً.</p>';
  }
});

/* ===== تبديل اللغة: عربية ← فرنسية ← إنجليزية (للعناوين والروابط الرئيسية) ===== */
const LANGS = ['ar', 'fr', 'en'];
const LANG_LABEL = { ar: 'Français', fr: 'English', en: 'العربية' };
let lang = 'ar';
document.getElementById('langToggle').addEventListener('click', () => {
  lang = LANGS[(LANGS.indexOf(lang) + 1) % LANGS.length];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-ar]').forEach(el => {
    el.textContent = el.dataset[lang] || el.dataset.ar;
  });
  document.getElementById('langToggle').textContent = LANG_LABEL[lang];
  if (typeof renderWeather === 'function') renderWeather();
});

/* ===== الوضع الليلي (يُحفظ الاختيار في المتصفح) ===== */
const themeBtn = document.getElementById('themeToggle');
const MOON_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>';
const SUN_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
function syncThemeBtn() {
  const dark = document.documentElement.dataset.theme === 'dark';
  themeBtn.innerHTML = dark ? SUN_ICON : MOON_ICON;
  themeBtn.title = dark ? 'الوضع النهاري' : 'الوضع الليلي';
  themeBtn.setAttribute('aria-label', themeBtn.title);
  themeBtn.classList.toggle('theme-on', dark);
  themeBtn.setAttribute('aria-pressed', dark);
}
themeBtn.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('casbah_theme', next); } catch (e) { /* تجاهل */ }
  syncThemeBtn();
});
syncThemeBtn();

/* ===== ودجت الطقس الحقيقي — القصبة، الجزائر العاصمة (Open-Meteo، بلا مفتاح) ===== */
const WX_URL = 'https://api.open-meteo.com/v1/forecast?latitude=36.7856&longitude=3.0619&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,is_day&hourly=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Africa%2FAlgiers&forecast_days=4';
let wxData = null;
const WX_TEXT = {
  clear:  { ar: 'صحو', fr: 'Dégagé', en: 'Clear sky' },
  mostly: { ar: 'غالباً صحو', fr: 'Plutôt dégagé', en: 'Mostly clear' },
  partly: { ar: 'غائم جزئياً', fr: 'Partiellement nuageux', en: 'Partly cloudy' },
  cloudy: { ar: 'غائم', fr: 'Couvert', en: 'Overcast' },
  fog:    { ar: 'ضباب', fr: 'Brouillard', en: 'Fog' },
  drizzle:{ ar: 'رذاذ', fr: 'Bruine', en: 'Drizzle' },
  rain:   { ar: 'ممطر', fr: 'Pluie', en: 'Rain' },
  snow:   { ar: 'ثلج', fr: 'Neige', en: 'Snow' },
  storm:  { ar: 'عاصفة رعدية', fr: 'Orage', en: 'Thunderstorm' },
  night:  { ar: 'ليل صحو', fr: 'Nuit dégagée', en: 'Clear night' }
};
const WX_LABELS = {
  feels: { ar: 'المحسوسة', fr: 'Ressentie', en: 'Feels like' },
  hum:   { ar: 'الرطوبة', fr: 'Humidité', en: 'Humidity' },
  wind:  { ar: 'الرياح', fr: 'Vent', en: 'Wind' },
  off:   { ar: 'الطقس غير متاح الآن', fr: 'Météo indisponible', en: 'Weather unavailable' }
};
const WX_CLOUD = '<path d="M7 19h9.5a4 4 0 0 0 .8-7.9A6 6 0 0 0 5.9 13a3.4 3.4 0 0 0 1.1 6z"/>';
function wxKind(code, isDay) {
  if (code === 0) return isDay ? 'clear' : 'night';
  if (code === 1) return isDay ? 'mostly' : 'night';
  if (code === 2) return 'partly';
  if (code === 3) return 'cloudy';
  if (code === 45 || code === 48) return 'fog';
  if (code >= 51 && code <= 57) return 'drizzle';
  if (code >= 80 && code <= 82) return 'rain';
  if (code >= 61 && code <= 67) return 'rain';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
  if (code >= 95) return 'storm';
  return 'partly';
}
function wxSvg(kind) {
  const sun = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';
  const wrap = (inner, fill) => `<svg viewBox="0 0 24 24" fill="${fill ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
  switch (kind) {
    case 'clear': return wrap(sun);
    case 'night': return wrap('<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>');
    case 'mostly': return wrap('<circle cx="9" cy="8" r="3"/><path d="M9 2v1.5M3.5 8H5M5 3.5l1 1"/>' + WX_CLOUD.replaceAll('M7 19', 'M6 20').replaceAll('M7 19', 'M6 20'));
    case 'partly': return wrap('<circle cx="8" cy="8" r="3"/><path d="M8 2.5V4M2.5 8H4M4 4l1 1"/>' + WX_CLOUD);
    case 'cloudy': return wrap(WX_CLOUD);
    case 'fog': return wrap(WX_CLOUD + '<path d="M5 22h14M7 22h10" opacity="0"/><path d="M8 21h8M6 22.5h12"/>');
    case 'drizzle': return wrap(WX_CLOUD + '<path d="M9 22v.01M13 22v.01M17 22v.01M11 21v.01M15 21v.01"/>');
    case 'rain': return wrap(WX_CLOUD + '<path d="M9 21l-1 2M13 21l-1 2M17 21l-1 2"/>');
    case 'snow': return wrap(WX_CLOUD + '<path d="M9 21v.01M13 21v.01M17 21v.01M11 22.5v.01M15 22.5v.01M7 22v.01M19 22v.01"/>');
    case 'storm': return wrap(WX_CLOUD + '<polygon points="12,15 9.5,19.5 12,19.5 10.5,23 15,18.5 12.5,18.5" fill="currentColor" stroke="none"/>');
    default: return wrap(WX_CLOUD);
  }
}
function wxLocale() { return lang === 'ar' ? 'ar-DZ' : (lang === 'fr' ? 'fr-FR' : 'en-US'); }
function renderWeather() {
  if (!wxData) return;
  const c = wxData.current;
  const kind = wxKind(c.weather_code, c.is_day === 1);
  const txt = (WX_TEXT[kind] && WX_TEXT[kind][lang]) || WX_TEXT.partly[lang];
  const $ = (id) => document.getElementById(id);
  $('wxIcon').innerHTML = wxSvg(kind);
  $('wxTemp').textContent = Math.round(c.temperature_2m) + '°C';
  $('wxDesc').textContent = txt;
  $('wxBigIcon').innerHTML = wxSvg(kind);
  $('wxTempBig').textContent = Math.round(c.temperature_2m) + '°C';
  $('wxDescBig').textContent = txt;
  const L = (k) => WX_LABELS[k][lang];
  $('wxMeta').innerHTML =
    `<span class="chip">${L('feels')}: ${Math.round(c.apparent_temperature)}°</span>` +
    `<span class="chip">${L('hum')}: ${Math.round(c.relative_humidity_2m)}%</span>` +
    `<span class="chip">${L('wind')}: ${Math.round(c.wind_speed_10m)} km/h</span>`;
  try {
    $('wxUpdated').textContent = new Intl.DateTimeFormat(wxLocale(), { hour: '2-digit', minute: '2-digit' }).format(new Date(c.time));
    $('wxTime').textContent = new Intl.DateTimeFormat(wxLocale(), { weekday: 'long', hour: '2-digit', minute: '2-digit' }).format(new Date(c.time));
  } catch (e) { /* تجاهل */ }
  // الساعات القادمة
  const times = wxData.hourly.time, nowHour = c.time.slice(0, 13);
  let idx = times.findIndex(t => t.slice(0, 13) >= nowHour);
  if (idx < 0) idx = 0;
  $('wxHours').innerHTML = wxData.hourly.time.slice(idx, idx + 8).map((t, i) => {
    const k2 = wxKind(wxData.hourly.weather_code[idx + i], idx + i >= 6 && idx + i <= 18 ? 1 : (new Date(t).getHours() >= 6 && new Date(t).getHours() < 19 ? 1 : 0));
    const hh = new Intl.DateTimeFormat(wxLocale(), { hour: '2-digit' }).format(new Date(t));
    return `<div class="wx-hour"><small>${hh}</small>${wxSvg(k2)}<b>${Math.round(wxData.hourly.temperature_2m[idx + i])}°</b></div>`;
  }).join('');
  // الأيام الأربعة
  const mins = wxData.daily.temperature_2m_min, maxs = wxData.daily.temperature_2m_max;
  const wMin = Math.min(...mins), wMax = Math.max(...maxs), span = Math.max(wMax - wMin, 1);
  $('wxDays').innerHTML = wxData.daily.time.map((d, i) => {
    const dt = new Date(d + 'T12:00:00');
    const day = new Intl.DateTimeFormat(wxLocale(), { weekday: 'short' }).format(dt);
    const k3 = wxKind(wxData.daily.weather_code[i], 1);
    const left = ((mins[i] - wMin) / span * 100).toFixed(0);
    const width = Math.max(((maxs[i] - mins[i]) / span * 100), 6).toFixed(0);
    return `<div class="wx-day"><span>${day}</span>${wxSvg(k3)}<span class="wx-range"><span style="left:${left}%;width:${width}%"></span></span><span class="temps">${Math.round(mins[i])}° / ${Math.round(maxs[i])}°</span></div>`;
  }).join('');
}
async function loadWeather() {
  try {
    const cached = JSON.parse(localStorage.getItem('casbah_wx') || 'null');
    if (cached && Date.now() - cached.at < 30 * 60 * 1000) { wxData = cached.data; renderWeather(); return; }
  } catch (e) { /* تجاهل */ }
  try {
    const res = await fetch(WX_URL);
    wxData = await res.json();
    try { localStorage.setItem('casbah_wx', JSON.stringify({ at: Date.now(), data: wxData })); } catch (e) { /* تجاهل */ }
    renderWeather();
  } catch (e) {
    document.getElementById('wxDesc').textContent = WX_LABELS.off[lang];
  }
}
const wxPanel = document.getElementById('weatherPanel');
const wxWidgetBtn = document.getElementById('weatherWidget');
wxWidgetBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  const open = wxPanel.hidden;
  wxPanel.hidden = !open;
  wxWidgetBtn.setAttribute('aria-expanded', open);
  if (open) loadWeather();
});
document.addEventListener('click', (e) => {
  if (!wxPanel.hidden && !wxPanel.contains(e.target) && !wxWidgetBtn.contains(e.target)) {
    wxPanel.hidden = true; wxWidgetBtn.setAttribute('aria-expanded', 'false');
  }
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { wxPanel.hidden = true; wxWidgetBtn.setAttribute('aria-expanded', 'false'); } });
loadWeather();

/* ===== قائمة الجوال، إغلاق الإعلان، العدادات، الظهور التدريجي ===== */
const navToggle = document.getElementById('navToggle');
navToggle.addEventListener('click', () => {
  const open = document.getElementById('mainNav').classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
});
document.getElementById('alertClose').addEventListener('click', () =>
  document.getElementById('alertBar').remove());
document.getElementById('year').textContent = new Date().getFullYear();

const counterIO = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, target = +el.dataset.count, t0 = performance.now();
    (function tick(t) {
      const p = Math.min((t - t0) / 1200, 1);
      el.textContent = Math.round(target * p);
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
    counterIO.unobserve(el);
  });
}, { threshold: .5 });
document.querySelectorAll('[data-count]').forEach(el => counterIO.observe(el));

const revealIO = new IntersectionObserver((entries) => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('visible'); revealIO.unobserve(en.target); } });
}, { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => revealIO.observe(el));
