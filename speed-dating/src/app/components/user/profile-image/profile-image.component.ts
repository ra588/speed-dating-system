import { Component, Input } from '@angular/core';
import { Profile } from 'src/app/Interfaces/Profile';

@Component({
  selector: 'app-profile-image',
  templateUrl: './profile-image.component.html',
  styleUrls: ['./profile-image.component.css']
})
export class ProfileImageComponent {
  @Input() profile: Profile | null = null;
  @Input() edit: boolean = false; 

  constructor() { }

  p: Profile = {
    _id: undefined,
    userName: '',
    sex: '',
    name: '',
    password: '',
    organizer: false,
    picture: '',
    phoneNumber: 0,
    description: '',
    interests: [],
    events: []
  }

  ngOnInit(): void {
  }
}
