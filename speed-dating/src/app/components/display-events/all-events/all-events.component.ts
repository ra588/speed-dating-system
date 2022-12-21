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
      console.log(this.profile)
    });

    this.connection.getEvents().subscribe(
      (events: Array<Event>) => {
        this.events = events;
      });
  }

  getEventColor(event: Event): { [key: string]: boolean } {
    return {
      'green': event.participants.some(p => p.userName === this.profile?.userName),
      'red': !event.participants.some(p => p.userName === this.profile?.userName),
    };
  }
}
