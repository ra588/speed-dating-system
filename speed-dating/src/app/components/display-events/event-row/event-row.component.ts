import {Component, HostBinding, HostListener, Input} from '@angular/core';
import {Event} from "../../../Interfaces/Event"

@Component({
  selector: 'app-event-row',
  templateUrl: './event-row.component.html',
  styleUrls: ['./event-row.component.css']
})
export class EventRowComponent {
  @Input() index: number | undefined;
  @Input() event: Event | undefined;

  @HostBinding('class.expanded') isExpanded = false;

  @HostListener('click') onClick() {
    this.isExpanded = !this.isExpanded;
  }

  getRowHeight() {
    return this.isExpanded ? '200px' : '60px';
  }
}
