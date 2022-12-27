import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Meeting } from 'src/app/Interfaces/Meeting';
import { Event } from 'src/app/Interfaces/Event';
import { Connection } from 'src/app/service/_connections/connection';

@Component({
  selector: 'app-org-meeting-page',
  templateUrl: './org-meeting-page.component.html',
  styleUrls: ['./org-meeting-page.component.css'],
})
export class OrgMeetingPageComponent implements OnInit {
  @Input() event: Event | undefined;
  @Input() meeting: Meeting | undefined;
  @Output('done') done: EventEmitter<Boolean> = new EventEmitter<Boolean>();

  constructor(
    private conn: Connection,
  ) {}

  /**
   * Fetches the meeting
   */
  ngOnInit(): void {
    this.getMeeting();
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
    this.conn.getMeeting(this.meeting!!._id).subscribe({
      next: (data: Meeting) => {
        this.meeting = data;
      },
      error: (err) => console.log(err)
    })
  }

  changeTable(): void {
  }
}
