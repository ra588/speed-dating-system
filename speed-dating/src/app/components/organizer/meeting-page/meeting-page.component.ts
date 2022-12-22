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
  constructor(
    private conn: Connection
  ) {
    conn.getEvent('').subscribe({
      next: (data) => {
        this.tables = data.tables;
      }
    }
    )
  }

  ngOnInit(): void {
  }

}
