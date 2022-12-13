import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { Table } from '../table/table';

@Component({
  selector: 'app-table-list',
  templateUrl: './table-list.component.html',
  styleUrls: ['./table-list.component.css']
})
export class TableListComponent implements OnInit {
  @Input() tableList: Array<Table> = [];
  /** Template reference to the canvas element */
  @ViewChild('myCanvas') canvasEl: ElementRef | undefined;
  private size = 20;

  /** Canvas 2d context */
  private context: CanvasRenderingContext2D | undefined;

  constructor() { }
  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }

  ngAfterViewInit() {
    this.context = (
      this.canvasEl!!.nativeElement as HTMLCanvasElement
    ).getContext('2d')!!;

    this.draw();
  }

  public move(event: any) {
    console.log(event)
    const newEvent = this.getMousePos(event);
    console.log("CALCULATED: ", newEvent.x, newEvent.y)
    let arr = this.isInside(newEvent.x, newEvent.y);
    console.log(arr);
  }

  private getMousePos(event: any): any {
    const rect = this.canvasEl!!.nativeElement.getBoundingClientRect();
    return {
      x: event.x - rect.x,
      y: event.y - rect.y,
    };
  }

  private isInside(x: number, y: number): Table {
    return this.tableList
      .map(s => { console.log(s.x * this.size, s.y * this.size); return s; })
      .map(a => { return { x: a.x * this.size, y: a.y * this.size, chosen: a.chosen } })
      .filter(a => x >= a.x && y >= a.y)
      .filter(a => x <= a.x + this.size && y <= a.y + this.size)[0];
  }

  /**
   * Draws something using the context we obtained earlier on
   */
  private draw() {
    for (let each of this.tableList) {
      let color = (!each.chosen) ? "#FF0000" : "#00FF00";
      this.context!!.fillStyle = color
      this.context!!.fillRect(each.x * this.size, each.y * this.size, this.size, this.size);
    }
  }
}
