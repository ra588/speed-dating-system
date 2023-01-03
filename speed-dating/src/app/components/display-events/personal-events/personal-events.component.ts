import { Component, OnInit } from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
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

  constructor(private route: ActivatedRoute, private connection: Connection, private router: Router) { }

  ngOnInit(): void {
    const credentials = this.route.snapshot.paramMap.get('profile')!;
    if (credentials !== null) {
      this.credentials = credentials;
    }

    this.connection.getProfile(this.credentials).subscribe((profile: Profile) => {
      this.profile = profile;
      this.personalEvents = profile.events;
      console.log(profile.events);
    });
  }

  deleteEvent(event: Event) {
    if (this.profile !== null && event.organizer === this.profile) {
      this.connection.deletEvent(event._id).subscribe(res => {
        this.personalEvents = this.personalEvents.filter(e => e !== event);  // delete the event locally directly so the page does not need to be reloaded
      });
    } else {
      window.alert("You do not have permissionn to delete the event.")
    }
  }

  withdrawFromEvent(event: Event) {
    event.participants = event.participants.filter(p => p !== this.profile);
    this.connection.putEvent(event._id, event).subscribe(res => {
      this.personalEvents = this.personalEvents.filter(e => e !== event);  // remove locally from my events
    })
  }

  editEvent(event: Event) {
    this.router.navigate(['/orgEventPage', event._id]);
  }
}
