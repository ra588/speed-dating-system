import { Profile } from "./User/User";

export interface Event {
  location: string,
  map: string,
  date: Date,
  parcitipants: Array<Profile>,
  meetings: Array<Meeting>,
}
