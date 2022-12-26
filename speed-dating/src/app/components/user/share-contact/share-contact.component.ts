import { Component } from '@angular/core';
import { Connection } from 'src/app/service/_connections/connection';
import { Profile } from 'src/app/Interfaces/Profile';

@Component({
  selector: 'app-share-contact',
  templateUrl: './share-contact.component.html',
  styleUrls: ['./share-contact.component.css']
})
export class ShareContactComponent {

  profile: Profile | null = null;
  
  constructor(private api: Connection) { }

  ngOnInit(): void {
    this.api.getProfile("petricia 123").subscribe(res => this.profile = res)
  }

}
