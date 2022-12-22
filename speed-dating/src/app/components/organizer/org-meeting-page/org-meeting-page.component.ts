import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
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
          this.tables = data.tables;
          this.profiles = data.participants;
        },
        error: (err) => {
          console.log(err);
        }
      });
  }

  editEvent(): void {
    this.edit = true;
  }

  saveEvent(): void {
    this.edit = false;
  }

  getTables(tables: Tables): void {
    this.tables = tables;
  }

  clickedIndex(event: Number): void {
    console.log(event);
  }
}
