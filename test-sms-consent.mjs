import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('./sms-consent/index.html', import.meta.url), 'utf8');

for (const requiredText of [
  'Phone verification and SMS consent',
  'Send code',
  'Message and data rates may apply',
  'Reply STOP to opt out or HELP for help',
  'We do not send marketing messages through this verification flow',
]) {
  assert.ok(html.includes(requiredText), `Missing required consent copy: ${requiredText}`);
}

assert.match(html, /href="\.\.\/"[^>]*>Privacy Policy<\/a>/);
assert.match(html, /mailto:brett@theforgetmenotapp\.com/);
