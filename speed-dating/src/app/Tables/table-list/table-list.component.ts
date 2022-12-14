import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { fromEvent, Observable } from 'rxjs';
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

  private test: boolean = false;
  private obs: Observable<any> | undefined = undefined;

  ngAfterViewInit() {
    this.context = (
      this.canvasEl!!.nativeElement as HTMLCanvasElement
    ).getContext('2d')!!;

    this.draw();

    this.obs = fromEvent(this.canvasEl?.nativeElement, 'mousemove')
    this.obs.subscribe(event => {
      if (this.test && this.temp != undefined) {
        const newTable = this.getMousePos(event);
        if (newTable != undefined) {
          newTable.chosen = this.temp.chosen;
          this.clearScreen();
          this.drawBox(newTable);
          this.draw();
          this.temp.x = newTable.x;
          this.temp.y = newTable.y;
          this.temp.chosen = this.temp.chosen;
        }
      }
    });
  }

  public move(event: any) {
    this.test = true;
    let newEvent = this.getMousePos(event);
    const newTable = this.isInside(newEvent);
    if (newTable != undefined) {
      this.temp = newTable;
      console.log(newTable)
    }
  }

  public finishMove(event: any) {
    if(this.temp == undefined) return;
    this.tableList.push(this.temp!!);
    this.temp = undefined;
    this.test = false;
    this.clearScreen();
    this.draw();
  }

  private getMousePos(event: any): any {
    const rect = this.canvasEl!!.nativeElement.getBoundingClientRect();
    return {
      x: event.clientX - rect.x - this.size / 2,
      y: event.clientY - rect.y - this.size / 2,
    };
  }

  private isInside(event: Table): Table | undefined {
    const tab = this.tableList
      .filter((a: Table) => event.x >= a.x && event.y >= a.y)
      .filter((a: Table) => event.x <= a.x + this.size && event.y <= a.y + this.size)
      .pop();
    if(tab == undefined) return;
    this.tableList.splice(this.tableList.indexOf(tab!!), 1);
    return tab;
  }

  /**
   * Paint a single given table
   */
  private drawBox(event: Table) {
    let rect = this.canvasEl?.nativeElement.getBoundingClientRect();
    this.context!!.clearRect(0, 0, rect.width, rect.height);
    let color = (!event.chosen) ? "#FF0000" : "#00FF00";
    this.context!!.fillStyle = color
    this.context!!.fillRect(event.x, event.y, this.size, this.size);
  }

  /**
   * Draws something using the context we obtained earlier on
   */
  private draw() {
    for (let each of this.tableList) {
      if(each == undefined) continue;
      let color = (!each.chosen) ? "#FF0000" : "#00FF00";
      this.context!!.fillStyle = color
      this.context!!.fillRect(each.x, each.y, this.size, this.size);
    }
  }

  private clearScreen() {
    let rect = this.canvasEl?.nativeElement.getBoundingClientRect();
    this.context!!.clearRect(0, 0, rect.width, rect.height);
  }
}
