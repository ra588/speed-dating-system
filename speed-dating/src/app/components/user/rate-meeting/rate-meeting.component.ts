import { Component } from '@angular/core';
import { Profile } from 'src/app/Interfaces/Profile';
import { Connection } from 'src/app/service/_connections/connection';
import { InterestsComponent } from '../interests/interests.component';

@Component({
  selector: 'app-rate-meeting',
  templateUrl: './rate-meeting.component.html',
  styleUrls: ['./rate-meeting.component.css']
})
export class RateMeetingComponent {
  constructor(private api: Connection) { }

  profile: Profile | null = null;
  dislike: boolean = false;
  shareContact: boolean = false;

  ngOnInit(): void {
    this.fetchProfile();
  }
  
  fetchProfile() {
    // change to sex to current users sex
    this.api.getProfile("petricia 123").subscribe(res => this.profile = res)
    
  }

  intrests(event: any) {
    console.log(event.target.firstChild);
  }

  dislikes(event: any) {
    this.dislike = event.checked === true? true: false;
  }

  share(event: any) {
    this.shareContact = event.checked === true? true: false;
  }
}
