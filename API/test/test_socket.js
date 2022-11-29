import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { getSocket } from '../Socket/socket.js';
import { WebSocket } from 'ws';

const socket_port = 12345;
var message = { message: "Hello" };
const socket = getSocket(socket_port);
var num = 0;

function getWSocket(test) {
  num++;
  const wsSocket = new WebSocket(`ws://localhost:${socket_port}`);

  wsSocket.onmessage = msg => {
    const gotten_message = JSON.parse(msg.data);
    test(gotten_message)
    wsSocket.close();
    num--;
    closeSocket();
  }

  wsSocket.onopen = () => {
    wsSocket.send(JSON.stringify(message));
  }

}

function closeSocket() {
  if (num === 0)
    socket.terminate();
}

test("test test", () => {
  assert.equal(1, 1);
});

test('test message', () => {
  getWSocket(gotten_message => assert.equal(gotten_message.message, message.message));
});

test('test message', () => {
  message = { message: "Goodbye" }
  getWSocket(gotten_message => assert.equal(gotten_message.message, "Goodbye"));
});
// console.log(socket);
