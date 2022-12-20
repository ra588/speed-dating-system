import { Event } from "./Event";

export interface Profile {
  _id: string,
  username: string,
  ex: string,
  name: string,
  organizer: boolean,
  picture: string,
  phoneNumber: number,
  description: string,
  interests: Array<string>,
  events: Array<Event>
}
