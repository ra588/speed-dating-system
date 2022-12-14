import { Component } from '@angular/core';
import { Tables } from './Tables/Tables';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'speed-dating';
  public tables: Tables = {
    tableList: [
      { x: 0, y: 0, chosen: false, index: 0 },
      { x: 70, y: 50, chosen: false, index: 1 },
      { x: 20, y: 40, chosen: false, index: 2 },
      { x: 100, y: 50, chosen: false, index: 3 }
    ],
    width: 300,
    height: 150,
    size: 20,
  };

  constructor() {
  }

  public updateTables(event: Tables) {
    this.tables = event;
  }
}
