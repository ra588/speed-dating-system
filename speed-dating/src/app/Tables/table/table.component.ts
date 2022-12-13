import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css']
})
export class TableComponent implements OnInit {

  @Input() x: number = 0;
  @Input() y: number = 0;
  @Input() chosen: boolean = false;

  constructor() { }

  public setupTable(x: number, y: number, chosen: boolean): this {
    this.x = x;
    this.y = y;
    this.chosen = chosen;
    return this;
  }

  public moveTable(x: number, y: number): this {
    this.x = x;
    this.y = y;
    return this;
  }

  ngOnInit(): void {
  }
}
