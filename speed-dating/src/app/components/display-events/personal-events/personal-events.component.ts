import { Component, OnInit } from '@angular/core';
import {ActivatedRoute} from "@angular/router";
import {Connection} from "../../../service/_connections/connection";
import {Profile} from "../../../Interfaces/Profile";
import {Event} from "../../../Interfaces/Event";

@Component({
  selector: 'app-personal-events',
  templateUrl: './personal-events.component.html',
  styleUrls: ['./personal-events.component.css']
})
export class PersonalEventsComponent implements OnInit {
  credentials: string = "";  // username and password of the current user
  personalEvents: Array<Event> = [];
  profile?: Profile;

  constructor(private route: ActivatedRoute, private connection: Connection) { }

  ngOnInit(): void {
    const credentials = this.route.snapshot.paramMap.get('profile');
    if (credentials !== null) {
      this.credentials = credentials;
    }

    console.log(this.credentials)


    this.connection.getProfile(this.credentials).subscribe((profile: Profile) => {
      this.profile = profile;

      this.connection.getPersonalEvents(this.profile!._id).subscribe(
        (personalEvents: Array<Event>) => {
          this.personalEvents = personalEvents;
          console.log(this.personalEvents);
        });
    });
  }

}
