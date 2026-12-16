const test = require('node:test');
const assert = require('node:assert');
const { createApp } = require('../src/app');

test('post, list and delete over HTTP', async t => {
  const server = createApp().listen(0);
  t.after(() => server.close());
  const url = `http://127.0.0.1:${server.address().port}/api/notices`;
  const post = body => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  assert.strictEqual((await post({})).status, 400);
  const created = await post({ title: 'Study night', body: 'Library, 7pm' });
  assert.strictEqual(created.status, 201);
  const { id } = await created.json();
  assert.strictEqual((await (await fetch(url)).json()).length, 1);
  assert.strictEqual((await fetch(`${url}/${id}`, { method: 'DELETE' })).status, 204);
});
