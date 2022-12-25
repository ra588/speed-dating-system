import { Observer, Subject } from 'rxjs';
import { Websocket, WebsocketBuilder } from 'websocket-ts';
import { Message } from './Message';

/**
 * Class that handles the connection to a given socket
 * @author Sven Englsperger Raswill
 */
export class Socket {
  // This holds the websocket
  private client: Websocket;
  private messageObservable: Subject<Message> = new Subject();

  /**
   * Constructor for the class
   * @param socket is the socket-number to use
   * @param listener is the listener that will listen to the incoming messages from the socket
   *        All messages come as {@link Message} objects
   */
  constructor(socket: Number, address: String, listener: Observer<Message>) {
    const fulladdress = `wss://${address}:${socket}`;
    this.client = new WebsocketBuilder(fulladdress)
      .onOpen((_i) => {
        this.messageObservable.subscribe(listener);
      })
      .onMessage((_i, msg) => {
        const gotten_message: Message = JSON.parse(msg.data.toString());
        this.messageObservable.next(gotten_message);
      })
      .onClose((_i, _) => {
        const userAgent = navigator.userAgent.toLowerCase();
        const phone =
          userAgent.indexOf('android') > -1 || userAgent.indexOf('iOS') > -1;
        // if (phone) {
        //   setTimeout(this.client.retry(new Socket(socket, address, listener)), 500);
        // }
      })
      .build();
  }

  /**
   * Function to send a message
   * @param content is the content to send
   * @return a WebSocket-object
   */
  public sendMessage(content: Message) {
    // TODO add the name gotten from the profile stored in memory
    // content.name = ADD IT HERE
    this.client.send(JSON.stringify(content));
  }

  public changeMeetingStage(token: Message) {
    token.code = NEXT;
    this.client.send(JSON.stringify(token))
  }
}

const START: number = 1;
const NEXT: number = 2;

