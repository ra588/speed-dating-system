import { Component } from '@angular/core';
import { Table } from './Tables/table/table';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'speed-dating';
  tableList: Array<Table> = [];

  constructor() {
    this.tableList = [
      { x : 1, y : 1, chosen : true },
      { x : 2, y : 2, chosen : false },
      { x : 3, y : 3, chosen : true },
    ]
  }
}
