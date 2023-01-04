import {Component, Input, OnInit} from '@angular/core';
import { Connection } from "../../service/_connections/connection";
import { Event } from "../../Interfaces/Event";
import {ActivatedRoute, Router} from '@angular/router';
import { DatePipe } from '@angular/common';
import { Profile } from "../../Interfaces/Profile";



@Component({
  selector: 'app-display-events',
  templateUrl: './display-events.component.html',
  styleUrls: ['./display-events.component.css']
})
export class DisplayEventsComponent implements OnInit {
  header: string = "Upcoming events";
  // @Input() credentials: string = "";
  credentials: string = "charlotte";
  events: Array<Event> = [];
  profile?: Profile;

  constructor(private connection: Connection, private route: ActivatedRoute) { }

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

  compareDates(event1: any, event2: any) {
    const date1 = new Date(event1.date).getTime();
    const date2 = new Date(event2.date).getTime();
    return date1 - date2;
  }
}
