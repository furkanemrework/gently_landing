import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';
const attempts = new Map<string, { count: number; until: number }>();

export async function POST(request: NextRequest) {
  const fail = (message: string, status: number) => NextResponse.json({ error: message }, { status });
  const origin = request.headers.get('origin');
  try {
    if (!origin || new URL(origin).host !== request.headers.get('host')) return fail('Invalid origin.', 403);
  } catch { return fail('Invalid origin.', 403); }
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  const now = Date.now();
  for (const [key, value] of attempts) if (value.until < now) attempts.delete(key);
  const limit = attempts.get(ip) || { count: 0, until: now + 60_000 };
  if (limit.count >= 5) return fail('Please wait a minute before trying again.', 429);
  limit.count++;
  attempts.set(ip, limit);
  if (!request.headers.get('content-type')?.includes('application/json')) return fail('Invalid request.', 415);
  const raw = await request.text();
  if (raw.length > 8000) return fail('Request too large.', 413);
  let data: Record<string, unknown>;
  try { data = JSON.parse(raw); } catch { return fail('Invalid request.', 400); }
  if (!data || typeof data !== 'object') return fail('Invalid request.', 400);
  const field = (key: string, max = 600) => typeof data[key] === 'string' && (data[key] as string).trim().length <= max ? (data[key] as string).trim() : '';
  const type = field('type');
  const company = field('company', 160);
  const email = field('email', 254);
  const name = field('name', 120);
  const domain = field('domain', 253);
  const sector = field('sector', 120);
  const icp = field('icp');
  const country = field('country');
  const quantity = field('quantity');
  const period = field('period', 160);
  const recommendations = field('recommendations', 300);
  if (!['demo', 'letter', 'trends'].includes(type) || (type !== 'trends' && !company)) return fail('Please complete the required fields.', 400);
  if (type === 'trends' && (!sector || !icp || !period)) return fail('Please complete your industry, ICP and sending window.', 400);
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (type === 'trends' && !validEmail) return fail('Please enter a valid email address.', 400);
  if (type === 'demo' && (!name || !validEmail || data.consent !== true)) return fail('Please enter your details and consent.', 400);
  if (type === 'letter' && (!/^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/.*)?$/i.test(domain) || !sector || !icp || !['EE', 'DE', 'FR', 'NL', 'GB', 'TR'].includes(country) || !['10', '25', '50', '100', '250', '500'].includes(quantity))) return fail('Please complete your company and send details.', 400);
  let preference = '';
  if (type === 'demo') {
    const timeZone = field('timeZone', 80);
    const start = new Date(field('startsAt', 30));
    const invalidTime = () => fail('Please choose a valid upcoming weekday time.', 400);
    if (!timeZone || !Number.isFinite(start.getTime()) || start.getTime() <= now ||
        start.getTime() > now + 60 * 86400000 || start.getSeconds() || start.getMilliseconds()) return invalidTime();
    try {
      const format = new Intl.DateTimeFormat('en-GB', {
        timeZone, weekday: 'short', year: 'numeric', month: 'short', day: 'numeric',
        hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
      });
      const parts = Object.fromEntries(format.formatToParts(start).map(part => [part.type, part.value]));
      if (['Sat', 'Sun'].includes(parts.weekday) || +parts.hour < 9 || +parts.hour >= 17 ||
          !['00', '30'].includes(parts.minute)) return invalidTime();
      preference = `${format.format(start)} (${timeZone})\nUTC: ${start.toISOString()}`;
    } catch { return invalidTime(); }
  }
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEADS_TO_EMAIL;
  const from = process.env.LEADS_FROM_EMAIL;
  if (!key || !to || !from) return fail('Email service is not configured. Please try later.', 503);
  const text = type === 'demo'
    ? `New Gently demo request\n\nName: ${name}\nCompany: ${company}\nEmail: ${email}\nContact consent: Yes\n\nPreferred time: ${preference}\nDuration: 30 minutes\nPlease reply to confirm the meeting.`
    : type === 'trends'
    ? `New Gently trends submission\n\nEmail: ${email}\nIndustry: ${sector}\nTarget ICP: ${icp}\nSending window: ${period}\nSuggested countries (client-provided): ${recommendations || 'Not provided'}\n\nSource: /trends\nEditorial planning suggestions only, not live market data.`
    : `New Gently letter request\n\nCompany: ${company}\nDomain: ${domain}\nIndustry: ${sector}\nICP: ${icp}\nDestination: ${country}\nNumber of sends: ${quantity}\n\nRequest only; no shipments have been booked.`;
  try {
    const result = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [to], subject: type === 'demo' ? 'Gently: New demo request' : type === 'trends' ? 'Gently: New trends submission' : 'Gently: New letter request', text, ...(type === 'demo' || type === 'trends' ? { reply_to: email } : {}) }),
      signal: AbortSignal.timeout(15000),
    });
    if (!result.ok) return fail('We could not send your request. Please try again shortly.', 502);
    return NextResponse.json({ ok: true });
  } catch { return fail('We could not send your request. Please try again shortly.', 502); }
}
