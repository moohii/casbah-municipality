/* الهيكل التنظيمي لبلدية القصبة — بيانات الشجرة (عدّل الأسماء والمهام بالبيانات الرسمية) */
'use strict';

const IC = {
  council: '<path d="M3 21h18M5 21V9m14 12V9M9 21v-6h6v6M12 3l9 4H3z"/>',
  mayor:   '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/>',
  secgen:  '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',
  deputy:  '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.4 3.4-5 6.5-5s5.7 1.6 6.5 5M16 5.5a3.5 3.5 0 0 1 0 6.5M17.5 15.2c2 .6 3.4 2.1 4 4.8"/>',
  doc:     '<path d="M6 2h9l4 4v16H6z"/><path d="M14 2v5h5M9 12h7M9 16h7"/>',
  id:      '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M5.5 17c.7-1.6 2-2.4 3.5-2.4S11.8 15.4 12.5 17M15 9h4M15 13h4"/>',
  build:   '<path d="M4 21V5a1 1 0 0 1 1-1h9l5 5v12"/><path d="M14 4v6h6M9 21v-4h4v4"/>',
  coin:    '<circle cx="12" cy="12" r="9"/><path d="M12 7v10M15 9.2c-.6-.8-1.7-1.2-3-1.2-1.7 0-3 .9-3 2.1 0 2.9 6 1.6 6 4 0 1.2-1.3 2.1-3 2.1-1.3 0-2.4-.4-3-1.2"/>',
  heart:   '<path d="M12 20s-7-4.6-9.3-9A5.4 5.4 0 0 1 12 6.2 5.4 5.4 0 0 1 21.3 11C19 15.4 12 20 12 20z"/>',
  chat:    '<path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5z"/>',
  leaf:    '<path d="M5 19C5 10 11 4 20 4c0 9-5 15-14 15M5 19c3-6 7-9 11-11"/>',
  wrench:  '<path d="M14.5 6.5a4 4 0 0 1 5.3-3.8L17 5.5l.5 3 3 2.8a4 4 0 0 1-5.4 3.7L8 22l-4-4 6.9-7.1a4 4 0 0 1 3.6-4.4z"/>'
};
const svg = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;

/* cat: elect=منتخب | exec=تنفيذي | service=مصلحة خدمات — holder يُستكمل ببيانات البلدية */
const ORG = {
  title: 'المجلس الشعبي البلدي', sub: 'السلطة المنتخبة — ينتخبه سكان القصبة', icon: 'council', cat: 'elect',
  holder: 'أعضاء المجلس (يُحدَّد عددهم وانتخابهم حسب قانون البلدية)',
  desc: 'هيئة المداولة والتصويت: يصادق على الميزانية، مخططات التهيئة، ومشاريع حماية التراث وتأهيل الأحياء.',
  tasks: ['التصويت على الميزانية والحساب الإداري', 'المصادقة على رخص التعمير الكبرى ومخطط حماية المواقع', 'مراقبة أداء المصالح وتلقّي تقاريرها الدورية'],
  children: [
    {
      title: 'رئيس المجلس الشعبي البلدي', sub: 'رئيس البلدية — السلطة التنفيذية', icon: 'mayor', cat: 'elect',
      holder: 'السيدة نسيمة حساين — رئيسة المجلس الشعبي البلدي (منتخبة بـ 15 صوتاً من أصل 19)',
      desc: 'يمثّل البلدية أمام القضاء والإدارات، يسهر على تنفيذ مداولات المجلس، ويأمر بالصرف والنفقات.',
      tasks: ['تمثيل البلدية والتوقيع على القرارات', 'الإشراف على الأمين العام والمصالح', 'التنسيق مع الولاية ومصالح التراث والأمن'],
      children: [
        {
          title: 'نائب رئيس المجلس', sub: 'مكلّف بالشؤون الاجتماعية والثقافية والتراث', icon: 'deputy', cat: 'elect',
          holder: '— ضع الاسم هنا —',
          desc: 'ينوب عن الرئيس ويرأس لجان الشؤون الاجتماعية والثقافية وحماية التراث.',
          tasks: ['الإشراف على النشاطات الثقافية والتربوية', 'متابعة ملفات التراث العالمي مع اليونسكو والوكالة الوطنية', 'معالجة الانشغالات الاجتماعية للسكان'],
          children: []
        },
        {
          title: 'الأمين العام للبلدية', sub: 'المسؤول الإداري الأول', icon: 'secgen', cat: 'exec',
          holder: '— ضع اسم الأمين العام هنا —',
          desc: 'يُدير المصالح يومياً، ينسّق بينها، ويضمن استمرارية المرفق العام واحترام الآجال القانونية للرد على المواطنين.',
          tasks: ['تسيير المستخدمين والتنظيم الداخلي', 'متابعة تنفيذ المشاريع والميزانية', 'الإشراف على مكتب استقبال المواطنين ولوحة الرسائل'],
          children: [
            { title: 'مصلحة الحالة المدنية', sub: 'المواليد • الوفيات • الزواج • الوثائق', icon: 'doc', cat: 'service',
              holder: 'رئيس المصلحة: — —', desc: 'قلب الخدمة اليومية للمواطن: تسجيل المواليد والوفيات وعقود الزواج وإصدار الشهادات والدفتر العائلي.',
              tasks: ['شهادات الميلاد والوفاة والزواج (نفس اليوم غالباً)', 'تسجيل المواليد الجدد خلال الآجال القانونية', 'أرشفة ورقمنة سجلات الحالة المدنية'],
              children: [
                { title: 'مكتب المواليد والوفيات', sub: 'تسجيل وتصاريح', icon: 'doc', cat: 'service', holder: '— —', desc: 'يستقبل التصاريح بالولادة والوفاة ويحرّر العقود والشهادات.', tasks: ['التصريح بالولادة', 'شهادات الوفاة وتصاريح الدفن'], children: [] },
                { title: 'مكتب الزواج والدفتر العائلي', sub: 'عقود الزواج والوثائق العائلية', icon: 'heart', cat: 'service', holder: '— —', desc: 'إشهار عقود الزواج وتسليم الدفاتر العائلية وشهادات الحالة العائلية.', tasks: ['عقود الزواج والإشهارات', 'الدفتر العائلي'], children: [] }
              ] },
            { title: 'مصلحة التنظيم والشؤون العامة', sub: 'الهوية • الإقامة • النشاطات', icon: 'id', cat: 'service',
              holder: 'رئيس المصلحة: — —', desc: 'وثائق الهوية والإقامة وتصاريح الأنشطة الاقتصادية داخل البلدية.',
              tasks: ['بطاقة التعريف الوطنية وجواز السفر البيومتري', 'شهادات الإقامة والسكن', 'تصاريح المحلات والنشاطات التجارية والحرفية'],
              children: [
                { title: 'مكتب بطاقة التعريف وجواز السفر', sub: 'بيومتري', icon: 'id', cat: 'service', holder: '— —', desc: 'إيداع الملفات وأخذ البصمات والصورة ومتابعة وصول الوثائق.', tasks: ['طلبات وتجديدات الوثائق', 'إشعار المواطن بوصول وثيقته'], children: [] },
                { title: 'مكتب النشاطات الاقتصادية', sub: 'تجارة وحرف وأسواق', icon: 'coin', cat: 'service', holder: '— —', desc: 'تصاريح الأنشطة ومراقبة الأسواق والمحلات بالتنسيق مع مصالح التجارة.', tasks: ['تراخيص الأنشطة', 'معاينات المخالفات'], children: [] }
              ] },
            { title: 'مصلحة التعمير والبناء والصيانة', sub: 'الرخص • المراقبة • الأشغال', icon: 'build', cat: 'service',
              holder: 'رئيس المصلحة: — —', desc: 'تدرس رخص البناء والتهيئة وفق مخطط حماية المواقع المصنّفة، وتشرف على ورشات الترميم والتأهيل.',
              tasks: ['رخص البناء والتهيئة والهدم داخل النسيج العتيق', 'مراقبة البنايات المهددة بالانهيار', 'متابعة مشاريع البنية التحتية المنجزة'],
              children: [
                { title: 'مكتب الدراسات والرخص', sub: 'ملفات التعمير', icon: 'build', cat: 'service', holder: '— —', desc: 'دراسة الملفات التقنية بالتنسيق مع مصالح التراث والولاية.', tasks: ['دراسة ملفات الرخص', 'مطابقة مخطط الحماية'], children: [] },
                { title: 'ورشة الصيانة والأشغال', sub: 'فرق التدخل الميداني', icon: 'wrench', cat: 'service', holder: '— —', desc: 'فرق التدخل السريع: أدراج، إنارة، مياه، وتصريف الأمطار.', tasks: ['التدخل في البلاغات العاجلة', 'صيانة الأزقة والشبكات'], children: [] }
              ] },
            { title: 'مصلحة المالية والمحاسبة والممتلكات', sub: 'الميزانية • الصفقات • الرسوم', icon: 'coin', cat: 'exec',
              holder: 'رئيس المصلحة: — —', desc: 'تُعدّ ميزانية البلدية، تتابع الصفقات العمومية، وتحصّل الرسوم المحلية بكل شفافية.',
              tasks: ['الميزانية والحساب الإداري', 'الصفقات والمشتريات العمومية', 'تحصيل الرسوم وتسليم الوصول'],
              children: [
                { title: 'مكتب الميزانية والصفقات', sub: 'procurement', icon: 'coin', cat: 'exec', holder: '— —', desc: 'إعداد الميزانية ومتابعة تنفيذ الصفقات والمشاريع.', tasks: ['إعداد الميزانية', 'لجان الصفقات'], children: [] },
                { title: 'مكتب التحصيل والممتلكات', sub: 'رسوم وأملاك بلدية', icon: 'doc', cat: 'exec', holder: '— —', desc: 'تحصيل الرسوم، تأجير الأملاك البلدية، وجرد الممتلكات.', tasks: ['الرسوم المحلية', 'جرد الأملاك'], children: [] }
              ] },
            { title: 'مصلحة الشؤون الاجتماعية والثقافية والرياضية', sub: 'تضامن • ثقافة • شباب', icon: 'heart', cat: 'service',
              holder: 'رئيس المصلحة: — —', desc: 'مساعدات الفئات الهشة، التنشيط الثقافي، والرياضة المدرسية والجمعيات.',
              tasks: ['المساعدات والمنح الاجتماعية', 'الجمعيات الثقافية والرياضية', 'فعاليات تراثية بجولات القصبة'],
              children: [
                { title: 'مكتب العمل الاجتماعي', sub: 'مساعدات ومنح', icon: 'heart', cat: 'service', holder: '— —', desc: 'دراسة ملفات الإعانة ومنحة التضامن بالتنسيق مع مديرية النشاط الاجتماعي.', tasks: ['ملفات المساعدات', 'تحقيقات اجتماعية'], children: [] },
                { title: 'مكتب الثقافة والتراث والجمعيات', sub: 'تنشيط وفعاليات', icon: 'leaf', cat: 'service', holder: '— —', desc: 'تنظيم الفعاليات الثقافية ودعم الجمعيات وحماية الموروث المادي واللامادي.', tasks: ['تظاهرات تراثية', 'اعتماد ودعم الجمعيات'], children: [] }
              ] },
            { title: 'مكتب استقبال المواطنين والاتصال', sub: 'شكاوى • اقتراحات • الموقع الإلكتروني ⭐', icon: 'chat', cat: 'service',
              holder: '— —', desc: 'البوابة الأولى للمواطن: يستقبل رسائل الموقع وتبليغات الشارع، يوجّهها للمصلحة المختصة، ويتابع الرد خلال 48 ساعة عبر لوحة المتابعة.',
              tasks: ['استقبال الشكاوى والتبليغات (الموقع + حضورياً)', 'توجيه المواطنين للشبابيك المختصة', 'إدارة الموقع الرسمي وصفحة الأخبار'],
              children: [
                { title: 'خلية الإعلام والاتصال الرقمي', sub: 'الموقع • التواصل الاجتماعي', icon: 'chat', cat: 'service', holder: '— —', desc: 'يُدير الموقع الرسمي ولوحة رسائل المواطنين، ويرد على الاستفسارات الرقمية.', tasks: ['الموقع الرسمي', 'الردود الرقمية خلال 48 ساعة'], children: [] }
              ] },
            { title: 'مصلحة حفظ التراث والبيئة والنظافة', sub: 'القصبة العتيقة • نظافة • إنارة', icon: 'leaf', cat: 'service',
              holder: 'رئيس المصلحة: — —', desc: 'تحمي النسيج المصنّف لدى اليونسكو، وتسهر على نظافة الأزقة والإنارة العمومية والمساحات.',
              tasks: ['حماية المعالم والقصور العثمانية', 'النظافة وجمع النفايات', 'الإنارة العمومية والمحافظة على الطابع'],
              children: [
                { title: 'فرقة حماية التراث', sub: 'معاينات وترميم', icon: 'leaf', cat: 'service', holder: '— —', desc: 'معاينة التعديات على المعالم ومتابعة ورشات الترميم مع الوكالة الوطنية.', tasks: ['معاينات ميدانية', 'تنسيق الترميمات'], children: [] },
                { title: 'فرقة النظافة والإنارة', sub: 'بيئة وصيانة يومية', icon: 'wrench', cat: 'service', holder: '— —', desc: 'نظافة يومية للأزقة والساحات وصيانة الإنارة العمومية الذكية.', tasks: ['جمع النفايات اليومي', 'إصلاح الإنارة'], children: [] }
              ] }
          ]
        }
      ]
    }
  ]
};

/* ===== الأيقونة الافتراضية حسب الفئة ===== */
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let nodeSeq = 0;
function renderNode(n) {
  const id = 'n' + (++nodeSeq);
  n._id = id;
  const kids = n.children && n.children.length ? n.children : [];
  return `<li class="cat-${n.cat}${kids.length ? '' : ' leaf'}">
    <button class="node-btn" data-id="${id}" type="button">
      <span class="node-ic">${svg(IC[n.icon] || IC.doc)}</span>
      <span class="node-txt"><strong>${esc(n.title)}</strong><small>${esc(n.sub)}</small></span>
      ${kids.length ? `<span class="children-count">${kids.length}</span><span class="toggle" aria-hidden="true">▾</span>` : ''}
    </button>
    ${kids.length ? `<ul class="children">${kids.map(renderNode).join('')}</ul>` : ''}
  </li>`;
}
const byId = {};
(function index(n) { byId[n._id] = n; (n.children || []).forEach(index); })(ORG);
document.getElementById('orgTree').innerHTML = `<ul class="tree">${renderNode(ORG)}</ul>`;
(function index2(n) { byId[n._id] = n; (n.children || []).forEach(index2); })(ORG);

/* ===== اختيار عقدة وعرض التفاصيل ===== */
const detail = document.getElementById('orgDetail');
function selectNode(id, scroll = false) {
  document.querySelectorAll('.node-btn').forEach(b => b.classList.toggle('selected', b.dataset.id === id));
  const n = byId[id];
  if (!n) return;
  const catLabel = { elect: 'سلطة منتخبة', exec: 'إدارة تنفيذية', service: 'مصلحة خدمات للمواطنين' }[n.cat];
  detail.innerHTML = `
    <span class="badge ${n.cat === 'elect' ? 'badge-gold' : ''}">${catLabel}</span>
    <h3 style="margin-top:10px">${esc(n.title)}</h3>
    <p class="muted" style="margin:0">${esc(n.sub)}</p>
    <div class="holder"><strong>المسؤول:</strong> ${esc(n.holder || '— —')}<br>
      <span class="muted">التواصل: عبر مقر البلدية أو نموذج رسائل المواطنين في الموقع</span></div>
    <p>${esc(n.desc)}</p>
    <strong>أبرز المهام:</strong>
    <ul>${(n.tasks || []).map(t => `<li>${esc(t)}</li>`).join('')}</ul>
    ${n.children && n.children.length ? `<strong>المصالح/المكاتب التابعة:</strong><ul>${n.children.map(c => `<li>${esc(c.title)}</li>`).join('')}</ul>` : ''}
    <a class="btn btn-green btn-sm" href="index.html#citizen" style="margin-top:8px">مراسلة هذه المصلحة عبر نموذج المواطنين</a>`;
  if (scroll) detail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
document.getElementById('orgTree').addEventListener('click', (e) => {
  const btn = e.target.closest('.node-btn');
  if (!btn) return;
  const li = btn.parentElement;
  const isToggleArea = e.target.closest('.toggle') || e.target.classList.contains('toggle');
  if (li.querySelector(':scope > .children')) {
    if (isToggleArea || e.target === btn) { /* النقر على البطاقة يطوي/يفتح أيضاً */ }
    li.classList.toggle('collapsed');
  }
  selectNode(btn.dataset.id, window.innerWidth <= 920);
});

/* ===== توسيع / طي الكل ===== */
const allLis = () => [...document.querySelectorAll('#orgTree li')];
document.getElementById('expandAll').addEventListener('click', () =>
  allLis().forEach(li => li.classList.remove('collapsed')));
document.getElementById('collapseAll').addEventListener('click', () =>
  allLis().forEach(li => { if (li.querySelector(':scope > .children')) li.classList.add('collapsed'); }));
document.getElementById('printOrg').addEventListener('click', () => window.print());

/* ===== البحث: يوسّع الكل ويُظلّل المطابقات ===== */
const searchEl = document.getElementById('orgSearch');
searchEl.addEventListener('input', () => {
  const q = searchEl.value.trim();
  document.querySelectorAll('.node-btn.match').forEach(b => b.classList.remove('match'));
  document.getElementById('orgNoResult').hidden = true;
  if (!q) return;
  allLis().forEach(li => li.classList.remove('collapsed'));
  let found = 0;
  Object.values(byId).forEach(n => {
    if ((n.title + ' ' + n.sub + ' ' + (n.tasks || []).join(' ')).includes(q)) {
      found++;
      const btn = document.querySelector(`.node-btn[data-id="${n._id}"]`);
      if (btn) btn.classList.add('match');
    }
  });
  document.getElementById('orgNoResult').hidden = found > 0;
  if (!found) document.getElementById('orgNoResult').hidden = false;
});

/* الحالة الافتراضية: مفتوح حتى الأمين العام، مطويّ أفرع المصالح الأعمق */
(function collapseDeep() {
  document.querySelectorAll('#orgTree li').forEach(li => {
    let d = 0, el = li;
    while (el && el.parentElement && el.parentElement.classList.contains('children')) { d++; el = el.parentElement.closest('li'); }
    if (d >= 2 && li.querySelector(':scope > .children')) li.classList.add('collapsed');
  });
})();

/* الوضع الليلي (نفس اختيار الصفحة الرئيسية) */
const themeBtnOrg = document.getElementById('themeToggleOrg');
if (themeBtnOrg) {
  const MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>';
  const SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const syncOrg = () => {
    const dark = document.documentElement.dataset.theme === 'dark';
    themeBtnOrg.innerHTML = dark ? SUN : MOON;
    themeBtnOrg.title = dark ? 'الوضع النهاري' : 'الوضع الليلي';
  };
  themeBtnOrg.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('casbah_theme', next); } catch (e) { /* تجاهل */ }
    syncOrg();
  });
  syncOrg();
}

document.getElementById('orgYear').textContent = new Date().getFullYear();
selectNode(ORG._id);
