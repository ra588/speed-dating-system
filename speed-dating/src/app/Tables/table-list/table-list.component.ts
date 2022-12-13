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

  private temp: Table | undefined;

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
    let newEvent = this.getMousePos(event);
    this.temp = this.isInside(newEvent);
  }

  public moveTemp(event: any) {
    if (this.temp != undefined) {
      let find = this.temp;
      let index = this.tableList.findIndex(a => find?.x == a.x && find?.y == a.y);
      const newEvent = this.getMousePos(event);
      console.log(newEvent, index, find);
      this.tableList[index] = newEvent;
      this.draw();
    }
  }

  public finishMove(event: any) {
    this.temp = undefined;
  }

  private getMousePos(event: any): any {
    const rect = this.canvasEl!!.nativeElement.getBoundingClientRect();
    return {
      x: event.x - rect.x,
      y: event.y - rect.y,
    };
  }

  private isInside(event: Table): Table {
    return this.tableList
      .filter(a => event.x >= a.x && event.y >= a.y)
      .filter(a => event.x <= a.x + this.size && event.y <= a.y + this.size)[0];
  }

  /**
   * Draws something using the context we obtained earlier on
   */
  private draw() {
    let rect = this.canvasEl?.nativeElement.getBoundingClientRect();
    this.context!!.clearRect(0, 0, rect.width, rect.height);
    for (let each of this.tableList) {
      let color = (!each.chosen) ? "#FF0000" : "#00FF00";
      this.context!!.fillStyle = color
      this.context!!.fillRect(each.x, each.y, this.size, this.size);
    }
  }
}
