import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Connection } from 'src/app/service/_connections/connection';
import { Profile } from 'src/app/Interfaces/Profile';

@Component({
  selector: 'app-meeting-info',
  templateUrl: './meeting-info.component.html',
  styleUrls: ['./meeting-info.component.css']
})
export class MeetingInfoComponent implements OnInit {

  constructor(
    private api: Connection,
    private route: ActivatedRoute) { }

  profile: Profile | null = null;

  ngOnInit(): void {
    /**
     * by adding "/<userName>/<password>" to the route the
     * profile of the user will be shown
     */    
    const param = this.route.snapshot.paramMap;
    const userName = param.get("userName");
    const password = param.get("password");
    if (userName !== null && password !== null) {
      this.api
      .loginProfile(userName, { password: password })
      .subscribe((res) => {
        this.profile = res;
      });
    } else {
      console.log("error, no profile found, running default profile")
      this.api
      .loginProfile('petricia', { password: '123' })
      .subscribe((res) => {
        this.profile = res;
      });
    }
  }
  
}
