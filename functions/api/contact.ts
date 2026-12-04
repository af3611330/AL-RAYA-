// Cloudflare Pages Function: POST /api/contact
// Server-side validation, honeypot, optional Turnstile, and configurable email delivery (Resend-compatible HTTP API).
// Never reports success unless the email provider accepted the message.
interface Env { TURNSTILE_SECRET_KEY?: string; EMAIL_PROVIDER_API_KEY?: string; EMAIL_FROM?: string; EMAIL_TO?: string; EMAIL_API_URL?: string }
type Ctx = { request: Request; env: Env };

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max) : '');

export const onRequestPost = async ({ request, env }: Ctx): Promise<Response> => {
  const origin = request.headers.get('Origin');
  if (origin && new URL(origin).host !== new URL(request.url).host) return json({ ok: false, error: 'forbidden' }, 403);
  let data: Record<string, unknown>;
  try { data = await request.json(); } catch { return json({ ok: false, error: 'bad_request' }, 400); }

  if (clean(data.website, 100)) return json({ ok: true }); // honeypot: bots get a silent drop

  const name = clean(data.name, 100), phone = clean(data.phone, 30), email = clean(data.email, 120), service = clean(data.service, 100);
  const message = clean(data.message, 2000), type = data.type === 'business' ? 'business' : 'individual', lang = data.lang === 'ar' ? 'ar' : 'en';
  const fields: Record<string, string> = {};
  if (name.length < 2) fields.name = 'required';
  if (!/^\+?[\d\s()-]{7,20}$/.test(phone)) fields.phone = 'invalid';
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fields.email = 'invalid';
  if (message.length < 5) fields.message = 'required';
  if (Object.keys(fields).length) return json({ ok: false, error: 'validation', fields }, 422);

  if (env.TURNSTILE_SECRET_KEY) {
    const token = clean(data['cf-turnstile-response'], 2048);
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: new URLSearchParams({ secret: env.TURNSTILE_SECRET_KEY, response: token, remoteip: request.headers.get('CF-Connecting-IP') || '' }) });
    const v = (await r.json().catch(() => ({}))) as { success?: boolean };
    if (!v.success) return json({ ok: false, error: 'spam_check_failed' }, 400);
  }

  if (!env.EMAIL_PROVIDER_API_KEY || !env.EMAIL_FROM || !env.EMAIL_TO) return json({ ok: false, error: 'not_configured' }, 503);
  const subject = `${type === 'business' ? '[Quote request] ' : ''}Website inquiry: ${service || 'General'} (${lang.toUpperCase()})`;
  const html = `<h2>${esc(subject)}</h2><p><b>Name:</b> ${esc(name)}<br><b>Phone:</b> ${esc(phone)}<br><b>Email:</b> ${esc(email || '-')}<br><b>Type:</b> ${type}<br><b>Service:</b> ${esc(service || '-')}</p><p>${esc(message).replace(/\n/g, '<br>')}</p>`;
  try {
    const res = await fetch(env.EMAIL_API_URL || 'https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${env.EMAIL_PROVIDER_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: env.EMAIL_FROM, to: env.EMAIL_TO.split(',').map((s) => s.trim()), reply_to: email || undefined, subject, html }) });
    if (!res.ok) return json({ ok: false, error: 'delivery_failed' }, 502);
    return json({ ok: true });
  } catch { return json({ ok: false, error: 'delivery_failed' }, 502); }
};
export const onRequest = async () => json({ ok: false, error: 'method_not_allowed' }, 405);
