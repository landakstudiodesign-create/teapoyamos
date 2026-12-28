import assert from 'node:assert/strict';
import { afterEach, beforeEach, mock, test } from 'node:test';
import nodemailer from 'nodemailer';
import { POST } from '../api/contact.ts';

const valid = { name: 'Ana\r\nBcc: x@y.co', email: 'ana@example.com', profile: 'Familia', message: 'Hola\nGracias' };
const sendMail = mock.fn(async (_mail: Record<string, unknown>) => ({}));

const post = (body: unknown, type = 'application/json') =>
  POST(
    new Request('http://localhost/api/contact', {
      method: 'POST',
      headers: { 'content-type': type },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    }),
  );

beforeEach(() => {
  process.env.GMAIL_USER = 'inbox@example.com';
  process.env.GMAIL_APP_PASSWORD = 'test-only';
  sendMail.mock.resetCalls();
  mock.method(nodemailer, 'createTransport', () => ({ sendMail }));
  mock.method(console, 'error', () => undefined);
});

afterEach(() => mock.restoreAll());

test('delivers a valid message to the inbox with the visitor as reply-to', async () => {
  assert.equal((await post(valid)).status, 200);
  const mail = sendMail.mock.calls[0]?.arguments[0];
  assert.equal(mail?.to, 'inbox@example.com');
  assert.deepEqual(mail?.replyTo, { name: 'Ana Bcc: x@y.co', address: 'ana@example.com' });
  assert.doesNotMatch(String(mail?.subject), /[\r\n]/);
});

test('labels the message and escapes visitor text in the email', async () => {
  await post({ ...valid, message: '<img src=x onerror="a()"> & más' });
  const mail = sendMail.mock.calls[0]?.arguments[0];
  assert.match(String(mail?.text), /MENSAJE\n<img/);
  assert.match(String(mail?.html), />Mensaje<\/h2>/);
  assert.doesNotMatch(String(mail?.html), /<img src=x/);
  assert.match(String(mail?.html), /href="mailto:ana@example\.com\?subject=/);
});

test('rejects invalid input without sending', async () => {
  const cases: [unknown, string | undefined, number][] = [
    [{ ...valid, email: 'a@b.co, c@d.co' }, undefined, 400],
    [{ ...valid, message: ' ' }, undefined, 400],
    [{ ...valid, message: 'x'.repeat(5001) }, undefined, 400],
    ['x'.repeat(20_001), undefined, 413],
    ['not json', undefined, 400],
    [valid, 'text/plain', 415],
  ];
  for (const [body, type, status] of cases) assert.equal((await post(body, type)).status, status);
  assert.equal(sendMail.mock.callCount(), 0);
});

test('drops bot submissions silently', async () => {
  assert.equal((await post({ ...valid, website: 'spam' })).status, 200);
  assert.equal(sendMail.mock.callCount(), 0);
});

test('reports missing settings and delivery failures', async () => {
  sendMail.mock.mockImplementationOnce(async () => {
    throw new Error('smtp down');
  });
  assert.equal((await post(valid)).status, 502);
  delete process.env.GMAIL_APP_PASSWORD;
  assert.equal((await post(valid)).status, 500);
});
