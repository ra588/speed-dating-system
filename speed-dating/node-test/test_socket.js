import { getSocket } from '../Socket/socket.js';
import { test } from 'node:test';
import { strict as assert } from 'node:assert';

test('Synchronous getSocket-test', async (t) => {
  // This test passes because it does not throw an exception.
  const socket = getSocket('8080', '192.168.68.109', null);
  assert.strictEqual(socket, !null);
});
