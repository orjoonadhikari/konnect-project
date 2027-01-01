import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { POST } from '../api/send.ts';

const realFetch = globalThis.fetch;
let sent: any[] = [];
let resend: () => Promise<Response>;

beforeEach(() => {
  sent = [];
  process.env.RESEND_API_KEY = 're_test';
  delete process.env.FORM_TEST_TO;
  resend = async () => Response.json({ id: '1' });
  globalThis.fetch = (async (url: any, init: any) => {
    sent.push({ url: String(url), headers: init.headers, body: JSON.parse(init.body) });
    return resend();
  }) as typeof fetch;
});
afterEach(() => {
  globalThis.fetch = realFetch;
});

const inquiry = {
  form: 'inquiry',
  name: 'Asha Rai',
  email: 'asha@example.com',
  service: 'NOC',
  message: 'We need 40 km of fiber.',
};
const careers = { form: 'careers', name: 'Asha Rai', email: 'asha@example.com', interest: 'General Interest' };

function post(fields: Record<string, string | File>) {
  const body = new FormData();
  for (const [key, value] of Object.entries(fields)) body.append(key, value);
  return POST(new Request('http://localhost/api/send', { method: 'POST', body }));
}

test('inquiry goes to the inquiry inbox with reply-to set to the visitor', async () => {
  const res = await post({ ...inquiry, to: 'victim@example.com' });
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
  assert.equal(sent[0].url, 'https://api.resend.com/emails');
  assert.equal(sent[0].headers.Authorization, 'Bearer re_test');
  const { body } = sent[0];
  assert.deepEqual(body.to, ['santosh.mishra@konnectsolution.com.np']);
  assert.match(body.from, /<website@konnectsolution\.com\.np>$/);
  assert.equal(body.reply_to, 'asha@example.com');
  assert.match(body.text, /We need 40 km of fiber\./);
});

test('careers goes to the info inbox with the CV attached', async () => {
  const cv = new File(['%PDF-hello'], 'asha.pdf', { type: 'application/pdf' });
  assert.equal((await post({ ...careers, cv })).status, 200);
  const { body } = sent[0];
  assert.deepEqual(body.to, ['info@konnectsolution.com.np']);
  assert.deepEqual(body.attachments, [
    { filename: 'asha.pdf', content: Buffer.from('%PDF-hello').toString('base64') },
  ]);
});

test('FORM_TEST_TO receives both forms while it is set', async () => {
  process.env.FORM_TEST_TO = 'tester@example.com';
  assert.equal((await post(inquiry)).status, 200);
  assert.equal((await post(careers)).status, 200);
  assert.deepEqual(sent.map(({ body }) => body.to), [['tester@example.com'], ['tester@example.com']]);
});

test('careers works without a CV', async () => {
  assert.equal((await post(careers)).status, 200);
  assert.equal(sent[0].body.attachments, undefined);
});

test('invalid input is rejected and nothing is sent', async () => {
  const bad: Record<string, string | File>[] = [
    { ...inquiry, form: 'other' },
    { ...inquiry, name: ' ' },
    { ...inquiry, email: 'nope' },
    { ...inquiry, email: 'a@example.com,b@example.com' },
    { ...inquiry, message: 'short' },
    { ...inquiry, message: 'x'.repeat(5001) },
    { ...careers, interest: '' },
    { ...careers, cv: new File(['x'], 'run.exe') },
    { ...careers, cv: new File([new Uint8Array(3 * 1024 * 1024 + 1)], 'big.pdf') },
  ];
  for (const fields of bad) {
    const res = await post(fields);
    assert.equal(res.status, 400);
    assert.equal(typeof (await res.json()).error, 'string');
  }
  assert.equal(sent.length, 0);
});

test('a body that is not form data is rejected', async () => {
  const res = await POST(new Request('http://localhost/api/send', { method: 'POST', body: 'hi' }));
  assert.equal(res.status, 400);
});

test('line breaks never reach the subject', async () => {
  await post({ ...inquiry, name: 'Asha\r\nBcc: x@example.com' });
  assert.doesNotMatch(sent[0].body.subject, /[\r\n]/);
});

test('a filled trap field looks successful but sends nothing', async () => {
  const res = await post({ ...inquiry, website: 'http://spam.example' });
  assert.equal(res.status, 200);
  assert.equal(sent.length, 0);
});

test('a Resend rejection or network failure returns 502', async () => {
  resend = async () => Response.json({ message: 'bad' }, { status: 403 });
  assert.equal((await post(inquiry)).status, 502);
  resend = async () => {
    throw new Error('timeout');
  };
  assert.equal((await post(inquiry)).status, 502);
});

test('a missing API key returns 500 and sends nothing', async () => {
  delete process.env.RESEND_API_KEY;
  assert.equal((await post(inquiry)).status, 500);
  assert.equal(sent.length, 0);
});
