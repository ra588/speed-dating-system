import { Observer, Subject } from 'rxjs';
import { WebSocket } from 'ws';
import { Message } from './Message';

/**
 * Class that handles the connection to a given socket
 * @author Sven Englsperger Raswill
 */
export class Socket {
  // This holds the websocket
  private client: WebSocket;

  /**
   * Constructor for the class
   * @param socket is the socket-number to use
   * @param listener is the listener that will listen to the incoming messages from the socket
   *        All messages come as {@link Message} objects
   */
  constructor(socket: Number, address: String, listener: Observer<Message>) {
    this.client = new WS(`wss://${address}:${socket}`, listener, (newWs: WS) => {
      this.client = newWs;
    });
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

class WS extends WebSocket {
  private messageObservable: Subject<Message> = new Subject();

  /**
   * Constructor which takes an entire address, a listener, and a reconnection-function
   * @param fullAddress - takes the form wss://rest
   * @param listener - is an Observer, and recieves the incoming messages
   * @param connection - is what happens if it needs to reconnect
   */
  constructor(fullAddress: string, listener: Observer<Message>, connection: Function) {
    super(fullAddress);

    this.onmessage = (msg) => {
      const gotten_message: Message = JSON.parse(msg.data.toString());
      this.messageObservable.next(gotten_message);
    };

    // Wait for the client to connect using async/await
    this.onopen = () => {
      this.messageObservable.subscribe(listener);
    }

    this.onclose = (_) => {
      const userAgent = navigator.userAgent.toLowerCase();
      const phone = userAgent.indexOf("android") > -1 || userAgent.indexOf("iOS") > -1;
      if (phone) {
        setTimeout(connection(new WS(fullAddress, listener, connection)), 500);
      }
    }
  }
}
