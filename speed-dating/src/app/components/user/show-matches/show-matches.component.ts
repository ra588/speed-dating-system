import { Component, Input } from '@angular/core';
import { Profile } from 'src/app/Interfaces/Profile';

@Component({
  selector: 'app-show-matches',
  templateUrl: './show-matches.component.html',
  styleUrls: ['./show-matches.component.css']
})
export class ShowMatchesComponent {
  @Input() profile: Profile | null = null; 

  constructor() { }

  ngOnInit(): void {
    console.log(this.profile)
  }
}
