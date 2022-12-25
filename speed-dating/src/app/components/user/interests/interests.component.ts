import { Component, OnInit, Input } from '@angular/core';
import { Profile } from 'src/app/Interfaces/Profile';

@Component({
  selector: 'app-interests',
  templateUrl: './interests.component.html',
  styleUrls: ['./interests.component.css']
})
export class InterestsComponent implements OnInit {
  @Input() profile: Profile | null = null; 
  
  constructor() { }

  ngOnInit(): void {
  }

}
