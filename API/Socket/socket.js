import { WebSocketServer } from 'ws';
import { Observable, Subject, map } from 'rxjs';
import { Worker } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';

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
    * shuts down everything internally as well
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
      .subscribe(event => socket.send(JSON.stringify(event)));
  }
}

/**
 * Function to get a workerThread with a socket
 * @param port is the given port to run the socket on
 * @return a workerThread with the socket in it
 *        close the socket with .terminate() and it will close the internal socket as well
 */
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
