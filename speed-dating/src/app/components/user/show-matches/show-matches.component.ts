import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Profile } from 'src/app/Interfaces/Profile';

@Component({
  selector: 'app-show-matches',
  templateUrl: './show-matches.component.html',
  styleUrls: ['./show-matches.component.css']
})
export class ShowMatchesComponent {
  @Input() profile: Profile | null = null;
  @Output() shareContact = new EventEmitter<boolean>();


  constructor() { }

  ngOnInit(): void {
  }

  // boolean if the user whant to share details
  share(event: any) {
    this.shareContact.emit(event.checked === true? true: false);
  }
}
