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
     * by adding "/<userName> <password>" to the route the
     * profile of the user will be shown
     */    
    const p = this.route.snapshot.paramMap.get('profileID')?.split(' ');
    if (p !== undefined) {
      this.api
      .loginProfile(p[0], { password: p[1] })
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
