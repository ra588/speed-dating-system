import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Connection } from 'src/app/service/_connections/connection';
import { Profile } from 'src/app/Interfaces/Profile';
import { Meeting } from 'src/app/Interfaces/Meeting';
import { DateResult } from 'src/app/Interfaces/DateResult';

@Component({
  selector: 'app-share-contact',
  templateUrl: './share-contact.component.html',
  styleUrls: ['./share-contact.component.css']
})
export class ShareContactComponent {

  currentProfile: Profile | null = null;
  profiles: Array<Profile> = [];
  meeting: Array<Meeting> = [];
  results: Array<DateResult> = [];

  constructor(private api: Connection,
    private route: ActivatedRoute) { }
  
  ngOnInit(): void {
    /**
     * by adding "/<userName>/<password>/<eventId>" to the route
     * the matches for the user on that event will be shown and
     * the user can choose to share contact details with them.
     */
    const param = this.route.snapshot.paramMap;
    const userName = param.get("userName");
    const password = param.get("password");
    const eventID = param.get("eventID");
    if (userName !== null && password !== null && eventID !== null) {
      this.api
        .loginProfile(userName, { password: password })
        .subscribe((res) => {
          this.currentProfile = res;
      });
      this.api.getEvent(eventID)
        .subscribe(res => this.getProfiles(res.meetings))
    } else {
      console.log("error, no profile found, running default profile")
      this.api
        .loginProfile('anton', { password: '123' })
        .subscribe((res) => (this.currentProfile = res));
      this.api.getEvent("639448cc504b35e613e02655")
        .subscribe(res => this.getProfiles(res.meetings))
    }
  }

  /**
   * stores the profiles of the users met with current profile
   * during current event
   * @param meetings meetings of current event
   */
  getProfiles(meetings: Array<Meeting>) {
    for (let i = 0; i<meetings.length; i++) {
      if (this.currentProfile === null) {
        console.log({error: "could not find current profile"})
      } else {
        if (meetings[i].user1._id === this.currentProfile._id) {
          this.profiles.push(meetings[i].user2)
          this.meeting.push(meetings[i])
          this.results.push(meetings[i].user2Results)
        }
        if (meetings[i].user2._id === this.currentProfile._id) {
          this.profiles.push(meetings[i].user1)
          this.meeting.push(meetings[i])
          this.results.push(meetings[i].user1Results)
        }
      }
    }
  }

  /**
   * saves results in the database
   */
  saveResults() {
    this.results.forEach(element => {
      this.api.putDateResult(element._id, element).subscribe()
    });
    alert("Details saved!")
  }
}
