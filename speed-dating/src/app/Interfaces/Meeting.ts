import { DateResult } from "./DateResult";
import { Profile } from "./Profile";

export interface Meeting {
  _id: string,
  user1: Profile,
  user2: Profile,
  table: Number,
  user1Result: DateResult,
  user2Result: DateResult
}
