import { WebSocketServer } from 'ws';
import { Observable, Subject, map } from 'rxjs';
import { Worker } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';
import { exit } from 'node:process';

/**
  * SocketHandler that handles listening to a socket
  * Internally uses reactive programming to handle the passing information
  * @author Sven Englsperger Raswill
  */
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

  /**
    * Method to start the socket, to add any new listeners
    */
  connect() {
    this.#server.on('connection', (socket) => {
      // console.log(socket)
      new Observable(e => e.next(socket))
        .subscribe(this.#connections);
    })
  }

  /**
    * Method to close the Socket
    */
  close() {
    this.#connections.complete();
    this.#stream.complete();
    this.#server.close();
  }

  /**
    * Methd to listen for any connections
    * @param socket is the socket to add to the internal Subject
    */
  #listenToSocket(socket) {
    new Observable(em => {
      socket.on('message', msg => {
        var new_msg = JSON.parse(msg);
        em.next(new_msg)
      })
    })
      .subscribe(e => this.#stream.next(e))

    this.#stream
      // .pipe(map(e => { console.log(e); return e; }))
      .subscribe(event => socket.send(JSON.stringify(event)));
    // .subscribe(event => socket.send(event));
  }
}

export function getSocket(port) {
  // const worker = new SocketHandler(port);
  const __filename = fileURLToPath(import.meta.url);
  const socket = new SocketHandler(port);
  const worker = new Worker(__filename, socket.connect());
  worker.on('exit', (code) => {
    if(code === 0)
      socket.close();
  });
  return worker;
}
