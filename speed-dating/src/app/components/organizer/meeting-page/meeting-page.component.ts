import { Component, OnInit } from '@angular/core';
import { Connection } from 'src/app/service/_connections/connection';
import { Tables } from 'src/app/Tables/Tables';

@Component({
  selector: 'app-meeting-page',
  templateUrl: './meeting-page.component.html',
  styleUrls: ['./meeting-page.component.css']
})
export class MeetingPageComponent implements OnInit {

  tables: Tables | undefined;
  edit: Boolean = false;

  constructor(
    private conn: Connection
  ) {
  }

  ngOnInit(): void {
    this.conn.getEvent('')
      .subscribe({
        next: (data) => {
          this.tables = data.tables;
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
}
