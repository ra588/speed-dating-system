import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Event } from 'src/app/Interfaces/Event';
import { Profile } from 'src/app/Interfaces/Profile';
import { Connection } from 'src/app/service/_connections/connection';
import { Tables } from 'src/app/Tables/Tables';

@Component({
  selector: 'app-org-meeting-page',
  templateUrl: './org-meeting-page.component.html',
  styleUrls: ['./org-meeting-page.component.css']
})
/**
 * Component to handle the Meeting-page, specifically for the organizer
 * @author Sven Englsperger Raswill
 */
export class OrgMeetingPageComponent implements OnInit {

  @Input() eventID: string = "";
  tables: Tables | undefined;
  profiles: Array<Profile> = [];
  event: Event | undefined;
  edit: Boolean = false;

  constructor(
    private conn: Connection,
    private route: ActivatedRoute,
  ) {
  }

  ngOnInit(): void {
    if(this.eventID == "")
      this.eventID = this.route.snapshot.paramMap.get('eventID')!!;
    this.conn.getEvent(this.eventID)
      .subscribe({
        next: (data) => {
          console.log(data)
          this.event = data;
          this.tables = data.tables;
          this.profiles = data.participants;
        },
        error: (err) => {
          console.log(err);
        }
      });
  }

  /**
   * Start to edit an event
   */
  editEvent(): void {
    this.edit = true;
  }

  /**
   * Done editing an event
   */
  saveEvent(): void {
    this.edit = false;
    this.event!!.tables = this.tables!!;
    this.conn.putEvent(this.eventID, this.event!!).subscribe(
      data => console.log(data)
    );
  }

  /**
   * Handles recieving an event with Tables
   * @param tables are the recieved {@link Tables}
   */
  getTables(tables: Tables): void {
    this.tables = tables;
  }

  /**
   * Used to recieve which index was clicked
   * @param event is the index-number of the clicked table
   */
  clickedIndex(event: Number): void {
    console.log(event);
  }
}
