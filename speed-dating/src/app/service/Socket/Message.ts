/**
 * Class that will contain information regarding what is sent from the SOcket
 * @author Sven Englsperger Raswill
 */
export interface Message {
  name: String;
  message: String;
  stage: number;
  code: number;
}
