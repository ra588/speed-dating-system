import { Component, Input } from '@angular/core';
import { Profile } from 'src/app/Interfaces/Profile';
import { ImageUploadComponent } from '../../image-upload/image-upload.component';

@Component({
  selector: 'app-profile-image',
  templateUrl: './profile-image.component.html',
  styleUrls: ['./profile-image.component.css']
})
export class ProfileImageComponent {
  @Input() profile: Profile | null = null;
  @Input() edit: boolean = false; 

  constructor() { }

  ngOnInit(): void {
  }
}
