import { Component, Input, Output, EventEmitter } from '@angular/core';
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
  @Output() ifCrop = new EventEmitter<boolean>();

  constructor() { }

  ngOnInit(): void {
  }

  updateParent(event: boolean) {
    this.ifCrop.emit(event);
  }
}
