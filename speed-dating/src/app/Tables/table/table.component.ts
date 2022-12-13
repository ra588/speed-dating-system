import { Component, ElementRef, Input, OnInit, Renderer2, ViewChild } from '@angular/core';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css']
})
export class TableComponent implements OnInit {

  @Input() x: number = 0;
  @Input() y: number = 0;
  @Input() chosen: boolean = false;
  @Input() size: number = 0;

  @ViewChild('table') tableEl: ElementRef | undefined;

  constructor(
    private renderer: Renderer2,
  ) { }

  public setupTable(x: number, y: number, chosen: boolean): this {
    this.x = x;
    this.y = y;
    this.chosen = chosen;

    this.renderer.setStyle(this.tableEl!!, 'top', y);
    this.renderer.setStyle(this.tableEl!!, 'right', x);
    this.renderer.setStyle(this.tableEl!!, 'height', y * this.size);
    this.renderer.setStyle(this.tableEl!!, 'width', x * this.size);
    let color = (this.chosen) ? "#FF0000" : "#00FF00";
    this.renderer.setStyle(this.tableEl!!, 'background-color', color);

    this.tableEl!!.nativeElement.right = x;
    this.tableEl!!.nativeElement.top = y;
    this.tableEl!!.nativeElement.width = x * this.size;
    this.tableEl!!.nativeElement.height = y * this.size;
    this.tableEl!!.nativeElement.background_color = "#FF0000";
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
