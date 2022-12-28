import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Meeting } from 'src/app/Interfaces/Meeting';
import { Event } from 'src/app/Interfaces/Event';
import { Connection } from 'src/app/service/_connections/connection';
import { ActivatedRoute } from '@angular/router';
import { Profile } from 'src/app/Interfaces/Profile';

@Component({
  selector: 'app-org-meeting-page',
  templateUrl: './org-meeting-page.component.html',
  styleUrls: ['./org-meeting-page.component.css'],
})
/**
 * Component for the organizer to handle meetings
 * @author Sven Englsperger Raswill
 */
export class OrgMeetingPageComponent implements OnInit {
  @Input() event: Event | undefined;
  @Input() meeting: Meeting | undefined;
  @Output('done') done: EventEmitter<Boolean> = new EventEmitter<Boolean>();
  private meetingID: string = '';

  message: string | undefined;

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


// Below is all about the switcing of the meetings

  public chosenElem1: any | undefined;
  // true = user1 false = user2
  public choice1: boolean = true;
  public temp1: Profile | undefined;
  // true = user1 false = user2
  public chosenElem2: any | undefined;
  public choice2: boolean = true;
  public temp2: Profile | undefined;
  public meetingNumber: string | undefined;

  /**
   * Used to hide or show the list of tables
   * also resets any tempvalues used to null again
   */
  changeTable(): void {
    this.hidden = !this.hidden;
    this.choice1 = true;
    this.temp1 = undefined;
    this.choice2 = true;
    this.temp2 = undefined;
    this.meetingNumber = undefined;
  }

  /**
   * getOption is used to get the options from the list
   * @param choice is true for user1 and false for user2
   * @param table is the meeting itself
   */
  public getOption(choice: boolean, table: Meeting) {
    this.choice2 = choice;
    if(choice) {
      this.temp2 = table.user1;
      this.meetingNumber = table._id;
    } else {
      this.temp2 = table.user2;
      this.meetingNumber = table._id;
    }
  }

  /**
   * Used to choose of the two users who to switch
   * @param choice is true for user1 and false for user2
   */
  public chooseUser(choice: boolean) {
    this.choice1 = choice;
    if(choice) {
      this.temp1 = this.meeting?.user1!!;
    } else {
      this.temp1 = this.meeting?.user2!!;
    }
  }

  /**
   * Used to save and change the participants
   */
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
  }

  /**
   * Helper used to actually put the meeting where it should
   * @param meeting - is the id of the meeting
   * @param info - is the changed meeting
   * @return true if it works, else false
   */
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
