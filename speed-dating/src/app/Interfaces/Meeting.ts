import { DateResult } from "./DateResult";
import { Profile } from "./Profile";

export interface Meeting {
  _id: string,
  user1: Profile,
  user2: Profile,
  table: Number,
  user1Results: DateResult,
  user2Results: DateResult
}
