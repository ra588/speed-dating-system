import {Component, HostBinding, HostListener, Input, OnInit} from '@angular/core';
import {Event} from "../../../Interfaces/Event"
import {Profile} from "../../../Interfaces/Profile";
import {ActivatedRoute, Router} from "@angular/router";
import {Connection} from "../../../service/_connections/connection";

@Component({
  selector: 'app-event-row',
  templateUrl: './event-row.component.html',
  styleUrls: ['./event-row.component.css']
})
export class EventRowComponent implements OnInit {
  @Input() index: number | undefined;
  @Input() event: Event | undefined;
  @Input() userName: string = "";
  profile?: Profile;

  constructor(private connection: Connection, private router: Router) { }

  @HostBinding('class.expanded') isExpanded = false;

  @HostListener('click') onClick() {
    this.isExpanded = !this.isExpanded;
  }

  ngOnInit(): void {
    this.connection.getProfile(this.userName).subscribe((profile: Profile) => {
      this.profile = profile;
      console.log(this.profile);
    });
  }

  getRowHeight() {
    return this.isExpanded ? '200px' : '70px';
  }

  getColumnClass(): string {
    if (this.event!.participants.length <= 5) {
      return 'one-column';
    } else if (this.event!.participants.length <= 10) {
      return 'two-columns';
    } else if (this.event!.participants.length <= 15) {
      return 'three-columns';
    } else {
      return 'four-columns';
    }
  }

  onEditEventClick(eventID: string) {
    this.router.navigate(['/orgEventPage', eventID]);
  }

  onJoinEventClick() {
    for (const profile of this.event!.participants) {
      if (this.profile!._id === profile!._id) {
        return window.alert("You have already joined this event.")
      }
    }

    if (!window.confirm("Are you sure you want to join this event?")) {
      return;  // aborts if the user cancels the quest
    }

    this.event!.participants.push(this.profile!);

    this.connection.putEvent(this.event!._id, this.event!).subscribe(event => {
      console.log("Updated event");
    })
  }

  profileExistsInEvent() {
    for (const profile of this.event!.participants) {
      if (this.profile!._id === profile!._id) {
        return true;
      }
    }
    return false;
  }
}
