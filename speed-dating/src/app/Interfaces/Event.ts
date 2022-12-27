import { Tables } from "../Tables/Tables";
import { Meeting } from "./Meeting";
import { Profile } from "./Profile";

export interface Event {
  _id: string,
  location: Tables,
  organizer: Profile,
  tables: {
    tableList: [{
      x: Number,
      y: Number,
    }],
    size: Number,
    width: Number,
    height: Number,
  },
  socket: Number,
  map: string,
  date: Date,
  participants: Array<Profile>,
  meetings: Array<Meeting>,
}
