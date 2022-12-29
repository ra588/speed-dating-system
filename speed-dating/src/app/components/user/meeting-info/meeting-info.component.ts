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
    //should be changed to profile of the next user to meet
    this.api
      .loginProfile('petricia', { password: '123' })
      .subscribe((res) => (this.profile = res));
  }
  
}
