// بلدية القصبة — خادم استقبال رسائل المواطنين (بدون أي مكتبات خارجية)
// التشغيل: node server.js   |  المنفذ: PORT (الافتراضي 3000)
// كلمة سر لوحة المتابعة: ADMIN_PASSWORD (غيّرها قبل أي نشر عام!)
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'casbah2026';
if (!process.env.ADMIN_PASSWORD) {
  console.warn('[تحذير] ADMIN_PASSWORD غير مضبوطة — تُستخدم كلمة السر الافتراضية. غيّرها قبل النشر: $env:ADMIN_PASSWORD="سرّك" (PowerShell)');
}
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'messages.json');
const ROOT = __dirname;
const STATUSES = ['جديدة', 'قيد الدراسة', 'بانتظار رد المواطن', 'تمت المعالجة', 'مغلقة'];
const CATEGORIES = ['شكوى', 'طلب خدمة', 'تبليغ عن خطر', 'اقتراح', 'استفسار عام'];

fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, '[]\n', 'utf8');

let writeQueue = Promise.resolve();
function loadMessages() {
  try { return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); } catch { return []; }
}
function saveMessages(list) {
  writeQueue = writeQueue.then(() => new Promise((resolve) => {
    const tmp = DATA_FILE + '.tmp';
    fs.writeFile(tmp, JSON.stringify(list, null, 2), 'utf8', (err) => {
      if (err) { console.error(err); resolve(); return; }
      fs.rename(tmp, DATA_FILE, () => resolve());
    });
  }));
  return writeQueue;
}
function makeCode() {
  const rand = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `CAS-${new Date().getFullYear()}-${rand}`;
}
function sendJson(res, code, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(body);
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (c) => { data += c; if (data.length > 512 * 1024) req.destroy(); });
    req.on('end', () => { try { resolve(JSON.parse(data || '{}')); } catch (e) { reject(e); } });
    req.on('error', reject);
  });
}
const clean = (v, max) => String(v ?? '').trim().slice(0, max);

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.md': 'text/plain; charset=utf-8'
};

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = decodeURIComponent(url.pathname);

  // ---- API: استقبال رسالة مواطن ----
  if (req.method === 'POST' && pathname === '/api/messages') {
    try {
      const b = await readBody(req);
      if (b._hp) return sendJson(res, 201, { ok: true, code: makeCode(), note: 'تم الاستلام' }); // مصيدة سبام
      const name = clean(b.name, 80), contact = clean(b.contact, 120);
      const category = CATEGORIES.includes(b.category) ? b.category : 'استفسار عام';
      const subject = clean(b.subject, 140), message = clean(b.message, 4000);
      const location = clean(b.location, 160);
      if (name.length < 2 || contact.length < 6 || subject.length < 3 || message.length < 10) {
        return sendJson(res, 400, { ok: false, error: 'يرجى ملء الاسم والهاتف/البريد والموضوع ونص رسالة لا تقل عن 10 أحرف.' });
      }
      const list = loadMessages();
      let code; do { code = makeCode(); } while (list.some(m => m.code === code));
      const record = {
        code, name, contact, category, subject, message, location,
        status: 'جديدة', reply: '', createdAt: new Date().toISOString(),
        source: req.headers['user-agent'] ? 'الموقع الرسمي' : 'api'
      };
      list.unshift(record);
      await saveMessages(list);
      return sendJson(res, 201, { ok: true, code, status: record.status, createdAt: record.createdAt });
    } catch { return sendJson(res, 400, { ok: false, error: 'بيانات غير صالحة.' }); }
  }

  // ---- API: تتبّع حالة رسالة برقم المتابعة (عام، بيانات مختصرة فقط) ----
  if (req.method === 'GET' && pathname.startsWith('/api/messages/')) {
    const code = pathname.split('/')[3].toUpperCase();
    const m = loadMessages().find(x => x.code === code);
    if (!m) return sendJson(res, 404, { ok: false, error: 'لم يتم العثور على رسالة بهذا الرقم.' });
    return sendJson(res, 200, { ok: true, code: m.code, status: m.status, category: m.category, subject: m.subject, reply: m.reply || '', createdAt: m.createdAt, updatedAt: m.updatedAt || m.createdAt });
  }

  // ---- API: لوحة الموظفين (محمية بكلمة سر) ----
  const isAdmin = req.headers['x-admin-password'] === ADMIN_PASSWORD;
  if (pathname === '/api/admin/messages' && req.method === 'GET') {
    if (!isAdmin) return sendJson(res, 401, { ok: false, error: 'كلمة سر غير صحيحة.' });
    return sendJson(res, 200, { ok: true, count: loadMessages().length, messages: loadMessages() });
  }
  if (req.method === 'PATCH' && pathname.startsWith('/api/admin/messages/')) {
    if (!isAdmin) return sendJson(res, 401, { ok: false, error: 'كلمة سر غير صحيحة.' });
    try {
      const b = await readBody(req);
      const code = pathname.split('/')[4].toUpperCase();
      const list = loadMessages();
      const m = list.find(x => x.code === code);
      if (!m) return sendJson(res, 404, { ok: false, error: 'الرسالة غير موجودة.' });
      if (b.status && STATUSES.includes(b.status)) m.status = b.status;
      if (typeof b.reply === 'string') m.reply = b.reply.trim().slice(0, 2000);
      m.updatedAt = new Date().toISOString();
      await saveMessages(list);
      return sendJson(res, 200, { ok: true, message: m });
    } catch { return sendJson(res, 400, { ok: false, error: 'بيانات غير صالحة.' }); }
  }
  if (pathname === '/api/health') return sendJson(res, 200, { ok: true, service: 'casbah-municipality', time: new Date().toISOString() });

  // ---- ملفات الموقع الثابتة ----
  if (req.method !== 'GET') return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
  let filePath = path.join(ROOT, pathname === '/' ? 'index.html' : pathname);
  const blocked = ['/data', '/server.js', '/package.json', '/node_modules'];
  if (blocked.some(p => pathname === p || pathname.startsWith(p + '/'))) { res.writeHead(403); return res.end('Forbidden'); }
  if (!filePath.startsWith(ROOT)) { res.writeHead(403); return res.end('Forbidden'); }
  fs.readFile(filePath, (err, data) => {
    if (err) { res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' }); return res.end('<h1>404 — الصفحة غير موجودة</h1>'); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream' });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`\n  بلدية القصبة — الموقع يعمل على:  http://localhost:${PORT}`);
  console.log(`  لوحة متابعة رسائل المواطنين:    http://localhost:${PORT}/admin.html`);
  console.log(`  مكان حفظ الرسائل:              ${DATA_FILE}\n`);
});
