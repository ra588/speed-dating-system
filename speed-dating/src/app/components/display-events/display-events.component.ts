import { Component, OnInit } from '@angular/core';
import { Connection } from "../../service/_connections/connection";
import { Event } from "../../Interfaces/Event";
import { DatePipe } from '@angular/common';



@Component({
  selector: 'app-display-meetings',
  templateUrl: './display-events.component.html',
  styleUrls: ['./display-events.component.css']
})
export class DisplayEventsComponent implements OnInit {
  events: Array<Event> = []

  constructor(private connection: Connection) { }

  ngOnInit(): void {
    this.connection.getEvents().subscribe(
      (events: Array<Event>) => {
        this.events = events;
        for (let event of events) {
          for (let participant of event.participants) {
            console.log(participant);
          }
        }
      });
  }
}
