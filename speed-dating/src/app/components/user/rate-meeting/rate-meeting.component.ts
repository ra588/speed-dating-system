import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Profile } from 'src/app/Interfaces/Profile';
import { Connection } from 'src/app/service/_connections/connection';
import { DateResult } from 'src/app/Interfaces/DateResult';

@Component({
  selector: 'app-rate-meeting',
  templateUrl: './rate-meeting.component.html',
  styleUrls: ['./rate-meeting.component.css']
})
export class RateMeetingComponent {
  constructor(private api: Connection,
    private route: ActivatedRoute) { }

  //dateResult
  dateResult: DateResult | null = null;

  //profiles
  currentProfile: Profile | null = null;
  matchProfile: Profile | null = null;

  //show interests
  dislike: boolean = false;

  //values to store in the database
  shareContact: boolean = false;
  disintrests: Array<string> = [];
  description: string = "";


  ngOnInit(): void {
    /**
     * by adding "/<userName>/<userName>" to the route 
     * where the first user will be able to rate the second user
     */
    const param = this.route.snapshot.paramMap;
    const userName1 = param.get("userName1");
    const userName2 = param.get("userName2");
    if (userName1 !== null && userName2 !== null) {
      this.api
        .getProfile(userName1)
        .subscribe((res) => {
          this.currentProfile = res;
        });
        this.api
        .getProfile(userName2)
        .subscribe((res) => {
          console.log(res)
          this.matchProfile = res;
      });
    } else {
      console.log("error, no profile found, running default profile")
      this.api
        .getProfile('anton')
       .subscribe((res) => (this.currentProfile = res));
      this.api
        .getProfile('petricia')
        .subscribe((res) => (this.matchProfile = res));
    }
  }
  
  /**
   * stores the interests the user did not like.
   * @param event clicked interest
   */
  intrests(event: any) {
    var interest = event.target.firstChild.data;

    if (!this.disintrests.includes(interest)) {
      this.disintrests.push(interest);
    } else {
      const index = this.disintrests.indexOf(interest, 0);
      if (index > -1) {
        this.disintrests.splice(index, 1);
      }
    }
  }

  // boolean if the user disliked any of the intrests
  dislikes(event: any) {
    this.dislike = event.checked === true? true: false;
  }

  // boolean if the user whant to share details
  share(event: any) {
    this.shareContact = event.checked === true? true: false;
  }

  /**
   * Stores the rated results
   * updates current result if it allready exsits
   * Stores the returned result in "this.dateResult" with _id
   * for the result
   */
  saveRating() {
    if (this.currentProfile === null) {
      console.log("error: profile dont exists")
    } else if (this.dateResult === null) {
      this.dateResult = {
        _id: "",
        user: this.currentProfile,
        disinterests: this.disintrests,
        shareDetails: this.shareContact,
        description: this.description
      }
      this.api.postDateResult(this.dateResult).subscribe(res => this.dateResult = res)
      alert("Saved date description")
    } else {
      this.dateResult = {
        _id: this.dateResult._id,
        user: this.currentProfile,
        disinterests: this.disintrests,
        shareDetails: this.shareContact,
        description: this.description
      }
      this.api.putDateResult(this.dateResult._id, this.dateResult).subscribe(res => this.dateResult = res)
      alert("Updated date description")
    }
  }

  /**
   * empty restore fields
   */
  cancel() {
    const dislike = document.getElementById("dislike") as HTMLInputElement
    const contact = document.getElementById("contact") as HTMLInputElement
    dislike.checked = false;
    contact.checked = false;
    this.dislike = false;
    this.disintrests = [];
    this.description = "";
  }
}
