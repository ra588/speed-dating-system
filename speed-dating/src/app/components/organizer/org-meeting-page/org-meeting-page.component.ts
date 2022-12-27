import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Meeting } from 'src/app/Interfaces/Meeting';
import { Event } from 'src/app/Interfaces/Event';
import { Connection } from 'src/app/service/_connections/connection';
import { ActivatedRoute } from '@angular/router';
import { Tables } from 'src/app/Tables/Tables';

@Component({
  selector: 'app-org-meeting-page',
  templateUrl: './org-meeting-page.component.html',
  styleUrls: ['./org-meeting-page.component.css'],
})
export class OrgMeetingPageComponent implements OnInit {
  @Input() event: Event | undefined;
  @Input() meeting: Meeting | undefined;
  @Output('done') done: EventEmitter<Boolean> = new EventEmitter<Boolean>();
  private meetingID: string = '';

  hidden: boolean = false;

  meetingList: Array<Meeting> | undefined;

  constructor(private conn: Connection, private currentRoute: ActivatedRoute) {}

  /**
   * Fetches the meeting
   */
  ngOnInit(): void {
    if (!this.meeting) {
      this.meetingID = this.currentRoute.snapshot.paramMap.get('meetingID')!!;
      this.getMeeting();
    }
    this.meetingList = this.getAllMeetings();
  }

  /**
   * Used to go back to the previous page
   */
  back(): void {
    this.done.emit(true);
  }

  /**
   * Used to get a meeting
   */
  private getMeeting(): void {
    this.conn.getMeeting(this.meetingID).subscribe({
      next: (data: Meeting) => {
        this.meeting = data;
      },
      error: (err) => console.log(err),
    });
  }

  private getAllMeetings(): Array<Meeting> {
    let retVal: Array<Meeting> = [];
    this.event?.meetings.forEach(meeting => this.conn.getMeeting(meeting._id).subscribe({
      next: (meet: Meeting) => {
        retVal.push(meet);
      }
    }))
    return retVal;
  }

  changeTable(): void {
    this.hidden = !this.hidden;
  }
}
