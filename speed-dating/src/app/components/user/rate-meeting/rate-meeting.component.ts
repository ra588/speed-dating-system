import { Component } from '@angular/core';
import { Profile } from 'src/app/Interfaces/Profile';
import { Connection } from 'src/app/service/_connections/connection';

@Component({
  selector: 'app-rate-meeting',
  templateUrl: './rate-meeting.component.html',
  styleUrls: ['./rate-meeting.component.css']
})
export class RateMeetingComponent {
  constructor(private api: Connection) { }

  profile: Profile | null = null;

  ngOnInit(): void {
    this.fetchProfile();
  }
  
  fetchProfile() {
    // change to sex to current users sex
    this.api.getProfile("petricia 123").subscribe(res => this.profile = res)
    
  }
}
