// POST /api/messages — استقبال رسالة مواطن (Vercel Serverless Function)
// يحفظ في Redis (إن ضُبطت KV_REST_API_*)، ويرسل إشعار بريد/تيليغرام إن ضُبطت مفاتيحهما.
const lib = require('./_lib');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return lib.send(res, 405, { ok: false, error: 'Method not allowed' });
  const b = lib.parseBody(req);
  if (b._hp) return lib.send(res, 201, { ok: true, code: lib.makeCode(), status: 'جديدة' }); // مصيدة سبام

  const name = lib.clean(b.name, 80), contact = lib.clean(b.contact, 120);
  const subject = lib.clean(b.subject, 140), message = lib.clean(b.message, 4000);
  const category = lib.CATEGORIES.includes(b.category) ? b.category : 'استفسار عام';
  if (name.length < 2 || contact.length < 6 || subject.length < 3 || message.length < 10) {
    return lib.send(res, 400, { ok: false, error: 'يرجى ملء الاسم والهاتف/البريد والموضوع ونص رسالة لا تقل عن 10 أحرف.' });
  }

  const record = {
    code: lib.makeCode(), name, contact, category, subject, message,
    location: lib.clean(b.location, 160),
    status: 'جديدة', reply: '', createdAt: new Date().toISOString(), source: 'الموقع (Vercel)'
  };

  const stored = await lib.saveMessage(record).catch((e) => {
    console.error('[casbah] فشل الحفظ في Redis:', e && e.message);
    return false;
  });
  const notified = await lib.notifyAll(record);

  if (!stored && !notified.email && !notified.telegram) {
    // لا قاعدة بيانات ولا قناة إشعار مضبوطة: لا ندّعي الحفظ كذباً
    console.error('[casbah] رسالة لم تُحفظ: اضبط KV_REST_API_* أو RESEND_API_KEY/NOTIFY_EMAIL في Vercel');
    return lib.send(res, 503, { ok: false, error: 'خدمة استقبال الرسائل غير مهيأة بعد في الخادم. حاول لاحقاً أو اتصل بالبلدية مباشرة.' });
  }
  return lib.send(res, 201, { ok: true, code: record.code, status: record.status, createdAt: record.createdAt, stored, notified });
};
