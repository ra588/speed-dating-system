import { Observer, Subject } from 'rxjs';
import { WebSocket } from 'ws';
import { Message } from './Message';

/**
 * Class that handles the connection to a given socket
 * @author Sven Englsperger Raswill
 */
export class Socket {
  private client: WebSocket;
  private messageObservable: Subject<Message> = new Subject();

  /**
   * Constructor for the class
   * @param socket is the socket-number to use
   * @param listener is the listener that will listen to the incoming messages from the socket
   *        All messages come as {@link Message} objects
   */
  constructor(socket: Number, address: String, listener: Observer<Message>) {

    this.client = new WebSocket(`wss://${address}:${socket}`);

    this.client.onmessage = (msg) => {
      const gotten_message: Message = JSON.parse(msg.data.toString());
      this.messageObservable.next(gotten_message);
    };

    // Wait for the client to connect using async/await
    this.client.onopen = () => {
      this.messageObservable.subscribe(listener);
    }

    this.client.onclose = (_) => {
      const userAgent = navigator.userAgent.toLowerCase();
      const phone = userAgent.indexOf("android") > -1 || userAgent.indexOf("iphone") > -1;
      if (phone) {
        setTimeout(connect, 500);
      }
    }
  }

  /**
    * Function to send a message
    * @param content is the content to send
    * @return a WebSocket-object
    */
  public sendMessage(content: Message) {
    this.client.send(JSON.stringify(content))
  }
}
