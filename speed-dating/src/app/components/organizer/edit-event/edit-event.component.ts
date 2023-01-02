import { Component, OnInit } from '@angular/core';
import {ActivatedRoute} from "@angular/router";
import {Connection} from "../../../service/_connections/connection";
import {Event} from "../../../Interfaces/Event";
import {Profile} from "../../../Interfaces/Profile";
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-edit-event',
  templateUrl: './edit-event.component.html',
  styleUrls: ['./edit-event.component.css'],
  providers: [DatePipe]
})
export class EditEventComponent implements OnInit {
  event: Event | undefined;
  allParticipants: Array<Profile> = [];
  formattedDate: string = "";
  newParticipants: Array<Profile> = [];

  constructor(private route: ActivatedRoute, private connection: Connection, private datePipe: DatePipe) { }

  ngOnInit(): void {
    const eventID = this.route.snapshot.paramMap.get('eventID');
    if (eventID !== null) {
      this.connection.getEvent(eventID).subscribe(event => {
        this.event = event;
        this.connection.getProfiles().subscribe(allParticipants => {
          this.allParticipants = allParticipants.filter(p => !this.event!.participants.includes(p));
        });
      })
    }
  }

  get eventDate() {
    return new DatePipe('en-US').transform(this.event!.date, 'yyyy-MM-dd');
  }

  removeParticipant(participant: Profile) {
    this.event!.participants = this.event!.participants.filter(p => p !== participant);
  }

  updateEvent(event: Event) {
    event.participants = event.participants.concat(this.newParticipants);
    // update event
  }
}
