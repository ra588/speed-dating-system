import {Component, Input, OnInit} from '@angular/core';
import { Connection } from "../../service/_connections/connection";
import { Event } from "../../Interfaces/Event";
import { Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { Profile } from "../../Interfaces/Profile";



@Component({
  selector: 'app-display-meetings',
  templateUrl: './display-events.component.html',
  styleUrls: ['./display-events.component.css']
})
export class DisplayEventsComponent implements OnInit {
  header: string = "Upcoming events";
  // @Input() credentials: string = "";
  credentials: string = "anton 123";
  events: Array<Event> = [];

  constructor(private connection: Connection, private router: Router) { }

  ngOnInit(): void {
    // when the display-events is initially loaded, all events will be shown
    this.router.navigate(['/all-events', this.credentials]);
  }
}
