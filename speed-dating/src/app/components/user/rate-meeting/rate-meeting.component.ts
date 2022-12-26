import { Component } from '@angular/core';
import { Profile } from 'src/app/Interfaces/Profile';
import { Connection } from 'src/app/service/_connections/connection';
import { InterestsComponent } from '../interests/interests.component';
import { DateResult } from 'src/app/Interfaces/DateResult';

@Component({
  selector: 'app-rate-meeting',
  templateUrl: './rate-meeting.component.html',
  styleUrls: ['./rate-meeting.component.css']
})
export class RateMeetingComponent {
  constructor(private api: Connection) { }

  //dateResult
  dateResult: DateResult | null = null;

  //profiles
  currentProfile: Profile | null = null;
  matchProfile: Profile | null = null;

  //show interests
  dislike: boolean = false;

  //values to save
  shareContact: boolean = false;
  disintrests: Array<string> = [];
  description: string = "";

  //saved result
  savedDateResult: DateResult | null = null;

  ngOnInit(): void {
    this.fetchProfile();
  }
  
  fetchProfile() {
    // change to sex to current users sex
    this.api.getProfile("anton 123").subscribe(res => 
      this.currentProfile = res)
    this.api.getProfile("petricia 123").subscribe(res => 
      this.matchProfile = res)
    
  }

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
    console.log(this.disintrests);
  }

  dislikes(event: any) {
    this.dislike = event.checked === true? true: false;
  }

  share(event: any) {
    this.shareContact = event.checked === true? true: false;
  }

  saveRating() {
    console.log(this.dateResult)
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
}
