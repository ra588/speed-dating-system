import { Event } from "./Event";

export interface Profile {
  _id: string | undefined,
  password: string,
  userName: string,
  sex: string,
  name: string,
  organizer: boolean,
  picture: string,
  phonenumber: number,
  description: string,
  interests: Array<string>,
  events: Array<Event>
}
