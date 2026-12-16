// GET /api/messages/:code — تتبع المواطن لحالة رسالته (بيانات مختصرة فقط، بلا بيانات اتصال)
const lib = require('../_lib');

module.exports = async (req, res) => {
  if (req.method !== 'GET') return lib.send(res, 405, { ok: false, error: 'Method not allowed' });
  const code = String((req.query && req.query.code) || '').toUpperCase();
  const m = await lib.getMessage(code).catch(() => null);
  if (!m) return lib.send(res, 404, { ok: false, error: 'لم يتم العثور على رسالة بهذا الرقم.' });
  return lib.send(res, 200, {
    ok: true, code: m.code, status: m.status, category: m.category, subject: m.subject,
    reply: m.reply || '', createdAt: m.createdAt, updatedAt: m.updatedAt || m.createdAt
  });
};
