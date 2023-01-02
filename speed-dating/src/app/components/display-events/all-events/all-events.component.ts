import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from "@angular/router";
import {Profile} from "../../../Interfaces/Profile";
import {Event} from "../../../Interfaces/Event";
import {Connection} from "../../../service/_connections/connection";

@Component({
  selector: 'app-all-events',
  templateUrl: './all-events.component.html',
  styleUrls: ['./all-events.component.css']
})
export class AllEventsComponent implements OnInit {
  credentials: string = "";  // username and password of the current user
  events: Array<Event> = [];
  profile?: Profile;

  constructor(private route: ActivatedRoute, private connection: Connection) { }

  ngOnInit(): void {
    const credentials = this.route.snapshot.paramMap.get('profile');
    if (credentials !== null) {
      this.credentials = credentials;
    }

    this.connection.getProfile(this.credentials).subscribe((profile: Profile) => {
      this.profile = profile;
    });

    this.connection.getEvents().subscribe(
      (events: Array<Event>) => {
        this.events = events;
        this.events.sort(this.compareDates);
      });

  }

  getEventColor(event: Event): { [key: string]: boolean } {
    return {
      'green': event.participants.some(p => p.userName === this.profile?.userName),
      'red': !event.participants.some(p => p.userName === this.profile?.userName),
    };
  }

  deleteEvent(eventId: string) {
    this.connection.deletEvent(eventId).subscribe(res => {
      this.events = this.events.filter(event => event._id !== eventId);  // delete the event locally direcetly so the page does not need to be reloaded
    });
  }

  compareDates(event1: any, event2: any) {
    const date1 = new Date(event1.date).getTime();
    const date2 = new Date(event2.date).getTime();
    return date1 - date2;
  }
}
