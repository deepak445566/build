import { appendFile } from 'node:fs/promises';
import { interests, site } from '@/lib/site';

const fail = (status: number, error: string) => Response.json({ error }, { status });

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') return fail(400, 'The form was empty.');
  const read = (key: string, max: number) => (typeof body[key] === 'string' ? body[key].trim().slice(0, max) : '');
  if (read('website', 10)) return Response.json({ ok: true }); // filled only by bots

  const labels = { firstName: 'first name', lastName: 'last name', jobTitle: 'job title', company: 'company', email: 'email', phone: 'phone', location: 'where the building is', message: 'about the building' };
  const answers = Object.fromEntries(Object.keys(labels).map((key) => [key, read(key, key === 'message' ? 4000 : 200)]));
  const missing = Object.entries(labels).filter(([key]) => !answers[key]).map(([, label]) => label);
  if (missing.length) return fail(400, `Please fill in: ${missing.join(', ')}.`);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers.email)) return fail(400, 'Please check the email address.');
  const ticked: unknown[] = Array.isArray(body.interest) ? body.interest : [];
  const entry = { ...answers, interest: interests.map(({ name }) => name).filter((name) => ticked.includes(name)), marketingConsent: body.consent === true, at: new Date().toISOString() };

  const notSent = `Your request could not be sent. Please email ${site.email}.`;
  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (webhook) {
    const reply = await fetch(webhook, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(entry), signal: AbortSignal.timeout(10000) }).catch(() => null);
    return reply?.ok ? Response.json({ ok: true }) : fail(502, notSent);
  }
  // On your own computer, requests are saved next to the app so the form can be tried out.
  if (process.env.NODE_ENV === 'development') {
    await appendFile('enquiries.jsonl', `${JSON.stringify(entry)}\n`);
    return Response.json({ ok: true });
  }
  return fail(503, notSent);
}
