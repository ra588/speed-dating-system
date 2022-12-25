import { Event } from "./Event";

export interface Profile {
  UserName: string,
  Sex: string,
  name: string,
  organizer: boolean,
  picture: string,
  phonenumber: number,
  description: string,
  interests: Array<string>,
  events: Array<Event>
}
