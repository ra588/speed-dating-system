import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Connection } from 'src/app/service/_connections/connection';
import { Profile } from 'src/app/Interfaces/Profile';

@Component({
  selector: 'app-meeting-info',
  templateUrl: './meeting-info.component.html',
  styleUrls: ['./meeting-info.component.css'],
})
export class MeetingInfoComponent implements OnInit {
  constructor(private api: Connection, private route: ActivatedRoute) { }

  @Input() profile: Profile | null = null;

  // used for routing to next component
  userName1: string | null = null;
  userName2: string | null = null;
  meetingID: string | null = null;
  eventID: string | null = null;

  ngOnInit(): void {
    /**
     * by adding "/<userName>" to the route the
     * profile of the user will be shown
     */

    if (this.profile == null) {
      const param = this.route.snapshot.paramMap;
      this.userName1 = param.get('userName1');
      this.userName2 = param.get('userName2');
      this.meetingID = param.get('meetingID');
      this.eventID = param.get('eventID');
      if (this.userName2 !== null) {
        this.api.getProfile(this.userName2).subscribe((res) => {
          this.profile = res;
        });
      } else {
        console.log('error, no profile found, running default profile');
        this.api.getProfile('petricia').subscribe((res) => {
          this.profile = res;
        });
      }
    }
  }
}
