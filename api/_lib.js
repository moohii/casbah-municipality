// مكتبة مشتركة لدوال Vercel — التخزين (Upstash Redis) + الإشعارات (بريد Resend / تيليغرام)
// تُضبط عبر متغيرات بيئة في لوحة Vercel (Project Settings → Environment Variables). بدونها لا تُحفظ الرسائل.
const crypto = require('crypto');

const STATUSES = ['جديدة', 'قيد الدراسة', 'بانتظار رد المواطن', 'تمت المعالجة', 'مغلقة'];
const CATEGORIES = ['شكوى', 'طلب خدمة', 'تبليغ عن خطر', 'اقتراح', 'استفسار عام'];
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'casbah2026';
let STORE_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '';
let STORE_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
// Vercel الحديث (Storage → Upstash) يحقن REDIS_URL بصيغة rediss://default:<token>@<host>:6379
// نحوّلها إلى عنوان REST: https://<host> بنفس التوكن (Bearer)
if ((!STORE_URL || !STORE_TOKEN) && process.env.REDIS_URL) {
  try {
    const u = new URL(process.env.REDIS_URL);
    const port = u.port && u.port !== '6379' && u.port !== '6380' ? `:${u.port}` : '';
    STORE_URL = `${u.protocol === 'redis:' ? 'http' : 'https'}://${u.hostname}${port}`;
    STORE_TOKEN = decodeURIComponent(u.password || '');
  } catch { /* يُترك فارغاً ← storeConfigured() = false */ }
}

// تخزين ذاكري للاختبار المحلي فقط (CASBAH_MEMORY_STORE=1) — لا يُستخدم في الإنتاج
const mem = { msgs: new Map(), codes: [] };
const useMemory = process.env.CASBAH_MEMORY_STORE === '1';
const storeConfigured = () => Boolean(STORE_URL && STORE_TOKEN) || useMemory;

async function redis(cmd, ...args) {
  const url = `${STORE_URL.replace(/\/$/, '')}/${cmd}/${args.map(a => encodeURIComponent(a)).join('/')}`;
  const r = await fetch(url, { headers: { Authorization: `Bearer ${STORE_TOKEN}` } });
  if (!r.ok) throw new Error(`Redis ${cmd} HTTP ${r.status}`);
  const json = await r.json();
  return json.result;
}
async function saveMessage(msg) {
  if (useMemory) { mem.msgs.set(msg.code, msg); mem.codes.unshift(msg.code); return true; }
  if (!STORE_URL || !STORE_TOKEN) return false;
  await redis('SET', `casbah:msg:${msg.code}`, JSON.stringify(msg));
  await redis('LPUSH', 'casbah:codes', msg.code);
  return true;
}
async function getMessage(code) {
  if (useMemory) return mem.msgs.get(code) || null;
  if (!STORE_URL || !STORE_TOKEN) return null;
  const raw = await redis('GET', `casbah:msg:${code}`);
  return raw ? JSON.parse(raw) : null;
}
async function listMessages() {
  if (useMemory) return mem.codes.map(c => mem.msgs.get(c)).filter(Boolean);
  if (!STORE_URL || !STORE_TOKEN) return [];
  const codes = await redis('LRANGE', 'casbah:codes', '0', '999');
  const items = await Promise.all((codes || []).map(c => getMessage(c)));
  return items.filter(Boolean);
}
async function updateMessage(code, patch) {
  const m = await getMessage(code);
  if (!m) return null;
  Object.assign(m, patch, { updatedAt: new Date().toISOString() });
  if (useMemory) { mem.msgs.set(code, m); return m; }
  await redis('SET', `casbah:msg:${code}`, JSON.stringify(m));
  return m;
}

/* ===== إشعارات فورية (لا تُفشل الحفظ إن تعذّرت) ===== */
async function notifyByEmail(msg) {
  const key = process.env.RESEND_API_KEY, to = process.env.NOTIFY_EMAIL;
  if (!key || !to) return false;
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.FROM_EMAIL || 'onboarding@resend.dev',
        to: [to],
        subject: `[${msg.code}] رسالة جديدة: ${msg.subject}`,
        text: `رسالة مواطن جديدة عبر موقع بلدية القصبة\n\nرقم المتابعة: ${msg.code}\nالنوع: ${msg.category}\nالاسم: ${msg.name}\nللتواصل: ${msg.contact}\nالموضوع: ${msg.subject}\nالحي/الشارع: ${msg.location || '—'}\n\n${msg.message}\n\n— تابعها وردّ عليها من لوحة الموظفين: /admin.html`
      })
    });
    return r.ok;
  } catch { return false; }
}
async function notifyByTelegram(msg) {
  const token = process.env.TELEGRAM_BOT_TOKEN, chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return false;
  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId, disable_web_page_preview: true,
        text: `🔔 رسالة مواطن جديدة [${msg.code}]\nالنوع: ${msg.category}\nالموضوع: ${msg.subject}\nمن: ${msg.name} (${msg.contact})\n${msg.location ? 'المكان: ' + msg.location + '\n' : ''}\n${msg.message.slice(0, 800)}`
      })
    });
    return r.ok;
  } catch { return false; }
}
async function notifyAll(msg) {
  const [email, telegram] = await Promise.all([notifyByEmail(msg), notifyByTelegram(msg).catch(() => false)]);
  return { email, telegram };
}

/* ===== أدوات مشتركة ===== */
const clean = (v, max) => String(v ?? '').trim().slice(0, max);
function makeCode() {
  return `CAS-${new Date().getFullYear()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
}
function parseBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'string') { try { return JSON.parse(req.body); } catch { return {}; } }
  return req.body;
}
function isAdmin(req) { return (req.headers || {})['x-admin-password'] === ADMIN_PASSWORD; }
function send(res, code, obj) { return res.status(code).json(obj); }

module.exports = {
  STATUSES, CATEGORIES, ADMIN_PASSWORD, storeConfigured,
  saveMessage, getMessage, listMessages, updateMessage,
  notifyAll, clean, makeCode, parseBody, isAdmin, send
};
