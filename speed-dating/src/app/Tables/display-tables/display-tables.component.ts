import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { Table } from '../Table';
import { Tables } from '../Tables';

@Component({
  selector: 'app-display-tables',
  templateUrl: './display-tables.component.html',
  styleUrls: ['./display-tables.component.css'],
})
/**
 * Component to handle displaying a set table-map
 * @input tables - a {@link Tables}
 * @input chosenIndex - a number
 */
export class DisplayTablesComponent implements OnInit, OnChanges {
  @ViewChild('myCanvas') canvasEl: ElementRef | undefined;
  @Output('tableIndex') tableIndex = new EventEmitter<Number>();
  private context: CanvasRenderingContext2D | undefined;
  @Input() tables: Tables | undefined;
  @Input() chosenIndex: number = -1;

  constructor() { }

  ngOnChanges(changes: SimpleChanges): void {
    if(!this.context) return;
    this.canvasEl!!.nativeElement.width = this.tables?.width;
    this.canvasEl!!.nativeElement.height = this.tables?.height;
    this.clearScreen();
    this.draw();
  }

  ngOnInit(): void { }

  /**
   * Displays the list of gotten tables, and set the one that the user is to be seated at
   */
  ngAfterViewInit() {
    this.context = (
      this.canvasEl!!.nativeElement as HTMLCanvasElement
    ).getContext('2d')!!;

    this.canvasEl!!.nativeElement.width = this.tables?.width;
    this.canvasEl!!.nativeElement.height = this.tables?.height;
    this.clearScreen();
    this.draw();
  }

  /**
   * Used to accurately get the position of the mouse
   * @param event is the mouseevent
   * @return a Table with x and y set
   */
  private getMousePos(event: any): Table {
    const rect = this.canvasEl!!.nativeElement.getBoundingClientRect();
    return {
      x: event.x - rect.x - this.tables!!.size / 2,
      y: event.y - rect.y - this.tables!!.size / 2,
    };
  }

  /**
   * Press a point on the map to get the index of that table
   * @param event is the mouseevent
   */
  public pressTable(event: any): void {
    let newEvent = this.getMousePos(event);
    const newTable = this.isInside(newEvent);
    if (newTable == undefined) return;
    const index = this.tables?.tableList.findIndex(a => a === newTable);
    console.log(index)
    this.tableIndex.emit(index);
  }

  /**
   * Used to check and get a table that is pointed at by the mouse
   * @param event is the table to get
   * @return a table if there is one, or undefined if not
   */
  private isInside(event: Table): Table | undefined {
    const tab = this.tables?.tableList
      .filter((a: Table) => event.x >= a.x && event.y >= a.y)
      .filter(
        (a: Table) =>
          event.x <= a.x + this.tables!!.size &&
          event.y <= a.y + this.tables!!.size
      )
      .pop();
    if (tab == undefined) return;
    return tab;
  }

  public updateTables(event: Tables) {
    this.clearScreen();
    this.draw();
  }

  /**
   * Draws all the tables in the tableList to the canvas
   */
  private draw() {
    if (this.tables == undefined || this.context == undefined) return;
    for (let each of this.tables.tableList) {
      if (each == undefined) continue;
      let color = !(this.tables.tableList.findIndex(a => a === each) == this.chosenIndex) ? '#FF0000' : '#00FF00';
      this.context.fillStyle = color;
      this.context.fillRect(each.x, each.y, this.tables.size, this.tables.size);
    }
  }

  /**
   * Used to clear the canvas
   */
  private clearScreen() {
    let rect = this.canvasEl?.nativeElement.getBoundingClientRect();
    this.context!!.clearRect(0, 0, rect.width, rect.height);
  }
}
