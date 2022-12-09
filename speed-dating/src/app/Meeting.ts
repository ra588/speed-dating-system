import { DateResult } from "./DateResult";
import { Profile } from "./User/User";

export interface Meeting {
  user1: Profile,
  user2: Profile,
  table: number,
  user1result: DateResult,
  user2result: DateResult
}
