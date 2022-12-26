import {
  Component,
  ElementRef,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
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
  private context: CanvasRenderingContext2D | undefined;
  @Input() tables: Tables | undefined;
  @Input() chosenIndex: number = 0;

  constructor() { }

  ngOnChanges(_changes: SimpleChanges): void {
    if (!this.context) return;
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
  }

  public updateTables(event: Tables) {
    console.log(event);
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
      let color = !(each.index == this.chosenIndex) ? '#FF0000' : '#00FF00';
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
