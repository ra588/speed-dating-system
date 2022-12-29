import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Profile } from 'src/app/Interfaces/Profile';
import { Meeting } from 'src/app/Interfaces/Meeting';

@Component({
  selector: 'app-show-matches',
  templateUrl: './show-matches.component.html',
  styleUrls: ['./show-matches.component.css']
})
export class ShowMatchesComponent {
  @Input() profile: Profile | null = null;
  @Input() meeting: Meeting | null = null;
  @Output() shareContact = new EventEmitter<Meeting>();

  

  constructor() { }

  ngOnInit(): void {
  }

  /**
   * stores the result in the meeting and sends them to
   * parent component
   * @param event boolean for checkbox
   */
  share(event: any) {
    if (this.profile !== null && this.meeting !== null) {
      let e = event.checked === true? true: false
      let newMeeting: Meeting = this.meeting;
      if (this.meeting.user1._id === this.profile._id) {
        newMeeting.user1Results.shareDetails = e;
      }
      if (this.meeting.user2._id === this.profile._id) {
        newMeeting.user2Results.shareDetails = e;
      }
      this.shareContact.emit(newMeeting);
    }
  }
}
