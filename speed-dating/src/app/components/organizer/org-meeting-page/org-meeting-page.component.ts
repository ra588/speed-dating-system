import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Meeting } from 'src/app/Interfaces/Meeting';
import { Connection } from 'src/app/service/_connections/connection';

@Component({
  selector: 'app-org-meeting-page',
  templateUrl: './org-meeting-page.component.html',
  styleUrls: ['./org-meeting-page.component.css'],
})
export class OrgMeetingPageComponent implements OnInit {
  private meetingID: string = '';

  meeting: Meeting | undefined;

  constructor(
    private conn: Connection,
    private currentRoute: ActivatedRoute,
    private router: Router,
    private location: Location
  ) {}
  ngOnInit(): void {
    if (this.meetingID == '') {
      console.log(this.currentRoute.snapshot)
      this.meetingID = this.currentRoute.snapshot.paramMap.get('meetingID')!!;
    }
    this.getMeeting();
  }

  back(): void {
    this.location.back();
  }

  private getMeeting(): void {
    this.conn.getMeeting(this.meetingID).subscribe({
      next: (data: Meeting) => {
        this.meeting = data;
      },
      error: (err) => console.log(err)
    })
  }
}
