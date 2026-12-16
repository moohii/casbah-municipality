// PATCH /api/admin/messages/:code — تحديث حالة الرسالة وردّ البلدية (للموظفين)
const lib = require('../../_lib');

module.exports = async (req, res) => {
  if (!lib.isAdmin(req)) return lib.send(res, 401, { ok: false, error: 'كلمة سر غير صحيحة.' });
  if (req.method !== 'PATCH') return lib.send(res, 405, { ok: false, error: 'Method not allowed' });
  const b = lib.parseBody(req);
  const code = String((req.query && req.query.code) || '').toUpperCase();
  const patch = {};
  if (b.status && lib.STATUSES.includes(b.status)) patch.status = b.status;
  if (typeof b.reply === 'string') patch.reply = b.reply.trim().slice(0, 2000);
  const m = await lib.updateMessage(code, patch).catch(() => null);
  if (!m) return lib.send(res, 404, { ok: false, error: 'الرسالة غير موجودة.' });
  return lib.send(res, 200, { ok: true, message: m });
};
