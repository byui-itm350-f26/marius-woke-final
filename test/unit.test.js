const test = require('node:test');
const assert = require('node:assert');
const { createStore } = require('../src/notices');

test('adds notices newest first', () => {
  const s = createStore();
  s.add({ title: 'A', body: 'a' }); s.add({ title: 'B', body: 'b' });
  assert.deepStrictEqual(s.list().map(n => n.title), ['B', 'A']);
});
test('rejects blank input', () => {
  assert.throws(() => createStore().add({ title: ' ', body: 'x' }), /required/);
});
test('removes a notice', () => {
  const s = createStore();
  const n = s.add({ title: 'A', body: 'a' });
  assert.strictEqual(s.remove(n.id), true);
  assert.strictEqual(s.remove(n.id), false);
});
