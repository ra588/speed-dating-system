import { Component, OnInit } from '@angular/core';
import { Connection } from 'src/app/service/_connections/connection';
import { Profile } from 'src/app/Interfaces/Profile';
@Component({
  selector: 'app-meeting-info',
  templateUrl: './meeting-info.component.html',
  styleUrls: ['./meeting-info.component.css']
})
export class MeetingInfoComponent implements OnInit {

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
