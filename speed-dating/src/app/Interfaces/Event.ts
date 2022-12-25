import { Tables } from "../Tables/Tables";
import { Meeting } from "./Meeting";
import { Profile } from "./Profile";

export interface Event {
  location: Tables,
  map: string,
  date: Date,
  participants: Array<Profile>,
  meetings: Array<Meeting>,
}
