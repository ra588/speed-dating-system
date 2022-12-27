import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Meeting } from 'src/app/Interfaces/Meeting';
import { Event } from 'src/app/Interfaces/Event';
import { Connection } from 'src/app/service/_connections/connection';
import { ActivatedRoute } from '@angular/router';
import { Tables } from 'src/app/Tables/Tables';
import { Profile } from 'src/app/Interfaces/Profile';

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

  // true = user1 false = user2
  public choice1: boolean = true;
  public temp1: Profile | undefined;
  // true = user1 false = user2
  public choice2: boolean = true;
  public temp2: Profile | undefined;
  public meetingNumber: string | undefined;

  /**
   * Used to get a meeting
   */
  private getMeeting(): void {
    this.conn.getMeeting(this.meetingID).subscribe({
      next: (data: Meeting) => {
        this.meeting = data;
      },
      error: (err) => console.log('Error: ', err),
    });
  }

  private getAllMeetings(): Array<Meeting> {
    let retVal: Array<Meeting> = [];
    this.event?.meetings.forEach((meeting) =>
      this.conn.getMeeting(meeting._id).subscribe({
        next: (meet: Meeting) => {
          retVal.push(meet);
        },
      })
    );
    return retVal;
  }

  changeTable(): void {
    this.hidden = !this.hidden;
  }

  save(): void {
    if (!this.temp1 && !this.temp2) return;
    if (!this.choices(this.choice1, this.choice2)) {
      console.log("Could not do choices");
      return;
    };
    if (!this.putMeeting(this.meeting!!._id, this.meeting!!)) {
      console.log("Could not put meeting");
      return;
    }
    this.getMeeting();
    this.meetingList = this.getAllMeetings();
    this.changeTable();
    console.log(this.meeting!!);
  }

  private putMeeting(meeting: string, info: Meeting): boolean {
    let retVal = false;
    this.conn.putMeeting(meeting, info).subscribe({
      next: (data: Meeting) => {
        retVal = true;
      },
      error: (err) => console.log('Error: ', err),
    });
    return retVal;
  }

  /**
   * Handles the switching of the choices
   * @param choice1 - is true if user1 from the active meeting is to be switch, else user2
   * @param choice2 - is true if user1 from the other meeting is to be switch, else user2
   */
  private choices(choice1: boolean, choice2: boolean): boolean {
    if (choice1) {
      if (choice2) {
        let temp = this.temp1!!;
        this.meeting!!.user1 = this.temp2!!;
        let tempMeeting = this.meetingList?.find(
          (a) => a._id == this.meetingNumber
        );
        tempMeeting!!.user1 = temp;
        return this.putMeeting(tempMeeting!!._id, tempMeeting!!);
      } else {
        let temp = this.temp1!!;
        this.meeting!!.user1 = this.temp2!!;
        let tempMeeting = this.meetingList?.find(
          (a) => a._id == this.meetingNumber
        );
        tempMeeting!!.user2 = temp;
        return this.putMeeting(tempMeeting!!._id, tempMeeting!!);
      }
    } else {
      if (choice2) {
        let temp = this.temp2!!;
        this.meeting!!.user2 = this.temp2!!;
        let tempMeeting = this.meetingList?.find(
          (a) => a._id == this.meetingNumber
        );
        tempMeeting!!.user1 = temp;
        return this.putMeeting(tempMeeting!!._id, tempMeeting!!);
      } else {
        let temp = this.temp2!!;
        this.meeting!!.user2 = this.temp2!!;
        let tempMeeting = this.meetingList?.find(
          (a) => a._id == this.meetingNumber
        );
        tempMeeting!!.user2 = temp;
        return this.putMeeting(tempMeeting!!._id, tempMeeting!!);
      }
    }
  }
}
