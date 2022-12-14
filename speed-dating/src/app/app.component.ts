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
    tableList: [],
    width: 0,
    height: 0,
    size: 0,
  };

  constructor() {
  }

  public updateTables(event: Tables) {
    console.log(event);
  }
}
