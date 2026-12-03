const test = require('node:test');
const assert = require('node:assert');
const app = require('./app');

test('GET /api/hello returns greeting JSON', async () => {
  const server = app.listen(0);
  const { port } = server.address();

  try {
    const res = await fetch(`http://localhost:${port}/api/hello?name=Developer`);
    const data = await res.json();

    assert.strictEqual(res.status, 200);
    assert.deepStrictEqual(data, { message: 'Hello, Developer!' });
  } finally {
    server.close();
  }
});
