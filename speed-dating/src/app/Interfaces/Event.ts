import { Meeting } from "./Meeting";
import { Profile } from "./Profile";

export interface Event {
  _id: string,
  location: string,
  map: string,
  date: Date,
  participants: Array<Profile>,
  meetings: Array<Meeting>,
}
