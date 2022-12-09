import { Profile } from "./User/User";

export interface DateResult {
  user: Profile,
  shareDetails: boolean,
  disinterests: Array<string>,
  description: string,
}
