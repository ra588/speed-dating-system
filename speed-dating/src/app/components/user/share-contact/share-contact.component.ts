import { Component } from '@angular/core';
import { Connection } from 'src/app/service/_connections/connection';
import { Profile } from 'src/app/Interfaces/Profile';
import { Meeting } from 'src/app/Interfaces/Meeting';
import { Event } from '@angular/router';

@Component({
  selector: 'app-share-contact',
  templateUrl: './share-contact.component.html',
  styleUrls: ['./share-contact.component.css']
})
export class ShareContactComponent {

  currentProfile: Profile | null = null;
  profiles: Array<Profile> = [];
  event: Event | null = null;

  constructor(private api: Connection) { }
  
  ngOnInit(): void {
    this.api.getProfile("anton 123").subscribe(res => this.currentProfile = res)
    this.api.getEvent("639448cc504b35e613e02655").subscribe(res => this.getProfiles(res.meetings))
    this.api.getEvent("639448cc504b35e613e02655").subscribe(res => console.log(res))

  }

  getProfiles(meetings: Array<Meeting>) {
    console.log(this.currentProfile)
    console.log(meetings)
    for (let i = 0; i<meetings.length; i++) {
      console.log(meetings[i].user1)
      console.log(this.currentProfile?._id)
      if (this.currentProfile === null) {
        console.log({error: "could not find current profile"})
      } else {
        if (meetings[i].user1 == this.currentProfile) {
          console.log("user1")
          this.profiles.push(meetings[i].user2)
        }
        if (meetings[i].user2 == this.currentProfile) {
          console.log("user2")
          this.profiles.push(meetings[i].user1)
        }
      }
    }
    console.log(this.profiles)
  }    
}
