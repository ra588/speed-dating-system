/**
 * Class that will contain information regarding what is sent from the SOcket
 * @author Sven Englsperger Raswill
 */
export class Message {
  public name: String = "";
  public message: String = "";

  /**
   * Sets up the message
   * @name is the name of the sender
   * @message is what they send
   */
  constructor(name: String, message: String) {
    this.name = name;
    this.message = message;
  }
}
