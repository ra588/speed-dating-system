import { Component, OnInit } from '@angular/core';
import { Connection } from "../../../service/_connections/connection";
import { Meeting } from "../../../Interfaces/Meeting";
import { MeetingTableComponent } from "../meeting-table/meeting-table.component";


@Component({
  selector: 'app-display-meetings',
  templateUrl: './display-meetings.component.html',
  styleUrls: ['./display-meetings.component.css']
})
export class DisplayMeetingsComponent implements OnInit {
  meetings: Meeting[] = []

  constructor(private connection: Connection) { }

  ngOnInit(): void {
    this.connection.getMeetings().subscribe(
      (meetings: Meeting[]) => this.meetings = meetings);
  }

}
