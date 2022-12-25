import { DateResult } from "./DateResult";
import { Profile } from "./Profile";

export interface Meeting {
  _id: string,
  user1: Profile,
  user2: Profile,
  table: number,
  user1result: DateResult,
  user2result: DateResult
}
