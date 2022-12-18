import { Profile } from "./Profile";

export interface DateResult {
  _id: string,
  user: Profile,
  shareDetails: boolean,
  disinterests: Array<string>,
  description: string,
}
