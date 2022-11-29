import { WebSocketServer } from 'ws';
import { Observable, Subject } from 'rxjs';
import { Worker } from 'node:worker_threads';
import { basename } from 'node:path';
import { fileURLToPath } from 'node:url';

class SocketHandler {
  #port;
  #connections;
  #server;
  #stream;

  /**
    * Constructor for the SocketHandler
    * @param port is the port to use
    */
  constructor(port) {
    this.#port = port;
    this.#connections = new Subject();
    this.#stream = new Subject();

    this.#server = new WebSocketServer({
      port: this.#port
    });

    this.#connections
      .subscribe(e => this.#listenToSocket(e))
  }

  connect() {
    this.#server.on('connection', (socket) => {
      console.log('------')
      new Observable(e => e.next(socket))
        .subscribe(this.#connections);
    })
  }

  close() {
    this.#server.complete();
    this.#connections.complete();
  }

  #listenToSocket(socket) {
    new Observable(em => {
      socket.on('message', msg => {
        var msg = JSON.parse(msg);
        em.next(msg)
      })
    })
      .subscribe(e => this.#stream.next(e))

    this.#stream
      .subscribe(event => socket.send(JSON.stringify(event)));
  }
}

export function getSocket(port) {
  const __filename = basename(fileURLToPath(import.meta.url));
  console.log(__filename);
  console.log(port)
  const worker = new SocketHandler(port);
  // const worker = new Worker(__filename, new SocketHandler(port).connect());
  // worker.on('message', resolve);
  // worker.on('error', reject);
  // worker.on('exit', (code) => {
  //   if (code !== 0)
  //     reject(new Error(`Worker stopped with exit code ${code}`));
  // });
  return worker;
}
