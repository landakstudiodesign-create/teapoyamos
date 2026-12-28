import nodemailer from 'nodemailer';

interface ContactMessage {
  name: string;
  email: string;
  profile: string;
  message: string;
}

const MAX_BODY_LENGTH = 20_000;
const EMAIL_PATTERN = /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const readText = (value: unknown, maxLength: number): string | null => {
  if (typeof value !== 'string') return null;
  const text = value.trim();
  return text.length > 0 && text.length <= maxLength ? text : null;
};

const toSingleLine = (text: string) => text.replace(/\s+/g, ' ');

const parseMessage = (body: Record<string, unknown>): ContactMessage | null => {
  const name = readText(body.name, 100);
  const email = readText(body.email, 200);
  const profile = readText(body.profile, 60);
  const message = readText(body.message, 5000);
  if (!name || !email || !profile || !message || !EMAIL_PATTERN.test(email)) return null;
  return { name: toSingleLine(name), email, profile: toSingleLine(profile), message };
};

const parseJson = (text: string): unknown => {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
};

const LOGO_URL = 'https://www.fundacionteapoyamos.org/apple-touch-icon.png';
const BRAND_BLUE = '#155de9';

const escapeHtml = (text: string) => text.replace(/[&<>"']/g, (character) => `&#${character.charCodeAt(0)};`);

export const buildEmail = ({ name, email, profile, message }: ContactMessage) => {
  const fields = [
    ['Nombre', name],
    ['Correo', email],
    ['Escribe como', profile],
  ];
  const hint = `Tu respuesta le llegará a ${email}`;
  const replyLink = `mailto:${encodeURIComponent(email).replace('%40', '@')}?subject=${encodeURIComponent('Respuesta de la Fundación TEApoyamos')}`;
  const rows = fields
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#595959;white-space:nowrap;vertical-align:top">${label}</td><td style="padding:6px 0;font-weight:bold">${escapeHtml(value)}</td></tr>`,
    )
    .join('');

  return {
    subject: `Mensaje de la página web: ${name} (${profile})`,
    text: `DATOS DE LA PERSONA\n${fields.map(([label, value]) => `${label}: ${value}`).join('\n')}\n\nMENSAJE\n${message}\n\n${hint}`,
    html: `<div style="max-width:600px;font-family:Arial,sans-serif;font-size:16px;line-height:1.5;color:#222222">
<p style="margin:0 0 20px;font-size:20px;font-weight:bold"><img src="${LOGO_URL}" width="56" height="56" alt="" style="vertical-align:middle;margin-right:10px">TEApoyamos</p>
<h1 style="margin:0 0 24px;font-size:22px">Nuevo mensaje desde la página web</h1>
<h2 style="margin:0 0 8px;font-size:17px;color:${BRAND_BLUE}">Datos de la persona</h2>
<table role="presentation" cellpadding="0" cellspacing="0" style="font-size:16px">${rows}</table>
<h2 style="margin:24px 0 8px;font-size:17px;color:${BRAND_BLUE}">Mensaje</h2>
<div style="padding:16px;border:1px solid #d9d9d9;border-radius:8px;background:#f6f6f6;white-space:pre-wrap;overflow-wrap:anywhere">${escapeHtml(message)}</div>
<p style="margin:24px 0 0"><a href="${escapeHtml(replyLink)}" style="display:inline-block;padding:12px 20px;border-radius:8px;background:${BRAND_BLUE};color:#ffffff;font-weight:bold;text-decoration:none">Responder a ${escapeHtml(name)}</a></p>
<p style="margin:12px 0 0;font-size:14px;color:#595959">${escapeHtml(hint)}</p>
</div>`,
  };
};

const reply = (status: number) => Response.json({ ok: status === 200 }, { status });

// ponytail: honeypot only; add a Vercel Firewall rate limit if spam shows up.
export async function POST(request: Request): Promise<Response> {
  // Requiring JSON forces a CORS preflight, so other sites cannot post here from a visitor's browser.
  if (!request.headers.get('content-type')?.startsWith('application/json')) return reply(415);

  const text = await request.text();
  if (text.length > MAX_BODY_LENGTH) return reply(413);

  const body = parseJson(text);
  if (!isRecord(body)) return reply(400);
  if (body.website) return reply(200);

  const contact = parseMessage(body);
  if (!contact) return reply(400);

  const { GMAIL_USER, GMAIL_APP_PASSWORD } = process.env;
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    console.error('Contact form: GMAIL_USER or GMAIL_APP_PASSWORD is missing');
    return reply(500);
  }

  try {
    await nodemailer
      .createTransport({
        service: 'gmail',
        auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
        connectionTimeout: 8000,
        socketTimeout: 8000,
      })
      .sendMail({
        from: { name: 'Página web TEApoyamos', address: GMAIL_USER },
        to: GMAIL_USER,
        replyTo: { name: contact.name, address: contact.email },
        ...buildEmail(contact),
      });
    return reply(200);
  } catch (error: unknown) {
    console.error('Contact form: delivery failed', error instanceof Error ? error.message : 'unknown error');
    return reply(502);
  }
}
