import { Profile } from "./Profile";

export interface DateResult {
  user: Profile,
  shareDetails: boolean,
  disinterests: Array<string>,
  description: string,
}
