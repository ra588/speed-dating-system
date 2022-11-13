import { WebSocketServer } from 'ws';
import { Observable, Subject } from 'rxjs';
import express from 'express';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const port = 3000;

class SocketHandler {
	#port;
	#connections;
	#server;
	#stream;

	constructor(url) {
		this.#port = url;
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
			new Observable(e => e.next(socket))
				.subscribe(this.#connections);
		})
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

new SocketHandler(8081).connect();

const app = express()
	.use(express.urlencoded({ extended: true }))
	.use(express.static(join(__dirname, 'public')))
	.listen(port, function() {
		console.log(`Server is running on port ${port}`);
	});
