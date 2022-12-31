import { Component } from '@angular/core';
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

  constructor(private api: Connection) { }
  
  ngOnInit(): void {
    // change profile to current
    // change event id to current id
    this.api
      .loginProfile('anton', { password: '123' })
      .subscribe((res) => (this.currentProfile = res));
    this.api.getEvent("639448cc504b35e613e02655").subscribe(res => this.getProfiles(res.meetings))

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
    alert("Detailes saved!")
  }
}
