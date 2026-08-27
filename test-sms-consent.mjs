import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('./sms-consent/index.html', import.meta.url), 'utf8');

for (const requiredText of [
  'Verify your phone number',
  'Send code',
  'ForgetMeNot is operated and managed by Brett Gillis, who is responsible for this messaging program.',
  'Message and data rates may apply',
  'This is not marketing consent',
]) {
  assert.ok(html.includes(requiredText), `Missing required consent copy: ${requiredText}`);
}

assert.match(html, /href="\.\.\/"[^>]*>Privacy Policy<\/a>/);
assert.match(html, /href="\.\.\/terms\/"[^>]*>Terms of Service<\/a>/);
