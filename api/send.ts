// Vercel function behind the website forms: validates a submission and emails it via Resend.

const FROM = 'Konnect Website <website@konnectsolution.com.np>';
const INQUIRY_TO = 'santosh.mishra@konnectsolution.com.np';
const CAREERS_TO = 'info@konnectsolution.com.np';

const MAX_CV_BYTES = 3 * 1024 * 1024;
const MAX_MESSAGE_LENGTH = 5000;
const SEND_FAILED = 'We could not send your message right now.';

interface Email {
  to: string;
  subject: string;
  lines: string[];
  attachments?: { filename: string; content: string }[];
}

class InvalidInput extends Error {}

const fail = (status: number, error: string) => Response.json({ error }, { status });

const rawText = (data: FormData, key: string) => {
  const value = data.get(key);
  return typeof value === 'string' ? value.trim() : '';
};

/** Reads a single-line field. Line breaks are collapsed so they can't reach the subject. */
const line = (data: FormData, key: string) => {
  const value = rawText(data, key).replace(/\s+/g, ' ');
  if (value.length > 200) throw new InvalidInput('One of the fields is too long.');
  return value;
};

function buildInquiry(data: FormData, name: string, email: string): Email {
  const service = line(data, 'service');
  const message = rawText(data, 'message');
  if (message.length < 10) throw new InvalidInput('Please share a brief overview of your project.');
  if (message.length > MAX_MESSAGE_LENGTH) {
    throw new InvalidInput(`Please keep your message under ${MAX_MESSAGE_LENGTH} characters.`);
  }
  return {
    to: INQUIRY_TO,
    subject: `Project & RFP Inquiry: ${service || 'General'} — ${name}`,
    lines: [
      `Full Name: ${name}`,
      `Organization: ${line(data, 'organization') || '-'}`,
      `Work Email: ${email}`,
      `Phone Number: ${line(data, 'phone') || '-'}`,
      `Primary Scope: ${service || '-'}`,
      '',
      'Project Scope & Location:',
      message,
    ],
  };
}

async function buildCareers(data: FormData, name: string, email: string): Promise<Email> {
  const interest = line(data, 'interest');
  if (!interest) throw new InvalidInput('Please select an area of interest.');

  const cv = data.get('cv');
  const hasCv = cv instanceof File && cv.size > 0;
  if (hasCv && !/\.(pdf|docx?)$/i.test(cv.name)) {
    throw new InvalidInput('Please upload your CV as a PDF or Word file.');
  }
  if (hasCv && cv.size > MAX_CV_BYTES) throw new InvalidInput('Your CV must be 3 MB or smaller.');

  return {
    to: CAREERS_TO,
    subject: `Career Interest: ${interest} — ${name}`,
    lines: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Area of Interest: ${interest}`,
      `CV: ${hasCv ? 'attached' : 'not provided'}`,
    ],
    attachments: hasCv
      ? [{ filename: cv.name, content: Buffer.from(await cv.arrayBuffer()).toString('base64') }]
      : undefined,
  };
}

async function buildEmail(data: FormData, name: string, email: string): Promise<Email> {
  const form = rawText(data, 'form');
  if (form === 'inquiry') return buildInquiry(data, name, email);
  if (form === 'careers') return buildCareers(data, name, email);
  throw new InvalidInput('Unknown form.');
}

export async function POST(request: Request): Promise<Response> {
  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return fail(400, 'Invalid form submission.');
  }

  // Hidden field that only bots fill in. Report success so they don't adapt.
  if (rawText(data, 'website')) return Response.json({ ok: true });

  let message: Email;
  let replyTo: string;
  try {
    const name = line(data, 'name');
    replyTo = line(data, 'email');
    if (!name) throw new InvalidInput('Please enter your name.');
    if (!/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(replyTo)) {
      throw new InvalidInput('Please enter a valid email address.');
    }
    message = await buildEmail(data, name, replyTo);
  } catch (error) {
    if (error instanceof InvalidInput) return fail(400, error.message);
    throw error;
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('RESEND_API_KEY is not set');
    return fail(500, SEND_FAILED);
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: FROM,
        // While testing, FORM_TEST_TO receives both forms instead of the real recipients.
        to: [process.env.FORM_TEST_TO?.trim() || message.to],
        reply_to: replyTo,
        subject: message.subject,
        text: message.lines.join('\n'),
        attachments: message.attachments,
      }),
      signal: AbortSignal.timeout(9000),
    });
    if (!response.ok) {
      console.error('Resend rejected the email', response.status, await response.text());
      return fail(502, SEND_FAILED);
    }
  } catch (error) {
    console.error('Could not reach Resend', error);
    return fail(502, SEND_FAILED);
  }

  return Response.json({ ok: true });
}
