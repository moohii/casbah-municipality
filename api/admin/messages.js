// GET /api/admin/messages — قائمة الرسائل للموظفين (محمية بكلمة ADMIN_PASSWORD)
const lib = require('../_lib');

module.exports = async (req, res) => {
  if (!lib.isAdmin(req)) return lib.send(res, 401, { ok: false, error: 'كلمة سر غير صحيحة.' });
  const messages = await lib.listMessages().catch(() => []);
  return lib.send(res, 200, { ok: true, count: messages.length, messages });
};
