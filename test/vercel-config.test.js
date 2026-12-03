const test = require('node:test');
const assert = require('node:assert');
const cfg = require('../vercel.json');

const find = (source, key) =>
  cfg.headers.find(h => h.source === source)?.headers.find(h => h.key === key)?.value;

test('noindex header on all paths', () => {
  assert.strictEqual(find('/(.*)', 'X-Robots-Tag'), 'noindex');
});
test('no-store on data', () => {
  assert.strictEqual(find('/data/(.*)', 'Cache-Control'), 'no-store');
});
test('cleanUrls', () => assert.strictEqual(cfg.cleanUrls, true));
