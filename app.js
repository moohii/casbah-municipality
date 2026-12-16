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

/* ===== تبديل العربية / الفرنسية (للعناوين والروابط الرئيسية) ===== */
let lang = 'ar';
document.getElementById('langToggle').addEventListener('click', () => {
  lang = lang === 'ar' ? 'fr' : 'ar';
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-ar]').forEach(el => {
    el.textContent = lang === 'ar' ? el.dataset.ar : el.dataset.fr;
  });
  document.getElementById('langToggle').textContent = lang === 'ar' ? 'Français' : 'العربية';
});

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
